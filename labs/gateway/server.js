import {WebSocketServer} from 'ws';
import {createInterface} from 'node:readline';
const wss = new WebSocketServer({host:'127.0.0.1',port:8765});
let seq=0, latest;
function publish(input) {
  if (![input.x,input.y,input.yaw].every(Number.isFinite)) return;
  latest=JSON.stringify({...input,id:'R1',seq:++seq});
  for (const c of wss.clients) if(c.readyState===1) c.send(latest);
}
wss.on('connection',c=>{if(latest)c.send(latest)});
if(process.argv.includes('--ros')){
  for await(const line of createInterface({input:process.stdin})){
    try {publish(JSON.parse(line))} catch {console.error('invalid JSON')}
  }
} else {
  setInterval(()=>publish({x:Math.cos(seq/10),y:Math.sin(seq/10),
    yaw:seq/10,battery:80-seq%20,load:30+seq%15}),200);
}
