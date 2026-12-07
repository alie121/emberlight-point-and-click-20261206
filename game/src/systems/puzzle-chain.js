// The puzzle chain: one story-driven chain, each link opening the next.
// Letter → brass key → unlocked stairwell → oil can → oiled lamp → lit lamp.
// Nothing here is try-everything: every use is gated by the story beat before it.

export const ITEMS = {
  letter: { id: 'letter', name: 'Sealed Letter', blurb: 'Thirty years undelivered.' },
  matches: { id: 'matches', name: 'Box of Matches', blurb: 'Three matches left.' },
  brassKey: { id: 'brassKey', name: 'Brass Key', blurb: "Maren's stairwell key." },
  oilCan: { id: 'oilCan', name: 'Oil Can', blurb: 'Lamp oil, half full.' },
};

/** The chain, in order, as the objective line shows it. */
export const CHAIN_STEPS = [
  { id: 'deliver-letter', text: 'Deliver the letter to Maren' },
  { id: 'take-key', text: 'Take the brass key she offers' },
  { id: 'unlock-stairwell', text: 'Unlock the stairwell door' },
  { id: 'fetch-oil', text: 'Fetch the oil can from the shelf' },
  { id: 'oil-lamp', text: 'Oil the lamp' },
  { id: 'light-lamp', text: 'Light the lamp before the tide turns' },
];

/** Which chain step the player is on, from the flags. */
export function currentChainStep(flags) {
  if (!flags.letterGiven) return CHAIN_STEPS[0];
  if (!flags.keyGiven) return CHAIN_STEPS[1];
  if (!flags.stairwellUnlocked) return CHAIN_STEPS[2];
  if (!flags.oilTaken) return CHAIN_STEPS[3];
  if (!flags.lampOiled) return CHAIN_STEPS[4];
  if (!flags.lampLit) return CHAIN_STEPS[5];
  return { id: 'done', text: 'The lamp is lit — the letter is delivered' };
}

/**
 * Try to use `itemId` on hotspot `hotspotId` in `room`.
 * Returns { ok, line, effect } — `effect` names the flag change for the caller.
 * A wrong pairing is never a dead end: it answers in story, never with an error.
 */
export function tryUseItem(itemId, hotspotId, room, flags) {
  if (itemId === 'letter' && hotspotId === 'maren' && room === 'cottage' && !flags.letterGiven) {
    return { ok: true, effect: 'letterGiven', line: 'Maren takes the letter with both hands. Her eyes fill.' };
  }
  if (itemId === 'brassKey' && hotspotId === 'stairwell-door' && room === 'cottage' && !flags.stairwellUnlocked) {
    return { ok: true, effect: 'stairwellUnlocked', line: 'The brass key turns. The stairwell door swings open.' };
  }
  if (itemId === 'oilCan' && hotspotId === 'lamp' && room === 'lamp-room' && !flags.lampOiled) {
    return { ok: true, effect: 'lampOiled', line: 'Oil glugs into the tank. The wick drinks it up.' };
  }
  if (itemId === 'matches' && hotspotId === 'lamp' && room === 'lamp-room' && flags.lampOiled && !flags.lampLit) {
    return { ok: true, effect: 'lampLit', line: 'The match catches. The lamp wakes — gold spills across the sea.' };
  }
  if (itemId === 'matches' && hotspotId === 'lamp' && room === 'lamp-room' && !flags.lampOiled) {
    return { ok: false, effect: null, line: 'The wick is dry as bone. It needs oil first — Maren said so.' };
  }
  if (itemId === 'letter' && hotspotId !== 'maren') {
    return { ok: false, effect: null, line: 'The letter is for Maren, and Maren alone. It has waited thirty years.' };
  }
  return { ok: false, effect: null, line: 'That does nothing here. The island keeps its own logic.' };
}

/** What the player receives when a chain effect lands. */
export function effectReward(effect) {
  if (effect === 'letterGiven') return { giveItem: 'brassKey', flag: 'keyGiven' };
  return { giveItem: null, flag: null };
}
