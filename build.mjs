import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';

fs.mkdirSync('docs',{recursive:true});
fs.mkdirSync('.cache',{recursive:true});
const opts={bundle:true,jsx:'automatic',logLevel:'warning',define:{'process.env.NODE_ENV':'"production"'}};
await build({...opts,entryPoints:['src/client.jsx'],platform:'browser',format:'iife',target:'es2022',outfile:'docs/site.js',minify:true,legalComments:'eof'});
await build({...opts,stdin:{contents:"export {renderToString} from 'react-dom/server'; export {createElement} from 'react'; export {Portfolio} from './src/portfolio.jsx';",resolveDir:process.cwd()},platform:'node',packages:'external',format:'esm',outfile:'.cache/render.mjs'});
const {renderToString,createElement,Portfolio}=await import(pathToFileURL(path.resolve('.cache/render.mjs')));
const body=renderToString(createElement(Portfolio));
const result=spawnSync('node',['node_modules/@tailwindcss/cli/dist/index.mjs','-i','src/style.css','-o','docs/site.css','--minify'],{stdio:'inherit'});
if(result.status!==0)throw new Error('Stylesheet build failed.');

const licenses=['src/vendor/liquid-glass/LICENSE','node_modules/react/LICENSE','node_modules/react-dom/LICENSE','node_modules/scheduler/LICENSE','node_modules/@ui-sdk/react/LICENSE','node_modules/@ui-sdk/core/LICENSE','node_modules/tailwindcss/LICENSE','docs/assets/Inter-LICENSE.txt'];
const notices=licenses.map(file=>file+'\n'+fs.readFileSync(file,'utf8')).join('\n\n');
fs.writeFileSync('docs/THIRD-PARTY-NOTICES.txt',notices);
const head='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#e4e7f0"><meta name="description" content="Selected work by Anal Kanti Roy in customer operations, career writing, digital products and animation. Kolkata, India."><meta property="og:site_name" content="Anal Kanti Roy"><meta property="og:title" content="Anal Kanti Roy"><meta property="og:description" content="Customer operations and independent projects from Kolkata."><title>Anal Kanti Roy</title><link rel="icon" type="image/png" sizes="32x32" href="./assets/ak-favicon.png"><link rel="apple-touch-icon" sizes="180x180" href="./assets/ak-touch.png"><script>try{document.documentElement.dataset.motion=localStorage.getItem("ak-portfolio-motion")==="reduced"?"reduced":"full"}catch{document.documentElement.dataset.motion="full"}</script><link rel="stylesheet" href="./site.css"></head>';
const tail='<noscript><p style="padding:1rem;text-align:center">Enable JavaScript for the interactive project pages. <a href="https://forestalpine.gumroad.com/l/calm-home-operating-system">Calm Home Studio on Gumroad</a> · <a href="https://www.youtube.com/@NightShiftBrainYT">Night Shift Brain on YouTube</a> · <a href="./assets/retail-resume-writing-sample.pdf" download>Writing sample PDF</a></p></noscript>';
const html=head+'<body><div id="app">'+body+'</div>'+tail+'<script defer src="./site.js"></script></body></html>';
fs.writeFileSync('docs/index.html',html);
console.log('Built the portfolio for GitHub Pages.');
