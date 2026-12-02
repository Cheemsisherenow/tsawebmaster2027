import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { achievements } from '../data/achievements'
import { avatars } from '../data/avatars'
import { courses, layers } from '../data/layers'
import { getNextRank, getRank } from '../data/ranks'

const STORAGE_KEY = 'delve.player'

// XP needed to go from level N to N+1 is 100 * N.
function cumulativeXpForLevel(level) {
  return (100 * (level - 1) * level) / 2
}

function getLevelInfo(totalXp) {
  let level = 1
  while (totalXp >= cumulativeXpForLevel(level + 1)) level++
  const start = cumulativeXpForLevel(level)
  const next = cumulativeXpForLevel(level + 1)
  return { level, xpIntoLevel: totalXp - start, xpForNextLevel: next - start, totalXp }
}

function defaultProgress() {
  return { totalXp: 0, lessonsCompleted: 0, streak: 1, courseProgress: {}, flags: {} }
}

function defaultPlayer() {
  return {
    displayName: 'New Delver',
    bio: 'Bio',
    avatarId: avatars[0].id,
    joinDate: new Date().toISOString(),
    ...defaultProgress(),
  }
}

function loadPlayer() {
  const base = defaultPlayer()
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY))
    if (!saved) return base
    return {
      ...base,
      ...saved,
      courseProgress: saved.courseProgress ?? {},
      flags: saved.flags ?? {},
      avatarId: avatars.some((a) => a.id === saved.avatarId) ? saved.avatarId : base.avatarId,
    }
  } catch {
    return base
  }
}

// A layer counts as reached once every course in it is cleared.
function getDeepestLayer(courseProgress) {
  let deepest = -1
  for (const layer of layers) {
    const cleared =
      layer.courses.length > 0 && layer.courses.every((c) => courseProgress[c.slug]?.completed)
    if (cleared) deepest = Math.max(deepest, layer.number)
  }
  return deepest
}

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const [player, setPlayer] = useState(loadPlayer)
  const [levelUpToast, setLevelUpToast] = useState(null)
  const [relicToast, setRelicToast] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(player))
    } catch {
      // Storage can be full or blocked (private mode); progress just won't persist.
    }
  }, [player])

  const levelInfo = useMemo(() => getLevelInfo(player.totalXp), [player.totalXp])
  const deepestLayer = useMemo(() => getDeepestLayer(player.courseProgress), [player.courseProgress])
  const unlockedIds = useMemo(
    () =>
      achievements
        .filter((a) => a.check(player, { level: levelInfo.level, courses }))
        .map((a) => a.id),
    [player, levelInfo.level]
  )

  const prevLevel = useRef(levelInfo.level)
  useEffect(() => {
    if (levelInfo.level > prevLevel.current) setLevelUpToast(levelInfo.level)
    prevLevel.current = levelInfo.level
  }, [levelInfo.level])

  const prevUnlocked = useRef(unlockedIds)
  useEffect(() => {
    const newly = unlockedIds.filter((id) => !prevUnlocked.current.includes(id))
    if (newly.length > 0) setRelicToast(achievements.find((a) => a.id === newly.at(-1)))
    prevUnlocked.current = unlockedIds
  }, [unlockedIds])

  const addXp = useCallback((amount) => {
    setPlayer((p) => ({ ...p, totalXp: p.totalXp + amount }))
  }, [])

  const completeSection = useCallback((slug, sectionId, xp) => {
    setPlayer((p) => {
      const course = courses.find((c) => c.slug === slug)
      const done = p.courseProgress[slug]?.completedSections ?? []
      if (!course || done.includes(sectionId)) return p
      const completedSections = [...done, sectionId]
      return {
        ...p,
        totalXp: p.totalXp + xp,
        lessonsCompleted: p.lessonsCompleted + 1,
        courseProgress: {
          ...p.courseProgress,
          [slug]: { completedSections, completed: completedSections.length >= course.sections.length },
        },
      }
    })
  }, [])

  const acceptLegendaryBounty = useCallback(() => {
    setPlayer((p) => (p.flags.legendaryBounty ? p : { ...p, flags: { ...p.flags, legendaryBounty: true } }))
  }, [])

  const updateProfile = useCallback((updates) => {
    setPlayer((p) => ({ ...p, ...updates }))
  }, [])

  // Keeps name, bio, avatar and join date; clears everything earned.
  const resetProgress = useCallback(() => {
    setPlayer((p) => ({ ...p, ...defaultProgress() }))
  }, [])

  const dismissLevelUpToast = useCallback(() => setLevelUpToast(null), [])
  const dismissRelicToast = useCallback(() => setRelicToast(null), [])

  const value = useMemo(
    () => ({
      player,
      levelInfo,
      rank: getRank(levelInfo.level),
      nextRank: getNextRank(levelInfo.level),
      deepestLayer,
      unlockedIds,
      addXp,
      completeSection,
      acceptLegendaryBounty,
      updateProfile,
      resetProgress,
      levelUpToast,
      dismissLevelUpToast,
      relicToast,
      dismissRelicToast,
    }),
    [
      player,
      levelInfo,
      deepestLayer,
      unlockedIds,
      addXp,
      completeSection,
      acceptLegendaryBounty,
      updateProfile,
      resetProgress,
      levelUpToast,
      dismissLevelUpToast,
      relicToast,
      dismissRelicToast,
    ]
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within a PlayerProvider')
  return ctx
}
