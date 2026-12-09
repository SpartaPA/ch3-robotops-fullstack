'use client';
import {useEffect, useState} from 'react';

export default function Console() {
  const [robot, setRobot] = useState('');
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    setSummary(null);
    setError('');
    const origin = process.env.NEXT_PUBLIC_API_ORIGIN || '';
    fetch(origin + '/api/summary?robot=' + encodeURIComponent(robot),
          {signal: controller.signal})
      .then(response => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(setSummary)
      .catch(err => {if (err.name !== 'AbortError') setError(err.message);});
    return () => controller.abort();
  }, [robot]);
  return <main><h1>운반 작업 결과</h1>
    <label>로봇 선택 <select value={robot} onChange={e => setRobot(e.target.value)}>
      <option value="">전체</option><option>R1</option><option>R2</option>
    </select></label>
    <p aria-live="polite">{error || (summary
      ? '완료 ' + summary.successes + '건 / 전체 ' + summary.total + '건'
      : '집계 중…')}</p>
  </main>;
}
