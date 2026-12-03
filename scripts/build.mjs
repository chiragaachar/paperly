import { mkdir, cp, rm } from 'node:fs/promises';
await rm('dist', { recursive:true, force:true });
await mkdir('dist/vendor', {recursive:true});
await cp('public','dist',{recursive:true});
await cp('node_modules/pdf-lib/dist/pdf-lib.min.js','dist/vendor/pdf-lib.min.js');
for(const file of ['pdf.mjs','pdf.worker.mjs']) await cp(`node_modules/pdfjs-dist/build/${file}`,`dist/vendor/${file}`);
for(const folder of ['cmaps','standard_fonts','wasm']) await cp(`node_modules/pdfjs-dist/${folder}`,`dist/vendor/${folder}`,{recursive:true});
console.log('Built Paperly into dist/');
