export const INITIAL_ZONES = {
  A: { id: 'A', density: 35, status: 'low', trend: 'stable', lastDelta: 0 },
  B: { id: 'B', density: 42, status: 'low', trend: 'stable', lastDelta: 0 },
  C: { id: 'C', density: 55, status: 'medium', trend: 'stable', lastDelta: 0 },
  D: { id: 'D', density: 68, status: 'medium', trend: 'stable', lastDelta: 0 },
  E: { id: 'E', density: 72, status: 'high', trend: 'stable', lastDelta: 0 },
  F: { id: 'F', density: 48, status: 'low', trend: 'stable', lastDelta: 0 },
  G: { id: 'G', density: 25, status: 'low', trend: 'stable', lastDelta: 0 },
  H: { id: 'H', density: 15, status: 'low', trend: 'stable', lastDelta: 0 }
}

export const INITIAL_MATCH = {
  team1: 'France',
  team2: 'Argentina',
  score1: '0',
  score2: '0',
  minute: 0,
  phase: 'firstHalf',
  lastEvent: 'Play is underway at MetLife Stadium!',
  lastEventType: 'kick_off'
}

export const INITIAL_SUSTAINABILITY = {
  wasteCollectedKg: 120,
  renewableEnergyPercent: 80,
  carbonOffsetTonnes: 150,
  plasticBottlesRecycled: 2400,
  treesPlanted: 48
}

export const INITIAL_GATES = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  status: 'open',
  flowRate: 45 + Math.floor(Math.random() * 80),
  zoneLink: String.fromCharCode(65 + (i % 8))
}))
