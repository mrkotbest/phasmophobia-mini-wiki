/* Facts about hunts, the same in every language */

/* Metres per second at 100% ghost speed. Base: walking, chase: up to the limit reached while the player is seen */
export const ordinarySpeed = { base: [[1.7, 1.7]], chase: [[1.7, 2.8]] };

/* Ghost speed in percent; a custom game lets it be chosen */
export const difficulties = [
  { id: 'amateur', pace: 100 },
  { id: 'intermediate', pace: 100 },
  { id: 'professional', pace: 100 },
  { id: 'nightmare', pace: 100 },
  { id: 'insanity', pace: 100 },
  { id: 'apocalypse', pace: 150 },
  { id: 'custom' }
];

/* What a custom game offers */
export const paces = [50, 75, 100, 125, 150];

/* This weather makes every ghost faster, in percent of its speed */
export const bloodMoonPace = 115;

/* Stages: the seconds at which more ghosts become able to act.
   Incense lit on a hunt also delays the next one, so its timer starts the first one too */
export const timers = [
  { id: 'smudged', stages: [0, 60, 90, 180], end: 200 },
  { id: 'blinded', stages: [0, 4, 5, 6, 7], end: 12, startsFirst: true },
  { id: 'cooldown', stages: [0, 20, 25], end: 45 }
];
