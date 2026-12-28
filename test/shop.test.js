import test from 'node:test';import a from 'node:assert/strict';import {build,change,photo,phone,seen} from '../lib/shop.js';
const b={name:'Odò',kind:'Necklace',metal:'Silver plated',price:15000,left:3,photos:['a'.repeat(24)]},o={id:'b'.repeat(24),now:1};
test('nothing goes on sale without a photo, a metal and a sane price',()=>{for(const x of[{photos:[]},{photos:['../x']},{metal:''},{price:0},{price:'free'},{price:12.5},{left:-1}])a.throws(()=>build({...b,...x},o))});
test('hidden pieces stay hidden',()=>{const i=build(b,o);a.equal(seen([i,change(i,{hidden:true})]).length,1)});
test('a change cannot sneak in a bad price',()=>a.throws(()=>change(build(b,o),{price:-5})));
test('only real jpegs are stored',()=>{a.throws(()=>photo(Buffer.from('<svg onload=x>'.repeat(40)).toString('base64')));a.ok(photo(Buffer.concat([Buffer.from([255,216,255]),Buffer.alloc(400)]).toString('base64')))});
test('whatsapp number is cleaned or refused',()=>{a.equal(phone('0803 123 4567'),'+2348031234567');a.equal(phone(''),'');a.throws(()=>phone('a@b.com'))});
