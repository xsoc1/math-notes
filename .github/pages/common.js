export const note_url=(path,anchor="")=>"#note/"+path.replace(/\.md$/,"").split("/").map(encodeURIComponent).join("/")+(anchor?"?at="+encodeURIComponent(anchor):"");
export const normalize=s=>s.normalize("NFKC").toLowerCase().replace(/[‐‑‒–—−]/g,"-").replace(/\s+/g," ");
export const anchor_key=s=>s.startsWith("^")?s:normalize(s).replace(/[\s$\\*_\x60#]/g,"");
