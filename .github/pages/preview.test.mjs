import assert from "node:assert/strict";
import test from "node:test";
import {JSDOM} from "jsdom";
import {build_previews} from "./preview-build.mjs";
import {excerpt,preview_key,preview_slot,section_nodes,target,unpack} from "./preview.js";

const document=new JSDOM("").window.document;
const lazy=new Map([["eq-existing:2",{batch:"eq-existing",html:'<span class="formula" data-source="x"><mjx-container class="NCM-N">x</mjx-container></span>'}]]);
const field='<span class="formula" data-eq="eq-existing:2">x</span>';
function packets(html)
{
	const note={},packs=[];
	build_previews(note,html,lazy,(slot,pack)=>packs[slot]=pack);
	return at=>
	{
		const key=preview_key(at),slot=preview_slot(key,note.previews.length);
		return {...unpack(document.createElement("template"),packs[slot][key]),hint:note.previews[slot]};
	};
}

test("a lecture and its heading aliases have ready formulas and full-article bookmark IDs",()=>
{
	const get=packets('<h1>Lecture</h1><p><strong>定义</strong>甲</p>'+
		'<h2 data-heading="2.test" data-alt="second">2. Test</h2><p><strong>定义</strong>'+field+'</p>'+
		'<h2 data-heading="3">3</h2><p>乙</p>');
	assert.equal(get("").part.firstElementChild.textContent,"定义甲");
	for(const at of ["2. Test","second","^WEB-定义-2"])
	{
		const {part,entries,selected,hint}=get(at);
		assert.equal(entries.length,1);
		assert.equal(entries[0].at,"^web-定义-2");
		assert.equal(selected,at.startsWith("^")?entries[0]:undefined);
		assert.equal(part.querySelector("mjx-container").textContent,"x");
		assert(!part.querySelector("[data-eq],[data-peek-save]"));
		assert(!part.textContent.includes("乙"));
		assert.deepEqual(hint,["N","eq-existing"]);
	}
});

test("a nested block retains its enclosing theorem as the save target",()=>
{
	const get=packets('<blockquote class="call" data-block="^thm-a"><div class="call-title">定理 1</div>'+
		'<p data-block="^inside">有'+field+'</p></blockquote>');
	const {entries,part,selected}=get("^inside");
	assert.equal(entries.length,0);
	assert.equal(selected.at,"^thm-a");
	assert.equal(selected.text,"定理 1");
	assert.equal(part.textContent,"有x");
});

test("shared slots keep distinct keys, duplicate headings choose the first",()=>
{
	// Both keys yield the same numeric slot for any row length.
	assert.equal(preview_slot("a|",8),preview_slot("b]",8));
	assert.notEqual(preview_slot("a|",8),preview_slot("",8));
	const get=packets('<h2 data-heading="a|">A</h2><h2 data-heading="b]">B</h2><h2 data-heading="a|">Again</h2>');
	assert.equal(get("a|").part.textContent,"A");
	assert.equal(get("b]").part.textContent,"B");
});

test("stray text in a scanned table precedes the table just as in the reader",()=>
{
	const get=packets('<div class="table-wrap"><table><tr>Legend<td>Cell</td></tr></table></div>');
	assert.equal(get("").part.textContent,"LegendCell");
});

test("only the excerpt stops at the equation budget; embeds keep the complete section",()=>
{
	const root=document.createElement("article");
	root.innerHTML='<h2 data-heading="part">Title</h2><p>'+field.repeat(49)+'</p><p>last</p><h2>Next</h2>';
	const start=target(root,"PART"),{nodes,more}=excerpt(root,[],"part",start);
	assert(more);
	assert.equal(nodes.length,2);
	assert.equal(nodes[1].querySelectorAll(".formula").length,49);
	assert.equal([...section_nodes(start)].at(-1).textContent,"last");
	assert.equal(excerpt(root,[],"missing",target(root,"missing")).nodes.length,0);
});

test("short graph entries only hint fonts used by the primary statement",()=>
{
	const note={kind:"定义"};
	build_previews(note,'<blockquote class="call"><div class="call-title">定义</div><mjx-math class="NCM-N"><mjx-c class="mjx-c1D530 NCM-F"></mjx-c></mjx-math></blockquote><mjx-math class="NCM-LO"></mjx-math>',new Map(),()=>assert.fail());
	assert.equal(note.fonts,"N F");
	assert(!note.previews);
});
