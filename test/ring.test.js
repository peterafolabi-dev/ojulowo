import test from 'node:test';import a from 'node:assert/strict';import {us,uk} from '../src/ring.js';
test('known ring sizes',()=>{for(const[d,u]of[[14.9,4],[16.5,6],[17.3,7],[18.1,8],[19.0,9],[19.8,10]])a.equal(us(d),u);a.equal(uk(16.5),'L');a.equal(uk(19),'R½')});
