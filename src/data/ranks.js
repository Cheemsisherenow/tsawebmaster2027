// Original explorer ranks, unlocked by level. Names are placeholders.

export const ranks = [
  { id: 'ash', name: 'Ash', title: 'Ash Delver', minLevel: 1, badgeLabel: 'BADGE: ash rank' },
  { id: 'ember', name: 'Ember', title: 'Ember Delver', minLevel: 3, badgeLabel: 'BADGE: ember rank' },
  { id: 'moss', name: 'Moss', title: 'Moss Delver', minLevel: 5, badgeLabel: 'BADGE: moss rank' },
  { id: 'stone', name: 'Stone', title: 'Stone Delver', minLevel: 8, badgeLabel: 'BADGE: stone rank' },
  { id: 'relic', name: 'Relic', title: 'Relic Delver', minLevel: 12, badgeLabel: 'BADGE: relic rank' },
]

export function getRank(level) {
  return [...ranks].reverse().find((rank) => level >= rank.minLevel) ?? ranks[0]
}

export function getNextRank(level) {
  return ranks.find((rank) => rank.minLevel > level) ?? null
}
