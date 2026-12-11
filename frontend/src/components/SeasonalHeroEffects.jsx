import { useMemo } from 'react';
import { createSeasonParticles } from '../seasonalHero';

export function SeasonalHeroEffects({ season }) {
  const particles = useMemo(() => createSeasonParticles(season), [season]);

  return (
    <div className={`seasonal-hero-effects seasonal-${season}`} aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="seasonal-particle"
          style={{
            '--particle-left': `${particle.left}%`,
            '--particle-top': `${particle.top}%`,
            '--particle-delay': `${particle.delay}s`,
            '--particle-duration': `${particle.duration}s`,
            '--particle-size': `${particle.size}px`,
            '--particle-drift': `${particle.drift}px`,
            '--particle-opacity': particle.opacity,
          }}
        />
      ))}
    </div>
  );
}
