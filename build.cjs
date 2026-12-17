const fs=require("node:fs"), path=require("node:path");
const base=__dirname;
const source=fs.readFileSync(path.join(base,"template.html"),"utf8");
const engine=fs.readFileSync(path.join(base,"engine.cjs"),"utf8");
if(!source.includes("/* ENGINE_PLACEHOLDER */"))throw Error("Missing engine marker");
fs.writeFileSync(path.join(base,"index.html"),source.replace("/* ENGINE_PLACEHOLDER */",()=>engine));
