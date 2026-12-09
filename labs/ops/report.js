import {readFileSync,writeFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('./jobs.json',import.meta.url)));
const ok=rows.filter(x=>x.result==='ok');
const times=rows.map(x=>x.ms).sort((a,b)=>a-b);
const reasons={};
for(const x of rows)if(x.result!=='ok')
  reasons[x.reason]=(reasons[x.reason]??0)+1;
const report={jobs:rows.length,success:ok.length/rows.length,
  p95_ms:times[Math.ceil(.95*times.length)-1],
  costPerSuccess:ok.length?rows.reduce((s,x)=>s+x.cost,0)/ok.length:null,
  reasons};
writeFileSync('report.json',JSON.stringify(report,null,2));
console.log(report);
