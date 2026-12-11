import test from 'node:test';
import assert from 'node:assert/strict';
import { createSeasonParticles, getSeasonForDate, SEASONS } from './seasonalHero.js';

test('selects the season using Korea Standard Time', () => {
  assert.equal(getSeasonForDate(new Date('2026-03-01T00:00:00Z')), SEASONS.SPRING);
  assert.equal(getSeasonForDate(new Date('2026-06-01T00:00:00Z')), SEASONS.SUMMER);
  assert.equal(getSeasonForDate(new Date('2026-09-01T00:00:00Z')), SEASONS.AUTUMN);
  assert.equal(getSeasonForDate(new Date('2026-12-01T00:00:00Z')), SEASONS.WINTER);
});

test('creates stable particles within the expected visual ranges', () => {
  const first = createSeasonParticles(SEASONS.WINTER, 8);
  const second = createSeasonParticles(SEASONS.WINTER, 8);

  assert.deepEqual(first, second);
  assert.equal(first.length, 8);
  first.forEach((particle) => {
    assert.ok(particle.left >= 2 && particle.left <= 98);
    assert.ok(particle.top >= 7 && particle.top <= 89);
    assert.ok(particle.duration >= 9 && particle.duration <= 21);
    assert.ok(particle.opacity >= 0.26 && particle.opacity <= 0.84);
  });
});
