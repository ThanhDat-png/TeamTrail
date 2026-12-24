import {createServer} from 'node:http';
import {handleRequest} from './app.mjs';
const port=Number(process.env.PORT||3001);
createServer(handleRequest).listen(port,'127.0.0.1',()=>console.log(`TeamTrail API scaffold: http://127.0.0.1:${port}/health`));
