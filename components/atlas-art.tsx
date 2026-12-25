'use client';
import { useState, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';

export function AtlasArt({ locale }: { locale: 'ru' | 'en' }) {
  const ru = locale === 'ru';
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(mq.matches);
    const handle = () => setPaused(mq.matches);
    mq.addEventListener('change', handle);
    return () => mq.removeEventListener('change', handle);
  }, []);
  const positions = [[22, 64], [31, 45], [43, 61], [51, 26], [63, 36], [76, 50], [68, 71], [88, 34]];
  const label = paused ? ru ? 'Включить анимацию' : 'Enable animation' : ru ? 'Приостановить анимацию' : 'Pause animation';
  return <figure className={`atlas-plate${paused ? ' atlas-still' : ''}`}>
    <div className="atlas-art">
      <img src="/atlas/operator.webp" width="1440" height="810" alt={ru ? 'Авторская пиксельная иллюстрация: инженер за двумя терминалами в старой обсерватории' : 'Original pixel illustration: an engineer at two terminals in an old observatory'} fetchPriority="high" decoding="async" />
      <span className="atlas-art-id">PL. 01 / A</span>
      <div className="atlas-dust" aria-hidden="true">
        {positions.map(([x,y],i) => <i key={i} style={{left: x+'%', top: y+'%', animationDelay: (-i*.83)+'s'}}/>)}
      </div>
      <button type="button" className="atlas-motion" onClick={() => setPaused(v => !v)} aria-label={label} title={label}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button>
    </div>
    <figcaption><span><b>FIG. 01</b> {ru ? 'Рабочая станция' : 'The workstation'}</span><small>{ru ? 'ПОЛЕВОЙ ЭСКИЗ' : 'FIELD STUDY'}</small></figcaption>
  </figure>;
}
