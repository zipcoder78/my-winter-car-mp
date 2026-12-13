const udp = require("node:dgram").createSocket("udp4");
const crypto = require("node:crypto");
const key = crypto.randomBytes(16);
console.log("Private room code:",key.toString("hex"));
const peers = [null,null];
const last = [0n,0n];
udp.on("message",(b,r)=>{
  if(b.length!==57 || b[0]>1)return;
  const tag=crypto.createHmac("sha256",key).update(b.subarray(0,25)).digest();
  if(!crypto.timingSafeEqual(tag,b.subarray(25)))return;
  const role=b[0], seq=b.readBigInt64LE(1);
  if(seq<=last[role])return;
  last[role]=seq;
  peers[role]={address:r.address,port:r.port,time:Date.now()};
  const other=peers[1-role];
  if(other && Date.now()-other.time<5000)udp.send(b,other.port,other.address);
});
udp.bind(28137,"0.0.0.0",()=>console.log("Listening on UDP 28137"));
