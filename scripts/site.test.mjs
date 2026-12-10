import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const visibleText=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
test('Prerendered content and metadata survive without JavaScript',()=>{
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 for(const text of ['School Farm Network | School land that pays for school lunch','How it','School days. Full of possibility.','What brings','School%20Farm%20Network%20enquiry']) assert.ok(visibleText.includes(text)||html.includes(text),text);
 assert.ok(html.includes('rel="canonical" href="https://schoolfarmnetwork.com/"'));
 assert.ok(!html.includes("noindex"));
 assert.ok(html.includes("https://schoolfarmnetwork.com/sfn-symbol.png"));
});
test('Homepage anchors resolve to real sections',()=>{
 const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));
 for(const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(match[1]),match[1]);
});
test('Only approved output files ship; no legacy documents or pages',async()=>{
 const files=await readdir(new URL('../dist',import.meta.url));
 for(const file of files) assert.ok(['index.html','404.html','robots.txt','sitemap.xml','SFN_Fresh_Herb_Specifications_2027.pdf','favicon.svg','favicon.png','sfn-symbol.png','assets','social-preview.png','session1','session2','network','buyers','funders','schools','about','impact'].includes(file),file);
 assert.ok(!/funding request|export plan|meal.contribution|cost per meal|forecast|staffing ratio/i.test(html));
});

test('Audience pages are prerendered with their own titles and working forms',async()=>{
 for(const [dir,title,text] of [['buyers','Fresh herb supplier and exporter, Kenya','Request samples'],['funders','For funders and partners','Where you'],['schools','For schools','What a school'],['about','Our story | School Farm Network','Oloosirkon'],['impact','Impact | School Farm Network','What we will']]){
  const page=await readFile(new URL(`../dist/${dir}/index.html`,import.meta.url),'utf8');
  assert.equal((page.match(/<h1\b/g)||[]).length,1,dir);
  assert.ok(page.includes(title),title);assert.ok(page.includes(text),text);
  assert.ok(page.includes(`rel="canonical" href="https://schoolfarmnetwork.com/${dir}/"`),dir);
  const ids=new Set([...page.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));
  for(const match of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(match[1]),`${dir} #${match[1]}`);
 }
 for(const dir of ['buyers','schools']) assert.ok((await readFile(new URL(`../dist/${dir}/index.html`,import.meta.url),'utf8')).includes('data-netlify="true"'),dir);
});
