import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { useKonamiCode, useClickCounter } from '../hooks/useScrollReveal';
import { useReducedMotion } from '../hooks/useScrollReveal';

const EasterEggContext = createContext(null);

const Toast = ({ message, icon = '🎉', onClose, duration = 4000 }) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '1rem 1.5rem',
        backgroundColor: 'var(--color-primary)',
        color: 'white',
        borderRadius: 'var(--radius-md)',
        boxShadow: '0 10px 40px rgba(35, 75, 59, 0.3)',
        transform: 'translateX(0)',
        opacity: 1,
        transition: prefersReduced ? 'none' : 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        fontWeight: '600',
        fontSize: '0.9rem'
      }}
      role="alert"
      aria-live="polite"
    >
      <span style={{ fontSize: '1.5rem' }}>{icon}</span>
      <span>{message}</span>
    </div>
  );
};

const Confetti = ({ isActive, onComplete }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isActive || prefersReduced) {
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = ['#234B3B', '#B88A4D', '#7C9679', '#F0F4F0', '#1A1F1B'];
    const particleCount = 100;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: -20,
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * 3 + 2,
      radius: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.2
    }));

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-p.radius, -p.radius / 2);
        ctx.lineTo(p.radius, -p.radius / 2);
        ctx.lineTo(p.radius / 2, p.radius);
        ctx.lineTo(-p.radius / 2, p.radius);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      frame++;
      if (frame < 180) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        onComplete?.();
      }
    };

    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [isActive, prefersReduced, onComplete]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999
      }}
      aria-hidden="true"
    />
  );
};

export const EasterEggProvider = ({ children }) => {
  const [showKonamiToast, setShowKonamiToast] = useState(false);
  const [showClickToast, setShowClickToast] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);

  const triggerKonami = () => {
    setShowKonamiToast(true);
    setConfettiActive(true);
    setTimeout(() => setShowKonamiToast(false), 5000);
    setTimeout(() => setConfettiActive(false), 3000);
  };

  const triggerLogoRightClick = () => {
    setShowClickToast(true);
    setConfettiActive(true);
    setTimeout(() => setShowClickToast(false), 5000);
    setTimeout(() => setConfettiActive(false), 3000);
  };

  useKonamiCode(triggerKonami);

  return (
    <EasterEggContext.Provider value={{ triggerLogoRightClick }}>
      <>
        {children}
        <Confetti isActive={confettiActive} />
        {showKonamiToast && (
          <Toast
            message="🎮 Konami Code activated! You found the secret developer mode!"
            icon="🕹️"
            onClose={() => setShowKonamiToast(false)}
          />
        )}
        {showClickToast && (
          <Toast
            message="🖱️ Secret Right-Click activated! You're officially a curious developer!"
            icon="🔮"
            onClose={() => setShowClickToast(false)}
          />
        )}
      </>
    </EasterEggContext.Provider>
  );
};

export const EasterEggLogo = ({ children, ...props }) => {
  const [showHint, setShowHint] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const hintTimeoutRef = useRef(null);
  const holdTimeoutRef = useRef(null);
  const holdIntervalRef = useRef(null);
  const { triggerLogoRightClick } = useContext(EasterEggContext);

  const handleMouseDown = (e) => {
    // Only trigger on left click (button 0)
    if (e.button !== 0) return;
    e.preventDefault();
    // Start hold timer
    setHoldProgress(0);
    holdIntervalRef.current = setInterval(() => {
      setHoldProgress(prev => {
        const next = prev + 0.05; // ~200ms intervals = 20 steps for 2 seconds
        if (next >= 1) {
          clearInterval(holdIntervalRef.current);
          triggerLogoRightClick?.();
          setShowHint(true);
          clearTimeout(hintTimeoutRef.current);
          hintTimeoutRef.current = setTimeout(() => setShowHint(false), 3000);
          return 1;
        }
        return next;
      });
    }, 100); // Check every 100ms, 20 checks = 2 seconds
  };

  const handleMouseUp = () => {
    clearInterval(holdIntervalRef.current);
    clearTimeout(holdTimeoutRef.current);
    setHoldProgress(0);
  };

  const handleMouseLeave = () => {
    clearInterval(holdIntervalRef.current);
    clearTimeout(holdTimeoutRef.current);
    setHoldProgress(0);
  };

  const handleTouchStart = (e) => {
    // Start hold timer for touch
    e.preventDefault();
    setHoldProgress(0);
    holdIntervalRef.current = setInterval(() => {
      setHoldProgress(prev => {
        const next = prev + 0.05;
        if (next >= 1) {
          clearInterval(holdIntervalRef.current);
          triggerLogoRightClick?.();
          setShowHint(true);
          clearTimeout(hintTimeoutRef.current);
          hintTimeoutRef.current = setTimeout(() => setShowHint(false), 3000);
          return 1;
        }
        return next;
      });
    }, 100);
  };

  const handleTouchEnd = () => {
    clearInterval(holdIntervalRef.current);
    clearTimeout(holdTimeoutRef.current);
    setHoldProgress(0);
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      style={{ position: 'relative', cursor: 'pointer', ...props }}
      title="Hold left-click for 2 seconds for a surprise! 👀"
    >
      {children}
      {holdProgress > 0 && holdProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%) translateY(-8px)',
            width: '120px',
            height: '6px',
            backgroundColor: 'var(--color-border)',
            borderRadius: '3px',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 100
          }}
        >
          <div
            style={{
              width: `${holdProgress * 100}%`,
              height: '100%',
              backgroundColor: 'var(--color-primary)',
              borderRadius: '3px',
              transition: 'width 0.1s linear'
            }}
          />
        </div>
      )}
      {showHint && (
        <div
          style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%) translateY(-8px)',
            padding: '6px 12px',
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.7rem',
            fontWeight: '600',
            whiteSpace: 'nowrap',
            opacity: 1,
            animation: 'easter-hint-in 0.3s ease-out',
            pointerEvents: 'none',
            zIndex: 100
          }}
        >
          Secret unlocked! 🔮
        </div>
      )}
      <style jsx global>{`
        @keyframes easter-hint-in {
          from { opacity: 0; transform: translateX(-50%) translateY(-4px); }
          to { opacity: 1; transform: translateX(-50%) translateY(-8px); }
        }
      `}</style>
    </div>
  );
};

export default EasterEggProvider;