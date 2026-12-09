'use client';
import {useEffect,useState} from 'react';
import Scene from './Scene';
export default function Dashboard(){
  const [s,set]=useState(null), [age,setAge]=useState(Infinity);
  useEffect(()=>{
    let ws,timer,disposed=false,last=-Infinity,seq=0;
    function connect(){
      ws=new WebSocket('ws://127.0.0.1:8765');
      ws.onopen=()=>{seq=0};
      ws.onmessage=e=>{
        const p=JSON.parse(e.data);
        if(p.seq<=seq)return;
        seq=p.seq; last=performance.now(); set(p);
      };
      ws.onclose=()=>{if(!disposed)timer=setTimeout(connect,1000)};
    }
    connect();
    const tick=setInterval(()=>setAge(performance.now()-last),200);
    return ()=>{disposed=true;clearInterval(tick);clearTimeout(timer);ws.close()};
  },[]);
  return <main><h1>R1 로봇 관제</h1>
    <p>{age>1500?'상태 갱신 지연':'수신 중'} · seq {s?.seq}</p>
    <p>배터리 {s?.battery??'미수신'} / 부하 {s?.load??'미수신'}</p>
    <Scene pose={s}/></main>;
}
