import React, {useState, useEffect} from 'react';

export const motionKey = 'ak-portfolio-motion';

export function MotionControl() {
  const [mode, setMode] = useState('full');
  useEffect(() => {
    const sync = () => setMode(document.documentElement.dataset.motion === 'reduced' ? 'reduced' : 'full');
    sync();
    const crossTab = event => {
      if (event.key !== motionKey && event.key !== null) return;
      document.documentElement.dataset.motion = event.newValue === 'reduced' ? 'reduced' : 'full';
      sync();
    };
    window.addEventListener('storage', crossTab);
    return () => window.removeEventListener('storage', crossTab);
  }, []);
  function toggle() {
    const next = mode === 'full' ? 'reduced' : 'full';
    document.documentElement.dataset.motion = next;
    setMode(next);
    try { localStorage.setItem(motionKey, next); } catch {}
  }
  return <button type="button" className="motion-control" onClick={toggle}>{mode === 'full' ? 'Reduce motion' : 'Enable full motion'}</button>;
}
