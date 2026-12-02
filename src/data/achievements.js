// Relics: achievements that unlock automatically.
// `check(player, { level, courses })` returns true once the relic is earned.

export const achievements = [
  {
    id: 'first-descent',
    name: 'First Descent',
    description: 'Clear your first section.',
    check: (player) => player.lessonsCompleted >= 1,
  },
  {
    id: 'bounty-hunter',
    name: 'Bounty Hunter',
    description: 'Accept the legendary request on the guild board.',
    check: (player) => Boolean(player.flags.legendaryBounty),
  },
  {
    id: 'layer-cleared',
    name: 'Layer Cleared',
    description: 'Clear every section of a course.',
    check: (player) => Object.values(player.courseProgress).some((c) => c.completed),
  },
  {
    id: 'level-5',
    name: 'Level 5',
    description: 'Reach level 5.',
    check: (player, { level }) => level >= 5,
  },
  {
    id: 'scroll-keeper',
    name: 'Scroll Keeper',
    description: 'Clear 5 sections.',
    check: (player) => player.lessonsCompleted >= 5,
  },
  {
    id: 'torchbearer',
    name: 'Torchbearer',
    description: 'Earn 500 total XP.',
    check: (player) => player.totalXp >= 500,
  },
  {
    id: 'deep-diver',
    name: 'Deep Diver',
    description: 'Clear every open layer.',
    check: (player, { courses }) =>
      courses.length > 0 && courses.every((c) => player.courseProgress[c.slug]?.completed),
  },
  {
    id: 'level-10',
    name: 'Level 10',
    description: 'Reach level 10.',
    check: (player, { level }) => level >= 10,
  },
]
