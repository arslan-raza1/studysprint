import type { Card } from '@/app/actions/cards'

const MAX_BOX = 5
const MIN_BOX = 1

/**
 * Returns the card with the lowest box number (highest priority for study).
 * If multiple cards share the lowest box, returns the first one.
 * Returns null if the array is empty.
 */
export function getNextCard(cards: Card[]): Card | null {
  if (cards.length === 0) {
    return null
  }

  return cards.reduce((lowest, current) =>
    current.box < lowest.box ? current : lowest
  )
}

/**
 * Returns a new card with updated box based on answer correctness.
 * Correct: move up one box (max 5)
 * Wrong: move to box 1
 */
export function moveCard(card: Card, correct: boolean): Card {
  const newBox = correct
    ? Math.min(card.box + 1, MAX_BOX)
    : MIN_BOX

  return { ...card, box: newBox }
}
