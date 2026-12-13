import { describe, it, expect } from 'vitest'
import { getNextCard, moveCard } from './leitner'
import type { Card } from '@/app/actions/cards'

// Helper to create test cards
function makeCard(overrides: Partial<Card> = {}): Card {
  return {
    id: 'card-1',
    deck_id: 'deck-1',
    front: 'Question',
    back: 'Answer',
    box: 1,
    created_at: '2024-01-01T00:00:00Z',
    ...overrides
  }
}

describe('getNextCard', () => {
  it('returns null for empty array', () => {
    expect(getNextCard([])).toBeNull()
  })

  it('returns the only card when there is one', () => {
    const card = makeCard()
    expect(getNextCard([card])).toEqual(card)
  })

  it('returns card with lowest box number', () => {
    const box3 = makeCard({ id: 'a', box: 3 })
    const box1 = makeCard({ id: 'b', box: 1 })
    const box2 = makeCard({ id: 'c', box: 2 })

    // Order shouldn't matter - should return box 1 card
    expect(getNextCard([box3, box1, box2])).toEqual(box1)
  })

  it('returns first card when multiple have same lowest box', () => {
    const first = makeCard({ id: 'first', box: 2 })
    const second = makeCard({ id: 'second', box: 2 })

    expect(getNextCard([first, second])).toEqual(first)
  })
})

describe('moveCard', () => {
  it('moves card from box 2 to box 3 when correct', () => {
    const card = makeCard({ box: 2 })
    const result = moveCard(card, true)
    expect(result.box).toBe(3)
  })

  it('keeps card at box 5 when correct (max box)', () => {
    const card = makeCard({ box: 5 })
    const result = moveCard(card, true)
    expect(result.box).toBe(5)
  })

  it('moves card from box 4 to box 1 when wrong', () => {
    const card = makeCard({ box: 4 })
    const result = moveCard(card, false)
    expect(result.box).toBe(1)
  })

  it('keeps card at box 1 when wrong', () => {
    const card = makeCard({ box: 1 })
    const result = moveCard(card, false)
    expect(result.box).toBe(1)
  })

  it('returns a new card object (immutable)', () => {
    const card = makeCard({ box: 2 })
    const result = moveCard(card, true)
    expect(result).not.toBe(card)
    expect(card.box).toBe(2) // Original unchanged
  })

  it('preserves all other card properties', () => {
    const card = makeCard({
      id: 'test-id',
      deck_id: 'test-deck',
      front: 'Test front',
      back: 'Test back',
      box: 2
    })
    const result = moveCard(card, true)
    expect(result.id).toBe('test-id')
    expect(result.deck_id).toBe('test-deck')
    expect(result.front).toBe('Test front')
    expect(result.back).toBe('Test back')
  })
})
