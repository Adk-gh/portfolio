import { projects } from "../data/projects"
import ParticleBackground from "../components/ParticleBackground"
import { useStaggerReveal, useScrollReveal } from "../hooks/useScrollReveal"

const BusinessImpactSummary = () => {
  const [headingRef, isHeadingVisible] = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -80px 0px' });
  const allOutcomes = projects
    .map(p => p.businessImpact?.keyOutcomes ?? [])
    .flat()

  const allBusinessValues = projects
    .map(p => p.businessImpact?.businessValue ?? "")
    .filter((v, i, arr) => v && arr.indexOf(v) === i)

  const [getOutcomeRef, visibleOutcomes] = useStaggerReveal(allOutcomes.length, { staggerDelay: 100, threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  const [getValueRef, visibleValues] = useStaggerReveal(allBusinessValues.length, { staggerDelay: 120, threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  return (
    <section id="business-impact" className="container section-padding" style={{ paddingTop: 'var(--space-xl)', position: 'relative', overflow: 'hidden' }}>
      <ParticleBackground
        particleCount={28}
        color="var(--color-primary)"
        opacity={0.1}
        connectDistance={140}
        size={{ min: 1, max: 3 }}
        speed={0.22}
      />
      <div ref={headingRef} style={{ textAlign: 'center', marginBottom: 'var(--space-xl)', opacity: isHeadingVisible ? 1 : 0, transform: isHeadingVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.6s ease-out, transform 0.6s ease-out' }}>
        <span className="mono" style={{
          display: 'block',
          color: 'var(--color-primary)',
          fontSize: '0.75rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: 'var(--space-xs)'
        }}>Business Impact</span>
        <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', color: 'var(--color-text)', fontWeight: '800', letterSpacing: '-0.02em' }}>
          How I Help Your Business Grow
        </h2>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Key Outcomes Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--space-md)',
          marginBottom: 'var(--space-xl)'
        }}>
          {allOutcomes.map((outcome, idx) => (
            <div
              key={idx}
              ref={getOutcomeRef(idx)}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: 'var(--border-thin)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-md)',
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease, opacity 0.6s ease-out, transform 0.6s ease-out',
                cursor: 'default',
                opacity: visibleOutcomes.has(idx) ? 1 : 0,
                transform: visibleOutcomes.has(idx) ? 'translateY(0)' : 'translateY(20px)'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = visibleOutcomes.has(idx) ? 'translateY(0)' : 'translateY(20px)'}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <span style={{
                  width: '28px',
                  height: '28px',
                  flexShrink: 0,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-soft-green)',
                  color: 'var(--color-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: '700'
                }}>
                  {idx + 1}
                </span>
                <span style={{ color: 'var(--color-text)', fontSize: '0.9rem', lineHeight: '1.6', fontWeight: '500' }}>
                  {outcome}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Business Value Statements */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'var(--space-md)'
        }}>
          {allBusinessValues.map((value, idx) => (
            <div
              key={idx}
              ref={getValueRef(idx)}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: 'var(--border-thin)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-lg)',
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.6s ease-out, transform 0.6s ease-out',
                cursor: 'default',
                opacity: visibleValues.has(idx) ? 1 : 0,
                transform: visibleValues.has(idx) ? 'translateY(0)' : 'translateY(20px)'
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = visibleValues.has(idx) ? 'translateY(0)' : 'translateY(20px)'; }}
            >
              <p style={{ color: 'var(--color-primary)', fontSize: '1.05rem', fontWeight: '600', lineHeight: '1.5', margin: 0 }}>
                "{value}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BusinessImpactSummary