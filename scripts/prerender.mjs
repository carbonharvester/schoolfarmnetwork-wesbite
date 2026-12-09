import {readFile,writeFile,rm,mkdir} from 'node:fs/promises';
import {render,routes} from '../.prerender/entry-server.js';
const dist=new URL('../dist/',import.meta.url);
const template=await readFile(new URL('index.html',dist),'utf8');
const home=routes['/'];
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
for(const [path,meta] of Object.entries(routes)){
 let html=template.replace('<!--app-html-->',render(path));
 if(path!=='/'){
  html=html.replaceAll(esc(home.title),esc(meta.title)).replaceAll(home.title,meta.title)
   .replaceAll(esc(home.description),esc(meta.description)).replaceAll(home.description,meta.description)
   .replaceAll('href="https://schoolfarmnetwork.com/"',`href="https://schoolfarmnetwork.com${path}"`)
   .replaceAll('property="og:url" content="https://schoolfarmnetwork.com/"',`property="og:url" content="https://schoolfarmnetwork.com${path}"`);
  await mkdir(new URL('.'+path,dist),{recursive:true});
 }
 await writeFile(new URL('.'+path+'index.html',dist),html);
}
await writeFile(new URL('404.html',dist),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | School Farm Network</title></head><body style="background:#f7f5ef;color:#0e3b2e;font:20px system-ui;padding:10%"><h1>Page not found.</h1><a href="/">Return to School Farm Network</a></body></html>');
await rm(new URL('../.prerender',import.meta.url),{recursive:true,force:true});
console.log('Prerendered '+Object.keys(routes).join(', ')+'. Deployment directory: dist only.');
