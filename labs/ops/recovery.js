// 로컬 사건 재생기. 모든 분기는 운영 기록만 생성한다.
import {readFileSync,writeFileSync} from 'node:fs';
const jobs=JSON.parse(readFileSync(new URL('./jobs.json',import.meta.url)));
const events=[];
function log(job,action,actor,robot=job.robot){
  events.push({order:events.length+1,task:job.id,robot,action,actor});
}
for(const job of jobs){
  log(job,'accepted','scheduler');
  if(job.result==='ok'){log(job,'completed','fixture');continue}
  log(job,job.reason,'monitor');
  if(job.reason==='timeout'){
    log(job,'retry_1','policy');log(job,'timeout_again','fixture');
    log(job,'cancel_confirmed','fixture');log(job,'assigned','scheduler','R3');
    log(job,'completed','fixture','R3');
  } else {
    log(job,'approval_pending','policy');
    const allow=process.argv.includes('--approve');
    log(job,allow?'approved':'held','simulated_operator');
    if(allow)log(job,'completed','fixture');
  }
}
writeFileSync('audit.json',JSON.stringify(events,null,2));
console.table(events.filter(x=>['T09','T10'].includes(x.task)));
