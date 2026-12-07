import React from "react"
import ParticleBackground from "../components/ParticleBackground"
import { useStaggerReveal } from "../hooks/useScrollReveal"

const Skills = () => {
  const [getRef, visibleIndices] = useStaggerReveal(4, { staggerDelay: 120, threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  const skillGroups = [
    {
      category: "Frontend",
      businessValue: "Fast, responsive web applications that engage users and drive conversions.",
      skills: [
        { name: "React.js", level: "advanced" },
        { name: "Next.js", level: "intermediate" },
        { name: "Tailwind CSS", level: "advanced" },
        { name: "HTML5/CSS3", level: "advanced" },
        { name: "JavaScript", level: "advanced" }
      ]
    },
    {
      category: "Backend",
      businessValue: "Secure APIs and logic that power reliable applications and seamless data flow.",
      skills: [
        { name: "Node.js", level: "intermediate" },
        { name: "Express.js", level: "intermediate" },
        { name: "PHP", level: "intermediate" },
        { name: "Python/Flask", level: "intermediate" }
      ]
    },
    {
      category: "Databases",
      businessValue: "Structured, scalable data architecture that ensures integrity and rapid growth.",
      skills: [
        { name: "PostgreSQL", level: "intermediate" },
        { name: "Supabase", level: "advanced" },
        { name: "Firebase", level: "advanced" },
        { name: "MySQL", level: "intermediate" }
      ]
    },
    {
      category: "Tools & Others",
      businessValue: "Efficient workflows, cross-platform reach, and validated code that ship faster with fewer bugs.",
      skills: [
        { name: "Git/GitHub", level: "advanced" },
        { name: "Electron", level: "intermediate" },
        { name: "Capacitor", level: "intermediate" },
        { name: "Zod", level: "intermediate" },
        { name: "XAMPP", level: "advanced" }
      ]
    }
  ];

  const getLevelColor = (level) => {
    switch(level) {
      case 'advanced': return 'var(--color-primary)';
      case 'intermediate': return 'var(--color-muted)';
      default: return 'var(--color-border)';
    }
  }

  return (
    <section id="skills" className="container section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <ParticleBackground
        particleCount={28}
        color="var(--color-primary)"
        opacity={0.1}
        connectDistance={140}
        size={{ min: 1, max: 3 }}
        speed={0.22}
      />
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
        <span className="mono" style={{
          display: 'block',
          color: 'var(--color-primary)',
          fontSize: '0.75rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: 'var(--space-xs'
        }}>Technical Proficiency</span>
        <h2 style={{ fontSize: '2.5rem', color: 'var(--color-text)', fontWeight: '800', letterSpacing: '-0.02em' }}>Skills & Technologies</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'var(--space-xl)',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        {skillGroups.map((group, idx) => (
          <div
            key={group.category}
            ref={getRef(idx)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-sm)',
              opacity: visibleIndices.has(idx) ? 1 : 0,
              transform: visibleIndices.has(idx) ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: 'var(--space-sm'
            }}>
              <span className="mono" style={{
                fontSize: '0.9rem',
                fontWeight: '700',
                color: 'var(--color-primary)',
                textTransform: 'uppercase'
              }}>
                {group.category}
              </span>
              <div style={{
                flex: 1,
                height: '1px',
                backgroundColor: 'var(--color-border)'
              }} />
            </div>

            <p style={{
              fontSize: '0.85rem',
              color: 'var(--color-muted)',
              marginBottom: 'var(--space-sm',
              marginTop: 'var(--space-xxs',
              lineHeight: '1.5'
            }}>
              {group.businessValue}
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px 12px'
            }}>
              {group.skills.map(skill => (
                <div key={skill.name} style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  backgroundColor: 'var(--color-surface)',
                  border: 'var(--border-thin)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  color: 'var(--color-text)',
                  fontWeight: '500',
                  transition: 'border-color 0.15s ease, background-color 0.15s ease, transform 0.15s ease',
                  cursor: 'default'
                }} onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                     onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: getLevelColor(skill.level)
                  }} />
                  <span style={{ opacity: skill.level === 'advanced' ? 1 : 0.8 }}>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills