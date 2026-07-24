/**
 * Bind short Russian prepositions/conjunctions to the next word (no orphan line breaks).
 */
const HANGING =
  "в|во|к|ко|с|со|у|о|об|обо|а|и|на|по|не|ни|от|до|из|за|для|при|без|над|под|про|через|между|или|либо|но|да|же|бы|ли|то|что|как|это|из-за|из-под";

const HANGING_RE = new RegExp(`(^|[\\s\\u00A0«„({\\[])(${HANGING})\\s+`, "gi");

export function fixHangingPrepositions(text: string): string {
  let prev = "";
  let next = text;
  // Run twice for sequences like «и в Москве»
  while (prev !== next) {
    prev = next;
    next = next.replace(HANGING_RE, (_m, before: string, word: string) => `${before}${word}\u00A0`);
  }
  return next;
}

/** Shorthand for copy strings */
export const t = fixHangingPrepositions;
