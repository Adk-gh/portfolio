import React from "react"
import ParticleBackground from "../components/ParticleBackground"
import Typewriter from "../components/Typewriter"
import { useScrollReveal } from "../hooks/useScrollReveal"

const Hero = () => {
  const [heroRef, isHeroVisible] = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

  // Reusable inline SVG for Baybayin "AB" (ᜀᜊ)
const BaybayinAB = ({ size = "1rem", color = "currentColor" }) => (
  <span
    style={{
      fontFamily: "'Noto Sans Tagalog', sans-serif",
      fontSize: size,
      color: color,
      lineHeight: 1,
      userSelect: 'none',
    }}
  >
    ᜀᜊ᜔
  </span>
)

  return (
    <section id="home" className="container section-padding" ref={heroRef} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      minHeight: '75vh',
      position: 'relative',
      overflow: 'hidden',
      opacity: isHeroVisible ? 1 : 0,
      transform: isHeroVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
    }}>
      <ParticleBackground
        particleCount={35}
        color="var(--color-primary)"
        opacity={0.15}
        connectDistance={180}
        size={{ min: 1, max: 3 }}
        speed={0.3}
      />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, var(--color-soft-green) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: 0,
        pointerEvents: 'none'
      }} />
      {/* Technical Pill Badge */}
      <div
        className="mono"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 14px',
          backgroundColor: 'var(--color-soft-green)',
          color: 'var(--color-primary)',
          borderRadius: '999px',
          fontSize: '0.75rem',
          fontWeight: '700',
          marginBottom: 'var(--space-md)',
        }}
      >
        <span
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-primary)',
            animation: 'statusPulse 2.5s infinite ease-in-out',
          }}
        />
        <span>01 // FULL-STACK DEVELOPER</span>
        <span style={{ opacity: 0.35 }}>|</span>
        <span
          title="Baybayin: AB (Aderik Bermas)"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            color: 'var(--color-focus)',
          }}
        >
          <BaybayinAB size={18} color="var(--color-focus)" />
        </span>
      </div>

      <h1
        style={{
          fontSize: 'clamp(3rem, 8vw, 5rem)',
          lineHeight: '1',
          color: 'var(--color-text)',
          marginBottom: 'var(--space-sm)',
          fontWeight: '800',
          letterSpacing: '-0.05em',
          marginTop: 'var(--space-xs)',
        }}
      >
        Aderik <span style={{ color: 'var(--color-primary)' }}>"Adi"</span> Bermas
      </h1>

      <h2
        style={{
          fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
          fontWeight: '500',
          color: 'var(--color-muted)',
          marginBottom: 'var(--space-lg)',
          lineHeight: '1.4',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <Typewriter
          texts={['Software Developer', 'Problem Solver', 'System Architect', 'Automation Enthusiast']}
          typeSpeed={120}
          deleteSpeed={80}
          pauseDuration={4000}
          style={{ color: 'var(--color-muted)' }}
        />
        <span style={{ color: 'var(--color-focus)', fontSize: '0.9rem' }}>●</span>
        <span>BSIT Student</span>
      </h2>

      <p
        style={{
          fontSize: '1.25rem',
          marginBottom: 'var(--space-xl)',
          maxWidth: '700px',
          color: 'var(--color-muted)',
          lineHeight: '1.7',
          marginInline: 'auto',
          opacity: isHeroVisible ? 1 : 0,
          transform: isHeroVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s'
        }}
      >
        Specializing in <strong style={{ color: 'var(--color-primary)', fontWeight: '600' }}>full-stack architecture</strong>.
        I build reliable, database-driven systems and automated workflows that
        bridge the gap between complex logic and intuitive user experiences.
      </p>

      <div
        style={{
          display: 'flex',
          gap: 'var(--space-md)',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: isHeroVisible ? 1 : 0,
          transform: isHeroVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s'
        }}
      >
        <button
          onClick={() =>
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }
          style={{
            padding: '1rem 2.5rem',
            fontSize: '1rem',
            fontWeight: '600',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-md)',
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-primary-hover)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-primary)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          View Projects
        </button>
        <button
          onClick={() =>
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }
          style={{
            padding: '1rem 2.5rem',
            fontSize: '1rem',
            fontWeight: '600',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'transparent',
            color: 'var(--color-text)',
            border: 'var(--border-thin)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-surface)'; e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          Get in Touch
        </button>
      </div>
    </section>
  )
}

export default Hero
