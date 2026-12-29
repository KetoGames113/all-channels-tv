const http=require('http'),zlib=require('zlib'),os=require('os');
const PORT=8766;let server=null;
function stop(){if(server){server.close();server=null}}
function start(text,code){stop();const body=zlib.gzipSync(Buffer.from(text,'utf8'));let wrong=0;
 server=http.createServer((q,r)=>{const h={'Content-Type':'text/plain; charset=utf-8','Access-Control-Allow-Origin':'*','Cache-Control':'no-store',Connection:'close'};
  if(q.url==='/ping'){r.writeHead(200,h);return r.end('all-channels')}
  if(q.url==='/list?code='+code){r.writeHead(200,{...h,'Content-Encoding':'gzip'});return r.end(body)}
  r.writeHead(403,h);r.end();if(q.url.startsWith('/list?')&&++wrong>=10)stop()});
 server.on('error',()=>{server=null});server.listen(PORT,'0.0.0.0');return true}
const ips=()=>Object.values(os.networkInterfaces()).flat().filter(a=>a&&!a.internal&&(a.family==='IPv4'||a.family===4)&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address)).map(a=>a.address);
module.exports={start,stop,ips,PORT};
