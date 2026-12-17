import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filename,scripts} from '../../assets/js/core/scripts.js';
import {inspectLink,fingerprint,inspect} from '../../assets/js/views/inspect.js';
import {studio} from '../../assets/js/views/studio.js';
import {setLang} from '../../assets/js/core/i18n.js';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
test('filenames are normalized and mutations guard revisions',async()=>{
  assert.equal(filename('fuel'),'fuel.js');
  assert.throws(()=>filename('../private'));
  await assert.rejects(scripts('DELETE','demo.js'),/conflict/);
  await assert.rejects(scripts('PATCH','demo.js','ok','old',async url=>{
    assert.equal(url.searchParams.get('revision'),'eq.old');
    return Response.json([]);
  }),/conflict/);
});
test('inspect without following URLs or leaking credentials',async()=>{
  assert.equal(inspectLink('https://user:pass@example.org/a?utm_source=x&lang=en').clean,'https://example.org/a?lang=en');
  assert.throws(()=>inspectLink('file:///tmp/test'));
  assert.equal(await fingerprint(new TextEncoder().encode('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});
test('studio and OSINT render both locales',()=>{
  for (const lang of ['en','ar']) {
    setLang(lang);
    assert.match(studio.render(),/source-js/);
    assert.match(inspect.render(),/file-hash/);
  }
});
test('runner CSP pins only the trusted bootstrap',()=>{
  const page=readFileSync('assets/runner.html','utf8');
  const hash=createHash('sha256').update(page.split('<script>')[1].split('</script>')[0]).digest('base64');
  assert.ok(page.includes("script-src 'sha256-"+hash+"'"));
  assert.match(page,/connect-src 'none'/);
});