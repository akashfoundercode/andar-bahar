// Shared game data: card values, chip options, table canvas size, player seats, and table coordinates.
export const SUITS = [['♠', '#111'], ['♥', '#d11'], ['♦', '#d11'], ['♣', '#111']]
export const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']

export const CHIPS = [
  { v: 10, l: '10', c: '#16a34a' },
  { v: 50, l: '50', c: '#2347c8' },
  { v: 100, l: '100', c: '#7c2bd6' },
  { v: 500, l: '500', c: '#d11f2e' },
  { v: 1000, l: '1K', c: '#1b2a8a' },
  { v: 5000, l: '5K', c: '#d92a86' },
]

export const TABLE_W = 1320
export const TABLE_H = 735

// Seat metadata and entry points for flying bot chips on the table stage.
export const PLAYERS = [
  { id: 'p1', name: 'Player 1', bal: 3500, pos: { x: 20, y: 180 } },
  { id: 'p2', name: 'Player 2', bal: 2800, pos: { x: 20, y: 340 } },
  { id: 'p3', name: 'Player 3', bal: 2200, pos: { x: 20, y: 500 } },
  { id: 'p4', name: 'Player 4', bal: 4100, pos: { x: 1260, y: 180 } },
  { id: 'p5', name: 'Player 5', bal: 3700, pos: { x: 1260, y: 340 } },
  { id: 'p6', name: 'Player 6', bal: 2950, pos: { x: 1260, y: 500 } },
]

// Betting pad and deck positions inside the 1320 × 665 table stage.
export const ZONE = {
  andar: { x: 100, y: 298, w: 445, h: 185, cx: 322, cy: 391 },
  bahar: { x: 775, y: 298, w: 445, h: 185, cx: 997, cy: 391 },
}

export const DECK = {
  andar: { x: 274, y: 215 },
  bahar: { x: 979, y: 215 },
}
