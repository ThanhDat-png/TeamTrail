/** Local backend foundation. Only GET /health exists; app modules are not API endpoints yet. */
export function handleRequest(req,res){
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method==='GET'&&req.url==='/health'){
    res.writeHead(200);res.end(JSON.stringify({status:'ok',service:'teamtrail-api',stage:'scaffold'}));return;
  }
  res.writeHead(404);res.end(JSON.stringify({message:'API này chưa được triển khai.'}));
}
