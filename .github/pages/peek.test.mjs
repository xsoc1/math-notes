import assert from "node:assert/strict";
import test from "node:test";
import {pointer_intent} from "./peek.js";

const mouse=x=>({clientX:x,clientY:20,pointerType:"mouse",buttons:0});

test("a slow sweep along one title is not a pause; small jitter is allowed",t=>
{
	t.mock.timers.enable({apis:["setTimeout"]});
	const shown=[],intent=pointer_intent(240,item=>shown.push(item));
	for(let x=0;x<=60;x+=2)
	{
		intent.move("link",mouse(x));
		t.mock.timers.tick(30);
	}
	assert.deepEqual(shown,[]);
	intent.move("link",mouse(63));
	t.mock.timers.tick(209);
	assert.deepEqual(shown,[]);
	t.mock.timers.tick(1);
	intent.move("link",mouse(74));
	t.mock.timers.tick(300);
	assert.deepEqual(shown,["link"]);
});

test("a graph highlight and its preview count from the same pause",t=>
{
	t.mock.timers.enable({apis:["setTimeout"]});
	const events=[];
	const highlight=pointer_intent(110,p=>events.push("path "+p));
	const preview=pointer_intent(240,p=>events.push("note "+p));
	function move(p)
	{
		highlight.move(p,mouse(50));
		preview.move(p,mouse(50));
	}
	move("a");
	t.mock.timers.tick(100);
	move("b");
	t.mock.timers.tick(109);
	assert.deepEqual(events,[]);
	t.mock.timers.tick(1);
	assert.deepEqual(events,["path b"]);
	t.mock.timers.tick(130);
	assert.deepEqual(events,["path b","note b"]);
});

test("leaving, dragging, touch and explicit cancellation discard the pending target",t=>
{
	t.mock.timers.enable({apis:["setTimeout"]});
	const shown=[],intent=pointer_intent(110,p=>shown.push(p));
	for(const cancel of [
		()=>intent.move(null,mouse(0)),
		()=>intent.move("a",{...mouse(0),buttons:1}),
		()=>intent.move("a",{...mouse(0),pointerType:"touch"}),
		intent.clear
	])
	{
		intent.move("a",mouse(0));
		t.mock.timers.tick(100);
		cancel();
		t.mock.timers.tick(200);
	}
	assert.deepEqual(shown,[]);
	intent.move("a",mouse(0));
	t.mock.timers.tick(110);
	assert.deepEqual(shown,["a"]);
});
