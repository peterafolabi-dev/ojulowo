import test from 'node:test';import a from 'node:assert/strict';import {create,claim,renew,view,number} from '../lib/passport.js';
const b={name:'Odò',kind:'Necklace',metal:'Sterling silver (925)',tested:'925 stamp and acid test'};
test('a piece cannot get a passport without saying how it was tested',()=>a.throws(()=>create({...b,tested:''},1)));
test('unknown metals are refused',()=>a.throws(()=>create({...b,metal:'Real gold trust me'},1)));
test('the public view never holds the secret',()=>{const{piece,key}=create(b,1),s=JSON.stringify(view(piece));a.ok(!s.includes(key)&&!s.includes(piece.key));a.ok(!JSON.stringify(piece).includes(key))});
test('only the card can claim it, and the old code dies',()=>{const{piece,key}=create(b,1);a.throws(()=>claim(piece,{key:'WRONG-CODES',name:'Tunde'},2));a.throws(()=>claim(piece,{key:'',name:'Tunde'},2));const one=claim(piece,{key:key.toLowerCase(),name:'Ada'},2);a.equal(one.piece.owner,'Ada');a.throws(()=>claim(one.piece,{key,name:'Tunde'},3));const two=claim(one.piece,{key:one.key,name:'Bola'},4);a.equal(view(two.piece).hands,2)});
test('a sold piece cannot get a new card from the shop',()=>{const{piece,key}=create(b,1);a.ok(renew(piece).key!=key);a.throws(()=>renew(claim(piece,{key,name:'Ada'},2).piece))});
test('a cancelled number stays dead',()=>{const{piece,key}=create(b,1);a.throws(()=>claim({...piece,state:'cancelled'},{key,name:'Ada'},2))});
test('numbers are read however they are typed',()=>{const id=create(b,1).piece.id;for(const t of[id,id.toLowerCase(),id.replaceAll('-',' '),id.slice(3)])a.equal(number(t),id);a.equal(number('../list/x'),null)});
