// Story flags: the game's memory. Every deed the player does is written here,
// and Maren's dialogue reads it back — she remembers what you did, and says so.

/** A fresh flag set for a new game. */
export function freshStoryFlags() {
  return {
    letterGiven: false, // Wren handed Maren the thirty-year-old letter
    keyGiven: false, // Maren gave Wren the brass stairwell key
    stairwellUnlocked: false, // the brass key opened the stairwell door
    oilTaken: false, // Wren picked up the oil can from the stairwell shelf
    lampOiled: false, // oil poured into the lamp's tank
    lampLit: false, // the lamp burns; the ending is reachable
    metMaren: false, // Wren has spoken to Maren at least once
    photoSeen: false, // Wren looked at the photograph of Maren's brother
    boatSeen: false, // Wren examined the rowboat on the dock
    endingShown: false, // the ending card has played
  };
}

/** The short memory log Maren can quote back at the player. */
export function memoryLog(flags) {
  const remembered = [];
  if (flags.letterGiven) remembered.push('you brought the letter');
  if (flags.keyGiven) remembered.push('I gave you my brass key');
  if (flags.stairwellUnlocked) remembered.push('you opened the stairwell');
  if (flags.oilTaken) remembered.push('you carried my oil up the steps');
  if (flags.lampOiled) remembered.push('you oiled the lamp');
  if (flags.lampLit) remembered.push('you lit the light');
  return remembered;
}

/** One line Maren says when the player returns, built from what she remembers. */
export function marenRemembersLine(flags) {
  const remembered = memoryLog(flags);
  if (remembered.length === 0) return 'You are the carrier, then. The tide waits for no one.';
  if (flags.lampLit) return 'You lit the light, Wren. After thirty dark years — you lit it.';
  return `I remember, Wren — ${remembered.join(', ')}. I keep my promises.`;
}
