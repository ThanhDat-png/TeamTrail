const test=require('node:test');const assert=require('node:assert/strict');
const {assertName,validateMove,descendants}=require('../frontend/features/documents/store.js');
const items=[{id:'a',kind:'folder',projectKey:'p',parentId:null},{id:'b',kind:'folder',projectKey:'p',parentId:'a'},{id:'c',kind:'file',projectKey:'p',parentId:'b'},{id:'d',kind:'folder',projectKey:'other',parentId:null}];
test('reject moving a folder into itself or descendants',()=>{assert.throws(()=>validateMove(items,'a','a'));assert.throws(()=>validateMove(items,'a','b'));});
test('reject cross-project destinations and file parents',()=>{assert.throws(()=>validateMove(items,'b','d'));assert.throws(()=>validateMove(items,'a','c'));assert.throws(()=>validateMove(items,'missing',null));});
test('allow moving a nested folder to root',()=>assert.doesNotThrow(()=>validateMove(items,'b',null)));
test('subtree deletion includes all nested descendants only',()=>assert.deepEqual([...descendants(items,'a')].sort(),['a','b','c']));
test('names trim whitespace and reject unsafe or empty path segments',()=>{assert.equal(assertName('  Bản thiết kế  '),'Bản thiết kế');for(const s of ['','  ','a/b','a\\b','x'.repeat(121),'\u0000'])assert.throws(()=>assertName(s));assert.equal(assertName('<img src=x>'),'<img src=x>');});
