'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.argv[2]||'_site'),manifest=require('../package.json');
const base='https://brajesh31-dev.github.io/rezero-fan-ui/';
const controls=manifest.files.filter(x=>fs.existsSync(path.join(root,x,'package.json'))),urls=[base];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const slug of controls){
 const f=path.join(out,slug,'index.html'),canonical=base+(slug?slug+'/':''),s=fs.readFileSync(f,'utf8');
 const title=s.match(/<title>([^<]+)<\/title>/i)?.[1];assert.ok(title);
 const description=s.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1]||(!slug?'Twenty-five independent fictional estate archive, library, garden and decorative puzzle controls. Original software, unofficial fan project.':null);assert.ok(description);
 const existing=[...s.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/gi)].map(x=>x[1]);assert(existing.length===0||existing.length===1&&existing[0]===canonical);
 const extra=existing.length?[]:['<link rel="canonical" href="'+canonical+'">'];
 if(!s.includes('name="description"'))extra.push('<meta name="description" content="'+esc(description)+'">');
 for(const [prop,val] of [['og:type','website'],['og:url',canonical],['og:title',title],['og:description',description]])if(!s.includes('property="'+prop+'"'))extra.push('<meta property="'+prop+'" content="'+esc(val)+'">');
 if(!s.includes('name="twitter:card"'))extra.push('<meta name="twitter:card" content="summary">');
 const updated=s.replace('</head>',extra.join('\n')+'\n</head>');assert.equal(updated.slice(updated.indexOf('<body')),s.slice(s.indexOf('<body')));fs.writeFileSync(f,updated);urls.push(canonical);
}
assert.equal(new Set(urls).size,26);
assert.deepEqual(new Set([...fs.readFileSync(path.join(out,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1])),new Set(urls));
fs.writeFileSync(path.join(out,'404.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page not found | Re:ZERO Fan UI</title></head><body><main><h1>Page not found</h1><p><a href="'+base+'">Return to gallery</a></p></main></body></html>\n');
console.log('26 canonical routes, sitemap, robots and noindex 404 generated without changing source body.');
