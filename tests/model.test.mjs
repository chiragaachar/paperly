import test from 'node:test';
import assert from 'node:assert/strict';
import {newPage,dimensions,arrange,parseRange,fitRect,safeName} from '../public/model.js';
test('mixed page dimensions respect landscape and custom sizes',()=>{assert.deepEqual(dimensions(newPage({orientation:'landscape'})),[297,210]);assert.deepEqual(dimensions(newPage({size:'Custom',width:100,height:250})),[100,250]);});
test('six photos stay inside page margins without overlap',()=>{const p=newPage({layout:6});p.objects=Array.from({length:6},()=>({type:'image'}));arrange(p);for(const o of p.objects){assert.ok(o.x>0&&o.y>0);assert.ok(o.x+o.w<100&&o.y+o.h<100);}assert.ok(p.objects[0].x+p.objects[0].w<p.objects[1].x);assert.ok(p.objects[0].y+p.objects[0].h<p.objects[2].y);});
test('ranges support order, deduplication and errors',()=>{assert.deepEqual(parseRange('3, 1-2, 2',3),[2,0,1]);assert.deepEqual(parseRange('',2),[0,1]);for(const x of ['0','4','3-1','2-4','hello','1,'])assert.throws(()=>parseRange(x,3));});
test('contain preserves all image pixels and cover fills the frame',()=>{assert.deepEqual(fitRect(200,100,0,0,100,100),{x:0,y:25,w:100,h:50});assert.deepEqual(fitRect(200,100,0,0,100,100,true),{x:-50,y:0,w:200,h:100});});
test('safe PDF download filenames',()=>{assert.equal(safeName('notes.pdf'),'notes.pdf');assert.equal(safeName('../a:b'),'.._a_b.pdf');assert.equal(safeName(''),'My document.pdf');});
test('new pages based on existing pages receive fresh IDs and empty content',()=>{const original=newPage();original.background='pdf';original.objects=[{type:'image'}];const clone=newPage(original);assert.notEqual(clone.id,original.id);assert.deepEqual(clone.objects,[]);assert.equal(clone.background,null);});
