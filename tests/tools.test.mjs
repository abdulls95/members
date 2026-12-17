import test from 'node:test';
import assert from 'node:assert/strict';
import {handle,domain,hash,link,esc} from '../utils.js';
test('normalizes handles safely',()=>{assert.equal(handle('@user'),'user');assert.throws(()=>handle('../user'));assert.throws(()=>handle('..'))});
test('extracts only public mail domain',()=>{assert.equal(domain('foo+tag@EXAMPLE.com'),'example.com');assert.throws(()=>domain('foo@bar?query=X'))});
test('drops credentials and common trackers',()=>{assert.equal(link('https://u:p@example.org/?utm_source=x&k=2').href,'https://example.org/?k=2');assert.throws(()=>link('javascript:1'))});
test('escapes markup',()=>assert.equal(esc('<script>'),'&lt;script&gt;'));
test('SHA256',async()=>assert.equal(await hash(new TextEncoder().encode('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'));