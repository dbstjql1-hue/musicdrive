export const SEASONS = Object.freeze({
  SPRING: 'spring',
  SUMMER: 'summer',
  AUTUMN: 'autumn',
  WINTER: 'winter',
});

const SEASON_SEEDS = {
  [SEASONS.SPRING]: 17,
  [SEASONS.SUMMER]: 31,
  [SEASONS.AUTUMN]: 47,
  [SEASONS.WINTER]: 61,
};

function seededRandom(seed) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function getSeasonForDate(date = new Date()) {
  const month = Number(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    month: 'numeric',
  }).format(date));

  if (month >= 3 && month <= 5) return SEASONS.SPRING;
  if (month >= 6 && month <= 8) return SEASONS.SUMMER;
  if (month >= 9 && month <= 11) return SEASONS.AUTUMN;
  return SEASONS.WINTER;
}

export function createSeasonParticles(season, count = 26) {
  const seasonSeed = SEASON_SEEDS[season] ?? SEASON_SEEDS[SEASONS.WINTER];

  return Array.from({ length: count }, (_, index) => {
    const seed = seasonSeed + (index * 7);
    const left = 2 + (seededRandom(seed) * 96);
    const top = 7 + (seededRandom(seed + 1) * 82);
    const rightSideBoost = left > 54 ? 0.26 : 0;

    return {
      id: `${season}-${index}`,
      left,
      top,
      delay: seededRandom(seed + 2) * -16,
      duration: 9 + (seededRandom(seed + 3) * 12),
      size: 4 + (seededRandom(seed + 4) * 8),
      drift: -36 + (seededRandom(seed + 5) * 72),
      opacity: Math.min(0.84, 0.26 + rightSideBoost + (seededRandom(seed + 6) * 0.28)),
    };
  });
}
