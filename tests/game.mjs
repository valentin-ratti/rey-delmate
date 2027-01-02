import assert from 'node:assert/strict';
import {Round} from '../dist/mate.mjs';
const make=(g,offset=0)=>{
 g.select(g.guest.flavor);g.pour();
 g.update((g.guest.temp+offset-50)/g.speed);g.release();
}
const correct=(g)=>{
 const n=g.served;make(g);assert.equal(g.phase,'pass');
 g.give(g.turn);assert.equal(g.served,n+1);g.update(1.4);
}
for(let i=0;i<5;i++){
 const g=new Round(i);g.update(60);assert.equal(g.left,g.limit);
 const count=g.count;
 for(let j=0;j<count;j++)correct(g);
 assert.equal(g.count,count+1);assert.equal(g.turn,0);
 for(let j=0;j<=count;j++)correct(g);
 assert.equal(g.state,'won');assert.equal(g.lives,3);assert.equal(g.served,g.goal);assert.equal(g.perfect,g.goal);
 console.log(i+1,g.level.name,g.goal,g.score);
}
const e=new Round(5);for(let i=0;i<130;i++)correct(e);
assert.equal(e.count,8);assert.equal(e.state,'play');assert.ok(e.limit>=4.5);
for(let i=0;i<3;i++){e.update(10);e.update(1.4)}
assert.equal(e.state,'lost');assert.equal(e.lives,0);
console.log('Supervivencia',e.score,e.lap,e.count,e.limit);
const r=new Round();r.pour();r.update(.1);r.release();assert.equal(r.phase,'mix');assert.equal(r.lives,3);
r.pour();r.cancel();assert.equal(r.phase,'mix');r.update(.5);
make(r,-12);assert.equal(r.lives,2);r.update(1.4);make(r,11);assert.equal(r.lives,1);r.update(1.4);
make(r);r.give(1);r.update(1.4);assert.equal(r.state,'lost');
const f=new Round();f.select(3);f.pour();f.update(1.54);f.release();assert.equal(f.lives,2);assert.ok(f.feedback.includes('amargo'));
f.update(1.4);make(f,6);assert.equal(f.phase,'pass');f.give(0);assert.equal(f.score,100);f.update(1.5);
f.pour();f.update(4);f.release();assert.equal(f.lives,1);assert.equal(f.turn,1);assert.equal(f.streak,0);
f.update(1.5);make(f);f.update(14);f.give(f.turn);f.update(1.4);assert.equal(f.state,'lost');
console.log('Timing, order, flavors, laps and score OK');
