import test from 'node:test';
import assert from 'node:assert/strict';
import { devices, deviceCards } from '../../assets/js/views/devices.js';
import { setLang } from '../../assets/js/core/i18n.js';

test('device labels are text in both languages',()=>{
  for (const lang of ['ar','en']) {
    setLang(lang);
    assert.match(devices.render(), /device-join/);
    assert.match(deviceCards([{name:'<img>',online:true,self:true}]), /&lt;img&gt;/);
  }
});
test('connect, receive, acknowledge, send and disconnect',async t=>{
  const original = globalThis.fetch;
  const elements = {};
  const root = {querySelector: id => elements[id] ??= {querySelector:()=>({}),value:'Phone'}};
  const calls = [];
  globalThis.fetch = async (_, opts) => {
    const req = JSON.parse(opts.body);
    calls.push(req);
    const data = req.action === 'leave' || calls.length === 1 ? [] :
      [{name:'Phone', self:true, online:true, signal:'token',received:!!req.receipt},
       {name:'Other', self:false, online:true, targeted:true}];
    return Response.json(data);
  };
  const dispose = devices.mount(root);
  t.after(()=>{dispose();globalThis.fetch=original;});
  const tick=()=>new Promise(resolve=>setImmediate(resolve));
  await tick();
  elements['#device-join'].onsubmit({preventDefault(){}});
  await tick();
  assert.equal(elements['#device-alert'].hidden,false);
  assert.equal(elements['#ping'].disabled,false);
  elements['#ping'].onclick();
  await tick();
  assert.equal(calls[2].receipt,'token');
  elements['#disconnect'].onclick();
  await tick();
  assert.equal(elements['#connected-tools'].hidden,true);
  assert.deepEqual(calls.map(x=>x.action),['poll','join','send','leave']);
});
