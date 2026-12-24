import {cp,mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..');
await mkdir(resolve(root,'dist/assets'),{recursive:true});
await cp(resolve(root,'frontend/index.html'),resolve(root,'dist/index.html'));
await cp(resolve(root,'frontend/styles'),resolve(root,'dist/assets/styles'),{recursive:true});
await cp(resolve(root,'frontend/scripts'),resolve(root,'dist/assets/scripts'),{recursive:true});
await cp(resolve(root,'frontend/features/documents'),resolve(root,'dist/assets/documents'),{recursive:true});
console.log('Built frontend into dist/');
