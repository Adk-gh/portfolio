import React, { useRef, useState, useEffect } from 'react';
import { useReducedMotion } from '../hooks/useScrollReveal';

const MagneticButton = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  magneticStrength = 0.4,
  rippleColor = 'rgba(255,255,255,0.3)',
  ...props
}) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);
  const prefersReduced = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const variants = {
    primary: {
      base: 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]',
      hover: 'hover:bg-[var(--color-primary-hover)] hover:border-[var(--color-primary-hover)]'
    },
    secondary: {
      base: 'bg-transparent text-[var(--color-primary)] border-[var(--color-border)]',
      hover: 'hover:bg-[var(--color-soft-green)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary-hover)]'
    },
    ghost: {
      base: 'bg-transparent text-[var(--color-text)] border-transparent',
      hover: 'hover:bg-[var(--color-soft-green)]'
    }
  };

  const handleMouseMove = (e) => {
    if (prefersReduced || disabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * magneticStrength;
    const deltaY = (e.clientY - centerY) * magneticStrength;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    if (prefersReduced) return;
    setPosition({ x: 0, y: 0 });
  };

  const handleClick = (e) => {
    if (prefersReduced || disabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const ripple = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      size: Math.max(rect.width, rect.height) * 2
    };

    setRipples(prev => [...prev, ripple]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== ripple.id));
    }, 600);

    onClick?.(e);
  };

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const style = element.style;
    if (prefersReduced) {
      style.transform = 'translate(0, 0)';
      return;
    }

    const animate = () => {
      style.transform = `translate(${position.x}px, ${position.y}px)`;
      requestAnimationFrame(animate);
    };
    animate();
  }, [position, prefersReduced]);

  const selectedVariant = variants[variant] || variants.primary;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={`
        relative overflow-hidden inline-flex items-center justify-center gap-2
        min-h-[42px] px-4 py-2
        border rounded-[9px]
        font-inherit text-sm font-semibold
        transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${selectedVariant.base} ${selectedVariant.hover} ${className}
      `.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{
        transform: prefersReduced ? 'none' : `translate(${position.x}px, ${position.y}px)`,
        transition: prefersReduced ? 'none' : 'transform 0.15s ease-out'
      }}
      {...props}
    >
      {ripples.map(ripple => (
        <div
          key={ripple.id}
          style={{
            position: 'absolute',
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
            borderRadius: '50%',
            backgroundColor: rippleColor,
            transform: 'translate(-50%, -50%) scale(0)',
            animation: 'magnetic-ripple 0.6s ease-out forwards',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />
      ))}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
      <style jsx global>{`
        @keyframes magnetic-ripple {
          to { transform: translate(-50%, -50%) scale(1); opacity: 0; }
        }
      `}</style>
    </button>
  );
};

export default MagneticButton;