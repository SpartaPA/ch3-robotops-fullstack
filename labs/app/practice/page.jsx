'use client';
import { useState } from 'react';

const summaries = {
  '전체': { total: 10, successes: 8 },
  R1: { total: 5, successes: 4 },
  R2: { total: 5, successes: 4 },
};

export default function PracticePage() {
  const [robot, setRobot] = useState('전체');
  const { total, successes } = summaries[robot];
  return <main>
    <h1>작업 결과 읽기</h1>
    <label>로봇 선택 <select value={robot} onChange={event => setRobot(event.target.value)}>
      {Object.keys(summaries).map(id => <option key={id}>{id}</option>)}
    </select></label>
    <p aria-live="polite">{robot} · 성공 {successes}건 / 전체 {total}건</p>
  </main>;
}
