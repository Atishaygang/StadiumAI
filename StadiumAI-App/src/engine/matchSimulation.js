/**
 * Simulates a single match tick outcome.
 * @returns {string} The outcome event type
 */
export const getRandomOutcome = () => {
  const r = Math.random() * 100
  if (r < 25) return 'dot'
  if (r < 40) return 'foul'
  if (r < 50) return 'corner'
  if (r < 58) return 'offside'
  if (r < 70) return 'shot_saved'
  if (r < 75) return 'goal'
  if (r < 83) return 'yellow_card'
  if (r < 84) return 'red_card'
  if (r < 94) return 'free_kick'
  return 'var_check'
}

/**
 * Gets the string event description in English, Spanish or Hindi.
 * @param {string} type - Outcome event type
 * @param {string} lang - Language code ('en', 'hi', 'es')
 * @param {string} team - Team name concerned
 * @param {number} minute - Match minute
 * @returns {string} Description sentence
 */
export const getEventDescription = (type, lang, team, minute) => {
  const templates = {
    en: {
      dot: `Play resumes in midfield at ${minute}'.`,
      foul: `Foul committed by ${team} in the ${minute}' minute.`,
      corner: `Corner kick awarded to ${team} at ${minute}'.`,
      offside: `Offside flag raised against ${team} at ${minute}'.`,
      shot_saved: `Spectacular save denies ${team} in the ${minute}' minute!`,
      goal: `⚽ GOAL! ${team} scores in the ${minute}' minute!`,
      yellow_card: `🟨 Yellow card shown to ${team} player at ${minute}'.`,
      red_card: `🟥 RED CARD! ${team} down to 10 players at ${minute}'!`,
      free_kick: `Dangerous free kick awarded to ${team} at ${minute}'.`,
      var_check: `VAR check underway for a penalty call at ${minute}'.`
    },
    hi: {
      dot: `मिडफील्ड में खेल ${minute}' पर फिर से शुरू हुआ।`,
      foul: `${minute}' मिनट में ${team} द्वारा फाउल किया गया।`,
      corner: `${minute}' पर ${team} को कॉर्नर किक मिली।`,
      offside: `${minute}' पर ${team} के खिलाफ ऑफसाइड का संकेत।`,
      shot_saved: `${minute}' मिनट में शानदार बचाव ने ${team} को रोका!`,
      goal: `⚽ गोल! ${minute}' मिनट में ${team} ने स्कोर किया!`,
      yellow_card: `${minute}' पर ${team} के खिलाड़ी को पीला कार्ड दिखाया गया।`,
      red_card: `🟥 लाल कार्ड! ${minute}' पर ${team} के 10 खिलाड़ी बचे!`,
      free_kick: `${minute}' पर ${team} को खतरनाक फ्री किक मिली।`,
      var_check: `${minute}' पर पेनल्टी के लिए वीएआर जांच जारी।`
    },
    es: {
      dot: `El juego se reanuda en el medio campo en el minuto ${minute}'.`,
      foul: `Falta cometida por ${team} en el minuto ${minute}'.`,
      corner: `Tiro de esquina concedido a ${team} en el minuto ${minute}'.`,
      offside: `Fuera de juego señalado contra ${team} en el minuto ${minute}'.`,
      shot_saved: `¡Espectacular parada frena a ${team} en el minuto ${minute}'!`,
      goal: `⚽ ¡GOL! ¡${team} marca en el minuto ${minute}'!`,
      yellow_card: `🟨 Tarjeta amarilla para un jugador de ${team} en el minuto ${minute}'.`,
      red_card: `🟥 ¡TARJETA ROJA! ¡${team} se queda con 10 jugadores en el minuto ${minute}'!`,
      free_kick: `Tiro libre peligroso concedido a ${team} en el minuto ${minute}'.`,
      var_check: `Revisión del VAR en curso para un posible penalti en el minuto ${minute}'.`
    }
  }

  const langTemplates = templates[lang] || templates.en
  return langTemplates[type] || `Event at ${minute}'`
}

/**
 * Calculates next match state.
 * @param {Object} currentMatch - Current match state object
 * @returns {Object} Updated match state
 */
export const tickMatch = (currentMatch) => {
  if (currentMatch.phase === 'fullTime') return currentMatch

  let nextMinute = currentMatch.minute + 1
  let nextPhase = currentMatch.phase

  if (nextMinute === 45 && currentMatch.phase === 'firstHalf') {
    nextPhase = 'secondHalf'
    nextMinute = 46
  } else if (nextMinute > 90) {
    if (parseInt(currentMatch.score1, 10) === parseInt(currentMatch.score2, 10)) {
      nextPhase = 'extraTime'
    } else {
      nextPhase = 'fullTime'
    }
  } else if (nextMinute > 120 && currentMatch.phase === 'extraTime') {
    nextPhase = 'penalties'
  }

  const outcome = getRandomOutcome()
  const team = Math.random() > 0.5 ? currentMatch.team1 : currentMatch.team2

  let nextScore1 = parseInt(currentMatch.score1, 10)
  let nextScore2 = parseInt(currentMatch.score2, 10)

  if (outcome === 'goal') {
    if (team === currentMatch.team1) {
      nextScore1 += 1
    } else {
      nextScore2 += 1
    }
  }

  return {
    ...currentMatch,
    score1: String(nextScore1),
    score2: String(nextScore2),
    minute: nextMinute,
    phase: nextPhase,
    lastEvent: outcome,
    lastEventType: outcome
  }
}
