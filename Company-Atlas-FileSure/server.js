const http=require('node:http');
const path=require('node:path');
const fs=require('node:fs');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.csv':'text/csv; charset=utf-8'};
const publicFiles=new Set(['index.html','styles.css','app.js','search.js','companies-data.js','companies.csv']);
http.createServer((req,res)=>{
 let name;
 try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\//,'')||'index.html';}catch{res.writeHead(400);return res.end('Bad request');}
 if(!publicFiles.has(name)){res.writeHead(404);return res.end('Not found');}
 fs.readFile(path.join(__dirname,name),(err,data)=>{if(err){res.writeHead(500);return res.end('Server error');}res.writeHead(200,{'Content-Type':mime[path.extname(name)]});res.end(data);});
}).listen(3000,()=>console.log('Company Atlas: http://localhost:3000'));
