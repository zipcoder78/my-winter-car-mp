let world=null,expires=0;
function transfer(req,res,finish){
  const size=Number(req.headers['content-length']);
  if(req.method!=='POST'||!Number.isInteger(size)||size<0||size>16777216)return finish(400);
  const t=req.headers['x-time'],sig=req.headers['x-auth']||'';
  if(!/^\d+$/.test(t)||Math.abs(Date.now()-Number(t))>120000||!/^[a-f0-9]{64}$/.test(sig))return finish(403);
  const chunks=[];
  req.on('data',c=>chunks.push(c));
  req.on('end',()=>{
    const data=Buffer.concat(chunks);
    const mac=crypto.createHmac('sha256',Buffer.from(key,'hex')).update(req.url+'|'+t+'|').update(data).digest();
    if(!crypto.timingSafeEqual(mac,Buffer.from(sig,'hex')))return finish(403);
    if(req.url==='/host'){
      frames.fill(null);times.fill(0);last.fill(0n);world=data;expires=Date.now()+1800000;
      const expiry=expires;
      setTimeout(()=>{if(expires===expiry)world=null},1800000).unref();
      return finish(204);
    }
    if(!world||Date.now()>expires)return finish(404);
    finish(200,world);
  });
}
const crypto=require('node:crypto');
const key=process.env.ROOM_CODE;
if(!/^[0-9a-f]{32}$/i.test(key||''))throw Error('Set ROOM_CODE to 32 hex characters');
const last=[0n,0n],frames=[null,null],times=[0,0];
require('node:http').createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store');
  function finish(status,data){res.writeHead(status);res.end(data)}
  if(req.method==='GET' && req.url==='/')return finish(200,'Winter Duo ready');
  if(req.url==='/host'||req.url==='/guest')return transfer(req,res,finish);
  const modern=req.url==='/sync4';
  const vehicles=req.url==='/sync5';const shops=req.url==='/sync6';const services=req.url==='/sync7';const actors=req.url==='/sync8';const interactions=req.url==='/sync9';const equipment=req.url==='/sync10';const jobs=req.url==="/sync12";const size=jobs?5365:equipment?5237:interactions?4597:actors?4085:services?2805:shops?2741:vehicles?1201:modern?541:57;
  if(req.method!=='POST'||(!jobs&&!equipment&&!interactions&&!actors&&!services&&!shops&&!vehicles&&!modern&&req.url!=='/sync')||Number(req.headers['content-length'])!==size)return finish(400);
  const parts=[];
  req.on('data',p=>parts.push(p));
  req.on('end',()=>{
    const b=Buffer.concat(parts),i=b[0];
    if(b.length!==size||i>1)return finish(400);
    const tag=crypto.createHmac('sha256',Buffer.from(key,'hex')).update(b.subarray(0,size-32)).digest();
    if(!crypto.timingSafeEqual(tag,b.subarray(size-32)))return finish(403);
    const seq=b.readBigInt64LE(1);
    if(seq<=last[i])return finish(409);
    last[i]=seq;frames[i]=b;times[i]=Date.now();
    if(frames[1-i]?.length===size && Date.now()-times[1-i]<3000)return finish(200,frames[1-i]);
    finish(204);
  });
}).listen(Number(process.env.PORT||10000),'0.0.0.0',()=>console.log('Winter Duo ready'));









