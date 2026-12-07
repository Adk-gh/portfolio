import React from "react"
import ParticleBackground from "../components/ParticleBackground"
import { useScrollReveal } from "../hooks/useScrollReveal"

const About = () => {
  const [approachRef, isApproachVisible] = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -80px 0px' });
  const [aboutRef, isAboutVisible] = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

  return (
    <section id="about" className="container section-padding" style={{
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-xl)',
      flexWrap: 'wrap',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <ParticleBackground
        particleCount={30}
        color="var(--color-primary)"
        opacity={0.12}
        connectDistance={160}
        size={{ min: 1, max: 3 }}
        speed={0.25}
      />
      <div
        ref={approachRef}
        style={{
          flex: '1',
          minWidth: '300px',
          padding: 'var(--space-md)',
          backgroundColor: 'var(--color-surface)',
          border: 'var(--border-thin)',
          borderRadius: 'var(--radius-md)',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease, opacity 0.6s ease-out, transform 0.6s ease-out',
          cursor: 'default',
          opacity: isApproachVisible ? 1 : 0,
          transform: isApproachVisible ? 'translateY(0)' : 'translateY(30px)'
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = isApproachVisible ? 'translateY(0)' : 'translateY(30px)'; }}
      >
        <h3 style={{ marginBottom: 'var(--space-sm)', color: 'var(--color-primary)' }}>My Approach</h3>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
          I believe in building software that is reliable, accessible, and serves a clear purpose.
          As a BSIT student, I focus on bridging the gap between complex backend logic and
          intuitive user interfaces.
        </p>
      </div>

      <div
        ref={aboutRef}
        style={{
          flex: '2',
          minWidth: '300px',
          opacity: isAboutVisible ? 1 : 0,
          transform: isAboutVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.6s ease-out 0.1s, transform 0.6s ease-out 0.1s'
        }}
      >
        <span style={{
          display: 'block',
          color: 'var(--color-primary)',
          fontSize: '0.8rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: 'var(--space-xs)'
        }}>About Me</span>
        <h2 style={{ fontSize: '2.5rem', color: 'var(--color-text)', fontWeight: '800', marginBottom: 'var(--space-md)' }}>
          Developing a technical foundation
        </h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--color-text)', opacity: 0.9, marginBottom: 'var(--space-md)' }}>
          I am currently pursuing a Bachelor of Science in Information Technology at Dalubhasaan ng Lunsod ng San Pablo.
          My journey in software development is driven by a curiosity for how complex systems work and a passion
          for solving real-world problems through code.
        </p>
        <p style={{ fontSize: '1.1rem', color: 'var(--color-text)', opacity: 0.9 }}>
          From automating student ID verification with AI and architecting hybrid LMS integration systems,
          to building real-time CRM dashboards, I enjoy the challenge of full-stack development—balancing the structure of
          relational databases with the fluidity of modern frontend frameworks.
        </p>
      </div>
    </section>
  )
}

export default About
