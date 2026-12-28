import test from 'node:test';import a from 'node:assert/strict';import {build,contact,idOf,report} from '../lib/list.js';import {login,token,valid} from '../lib/auth.js';
const ok={name:'Ada',contact:'0803 123 4567',want:'Adé, the crown',next:'Rings',mark:'1-2-0-4150-p',back:'Mama'};
test('one phone number written three ways is one place',()=>{const s=new Set(['0803 123 4567','+234 803-123-4567','2348031234567'].map(c=>build({...ok,contact:c},1).id));a.equal(s.size,1)});
test('bad contacts are refused',()=>{for(const c of['','abc','123','a@b','08031'])a.throws(()=>contact(c))});
test('email case does not make two places',()=>a.equal(idOf(contact('Ada@X.com')),idOf(contact('ada@x.com'))));
test('tags and unknown choices are dropped',()=>{a.equal(build({...ok,name:'<b>Ada</b>'},1).name.includes('<'),false);a.throws(()=>build({...ok,want:'Free gold'},1));a.equal(build({...ok,mark:'"><script>'},1).mark,'')});
test('the report counts',()=>a.equal(report([build(ok,1)]).next.Rings,1));
test('owner login needs a real password and a fresh ticket',()=>{const k='long enough key';a.ok(login(k,k));a.ok(!login('x',k));a.ok(!login('',''));const t=token(1,k);a.ok(valid(t,2,k));a.ok(!valid(t,9e9,k));a.ok(!valid(t+'0',2,k))});
