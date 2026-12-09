'use client';
import { useState } from 'react';
import Scene from '../../components/Scene';

export default function ScenePractice() {
  const [x, setX] = useState(0);
  return <main>
    <h1>한 좌표로 장면 그리기</h1>
    <label>x 좌표 (m) <input type="range" min="-2" max="2" step="0.5" value={x}
      onChange={event => setX(Number(event.target.value))} /></label>
    <output>{x} m</output>
    <Scene pose={{ x, y: 0, yaw: 0 }} />
  </main>;
}
