import { getLang } from '../core/i18n.js';
import { html, raw } from '../core/ui.js';
import { AUTH } from '../core/auth-config.js';
import { getAccessToken } from '../core/auth-client.js';

const tx = (ar, en) => getLang() === 'ar' ? ar : en;
export function deviceCards(rows) {
  return html`${rows.map(d => raw(html`
    <article class="card accent">
      <div class="eyebrow">${d.self ? tx('هذا الجهاز','THIS SESSION') : tx('جهاز آخر','REMOTE SESSION')}</div>
      <h3 dir="auto">${d.name}</h3>
      <div class="card-foot">
        <span class="tag ${d.online ? 'live' : 'planned'}"><span class="dot"></span>
          ${d.online ? tx('متصل','Online') : tx('غير متصل','Offline')}</span>
        <span class="meta">${!d.signal ? '' : d.received ? tx('تم الاستلام','Received') : tx('بانتظار التأكيد','Awaiting receipt')}</span>
      </div>
    </article>`))}`;
}
export const devices = {
  render: () => html`<header class="page-head"><div>
    <div class="eyebrow">CORNOD / DEVICES</div>
    <h1>${tx('أجهزتي','My devices')}</h1>
    <p>${tx('افتح هذه الصفحة بحسابك على كل جهاز، وسمِّ كل جلسة باسم مختلف. أبقِ الصفحة في المقدمة لاستقبال التنبيه.', 'Open this page with your account on each device. Give each session a distinct name and keep this page in the foreground.')}</p>
    </div></header>
    <section class="card accent">
      <form id="device-join">
        <label for="device-label">${tx('اسم هذا الجهاز','Device name')}</label>
        <div class="toolbar mt-12"><input id="device-label" class="input" required maxlength="32" pattern=".*\\S.*" placeholder="${tx('مثال، آيفون عبدالله','e.g. My iPhone')}">
        <button class="btn primary">${tx('ربط الجهاز','Connect')}</button></div>
      </form>
      <div id="connected-tools" hidden>
        <div class="actions"><button class="btn primary" id="ping" disabled>${tx('إرسال تنبيه للكل','Ping all others')}</button>
        <button class="btn ghost" id="disconnect">${tx('قطع الاتصال','Disconnect')}</button></div>
      </div>
      <p class="meta mt-12" role="status" id="device-state"></p>
    </section>
    <aside class="notice mt-14" id="device-alert" role="alert" hidden></aside>
    <div class="grid g3 mt-14" id="device-list"></div>`,
  mount(root) {
    const el = id => root.querySelector('#' + id);
    const form = el('device-join'), send = el('ping'), leave = el('disconnect');
    const state = el('device-state'), alertBox = el('device-alert');
    const controller = new AbortController();
    let queued;
    let active = true, busy = false, joined = false, timer, ack = null, notice;
    function display(rows) {
      const self = rows.find(d => d.self);
      joined = Boolean(self);
      form.hidden = joined;
      el('connected-tools').hidden = !joined;
      el('device-list').innerHTML = deviceCards(rows);
      send.disabled = !rows.some(d => !d.self && d.online);
      state.textContent = joined && send.disabled ? tx('بانتظار جهاز آخر…','Waiting for another device…') : '';
      if (!joined) { ack = null; alertBox.hidden = true; }
      if (self?.signal && !self.received && self.signal !== ack) {
        ack = self.signal;
        alertBox.textContent = tx('وصل تنبيه تجريبي إلى هذا الجهاز','Test ping received on this device') + ' · ' + new Date().toLocaleTimeString();
        alertBox.hidden = false;
        clearTimeout(notice);
        notice = setTimeout(() => { alertBox.hidden = true; }, 10000);
      }
    }
    async function sync(action) {
      if (!active) return;
      if (busy) { if (action !== 'poll') queued = action; return; }
      clearTimeout(timer);
      busy = true;
      form.querySelector('button').disabled = true;
      if (action === 'send') send.disabled = true;
      try {
        const res = await fetch(AUTH.origin + '/rest/v1/rpc/cornod_devices', {
          method: 'POST', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
          headers: { apikey: AUTH.publishableKey, Authorization: 'Bearer ' + getAccessToken(), 'Content-Type': 'application/json' },
          body: JSON.stringify({ action, label_input: action === 'join' ? el('device-label').value.trim() : null, receipt: ack }),
          credentials: 'omit', cache: 'no-store'
        });
        if (!res.ok) throw new Error(String(res.status));
        const rows = await res.json();
        if (!active) return;
        display(rows);
        if (action === 'send') state.textContent = tx('عدد الجلسات المستهدفة','Sessions targeted') + ' · ' + rows.filter(d => d.targeted).length;
      } catch (err) {
        if (!active) return;
        send.disabled = true;
        el('device-list').replaceChildren();
        if (['401','403'].includes(err.message)) {
          display([]);
          state.textContent = tx('سجّل الدخول مجددًا بحساب المالك.','Sign in again as owner.');
        } else state.textContent = tx('تعذر تحديث الاتصال. حاول مجددًا.','Connection failed. Please retry.');
      } finally {
        busy = false;
        form.querySelector('button').disabled = false;
        if (active && queued) { const next = queued; queued = null; sync(next); }
        else if (active && joined) timer = setTimeout(() => sync('poll'), 3500);
      }
    }
    form.onsubmit = event => { event.preventDefault(); sync('join'); };
    send.onclick = () => sync('send');
    leave.onclick = () => sync('leave');
    sync('poll');
    return () => { active = false; controller.abort(); clearTimeout(timer); clearTimeout(notice); };
  }
};
