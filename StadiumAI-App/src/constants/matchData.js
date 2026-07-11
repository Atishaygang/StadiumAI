/**
 * FIFA World Cup 2026 simulated team options.
 * @type {Array<string>}
 */
export const FIFA_TEAMS = [
  'Morocco',
  'Portugal',
  'Brazil',
  'Argentina',
  'France',
  'England',
  'Germany',
  'Spain',
  'USA',
  'Mexico',
  'Canada'
]

/**
 * Match simulation phases.
 * @type {Array<string>}
 */
export const MATCH_PHASES = ['firstHalf', 'secondHalf', 'extraTime', 'penalties', 'fullTime']

/**
 * Match tick simulated event outcomes.
 * @type {Object}
 */
export const MATCH_EVENTS = {
  GOAL: 'goal',
  YELLOW_CARD: 'yellow_card',
  RED_CARD: 'red_card',
  FOUL: 'foul',
  CORNER: 'corner',
  OFFSIDE: 'offside',
  SHOT_SAVED: 'shot_saved',
  FREE_KICK: 'free_kick',
  VAR_CHECK: 'var_check',
  DOT: 'dot'
}
