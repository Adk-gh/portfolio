import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../hooks/useScrollReveal';

const ScrollProgress = ({ color = 'var(--color-primary)', height = 3 }) => {
  const [progress, setProgress] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;
      setProgress(Math.min(1, Math.max(0, scrollPercent)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReduced]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height,
        backgroundColor: 'transparent',
        zIndex: 9999,
        pointerEvents: 'none'
      }}
      aria-hidden="true"
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: '100%',
          backgroundColor: color,
          transformOrigin: 'left',
          transform: `scaleX(${progress})`,
          transition: prefersReduced ? 'none' : 'transform 0.1s linear',
          borderRadius: `0 0 ${height * 2}px 0`
        }}
      />
    </div>
  );
};

export default ScrollProgress;