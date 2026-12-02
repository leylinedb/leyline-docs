/**
 * Where an arrow, Home or End key moves to in a row of choices.
 *
 * The WAI-ARIA radio group and the graph's node walk are both one line of
 * items, however they happen to be laid out on screen, so every arrow is
 * either "next" or "previous" and both ends wrap. From nothing chosen
 * (`index` below zero), next lands on the first item and previous on the
 * last, which is where a person pressing that key expects to start.
 *
 * Returns the new index, or null for a key that is not a move, so a caller
 * can leave every other key to the browser.
 */
export function rovingStep(key: string, index: number, count: number): number | null {
  if (count <= 0) return null;
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return index < 0 ? 0 : (index + 1) % count;
    case "ArrowLeft":
    case "ArrowUp":
      return index < 0 ? count - 1 : (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

/**
 * Which item in a roving group takes Tab: the chosen one if it is shown, else
 * the first shown. A group is one tab stop, and the stop has to exist even
 * when the choice has been filtered out of view or not made yet.
 */
export function tabStop<Id>(shown: Id[], pick: Id | null): Id | null {
  return pick !== null && shown.includes(pick) ? pick : shown[0] ?? null;
}
