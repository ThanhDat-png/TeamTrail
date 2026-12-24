import {readFile,readdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import vm from 'node:vm';
const root=resolve(import.meta.dirname,'..');
for(const path of ['frontend/scripts/app.js','frontend/features/documents/store.js','frontend/features/documents/ui.js'])new vm.Script(await readFile(resolve(root,path),'utf8'),{filename:path});
const html=await readFile(resolve(root,'dist/index.html'),'utf8');
for(const path of [...html.matchAll(/(?:src|href)="(\/assets\/[^\"]+)"/g)].map(x=>x[1]))await readFile(resolve(root,'dist'+path));
console.log('JavaScript syntax and built asset references passed');
