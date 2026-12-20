import fs from "node:fs";
import path from "node:path";
import {build} from "esbuild";
import {JSDOM} from "jsdom";
import {reading_list} from "./reading.js";
import {catalog_view} from "./catalog-view.js";
import {icon} from "./icons.js";
import {launch} from "./launch.js";

// A deep link can start the article and its math fonts while the rest of
// the catalog is in flight. Neither a numeric ID nor a Git revision is a key.
function hints(notes,output,version)
{
	const folders=new Map();
	for(const n of notes)
	{
		const folder=n.p.split("/",1)[0];
		if(!folders.has(folder)) folders.set(folder,Object.create(null));
		folders.get(folder)[n.p]=[n.version,n.fonts || n.previews?.[0]?.[0]];
	}
	fs.mkdirSync(path.join(output,"open"),{recursive:true});
	return Array.from(folders,([key,rows])=>
	{
		const data=JSON.stringify(rows),file="open/"+version(data)+".json";
		fs.writeFileSync(path.join(output,file),data);
		return [key,file];
	});
}

function landing(document,notes,rev)
{
	// The directory attaches rows and reading positions to the objects it owns.
	const records=notes.map(n=>({...n}));
	const reading=reading_list(records);
	const view=catalog_view(document,records,new Map(records.map(n=>[n.p,n])),reading);
	const root=document.getElementById("catalog");
	view.draw(root);
	root.dataset.edition=rev;
	root.hidden=false;
	document.getElementById("reader").classList.add("browsing");
	for(const id of ["sheet","rail"]) document.getElementById(id).hidden=true;
	view.highlight_row(document.getElementById("home"));
	// Only the visible courses and links need to travel in every entry page.
	for(const row of document.querySelectorAll("#tree .chapter,#tree .extras>div")) row.remove();
	for(const node of document.querySelectorAll("[data-icon]"))
		node.insertAdjacentHTML("afterbegin",icon(node.dataset.icon));
}

export async function build_shell({output,rev,notes,indexes,version})
{
	const dom=new JSDOM(fs.readFileSync("index.html","utf8"));
	const doc=dom.window.document;
	landing(doc,notes,rev);
	const routes=JSON.stringify(hints(notes,output,version)).replaceAll("<","\\u003c");
	doc.getElementById("launch").textContent="("+launch.toString()+")("+routes+");";

	// Bind each lazy entry by its own content URL in the document. Changing
	// the graph must not evict the reader, offline UI, or search client.
	const entries=["app.js","offline.js","map-views.js","search-panel.js","paths.js","qa.js","qa-math.js","qa-tools.js"];
	await build({
		entryPoints:entries,bundle:true,format:"esm",target:"es2022",
		outdir:output,minify:true,charset:"utf8"
	});
	const keys={...indexes,"library.json":rev};
	const math="node_modules/katex/dist/";
	const css=fs.readFileSync(math+"katex.min.css","utf8");
	const fonts=fs.readdirSync(math+"fonts").filter(file=>file.endsWith(".woff2"));
	fs.mkdirSync(path.join(output,"fonts"),{recursive:true});
	for(const font of fonts) fs.copyFileSync(math+"fonts/"+font,path.join(output,"fonts",font));
	fs.copyFileSync("node_modules/katex/LICENSE",path.join(output,"katex-license.txt"));
	fs.writeFileSync(path.join(output,"qa-math.css"),css);
	keys["qa-math.css"]=version(css);
	fs.copyFileSync("qa.css",path.join(output,"qa.css"));
	for(const file of ["style.css","maps.css","qa.css"]) keys[file]=version(fs.readFileSync(file));
	for(const file of ["formulas.css",...entries]) keys[file]=version(fs.readFileSync(path.join(output,file)));
	const asset=file=>file+"?v="+keys[file];
	for(const node of doc.querySelectorAll('[href$="?v=__REV__"],[src$="?v=__REV__"]'))
	{
		const attr=node.hasAttribute("href")?"href":"src";
		const file=node.getAttribute(attr).slice(2).split("?")[0];
		if(!keys[file]) throw Error("Unversioned asset: "+file);
		node.setAttribute(attr,"./"+asset(file));
	}
	fs.writeFileSync(path.join(output,"index.html"),dom.serialize());
	dom.window.close();
	return [...Object.keys(keys).map(asset),...fonts.map(name=>"fonts/"+name)];
}
