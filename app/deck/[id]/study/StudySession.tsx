'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Card } from '@/app/actions/cards'
import { updateCardBox } from '@/app/actions/cards'
import { getNextCard, moveCard } from '@/lib/leitner'

type Props = {
  deckId: string
  initialCards: Card[]
}

export default function StudySession({ deckId, initialCards }: Props) {
  // Local state tracks card boxes during study session
  const [cards, setCards] = useState<Card[]>(initialCards)
  const [showAnswer, setShowAnswer] = useState(false)
  const [studiedIds, setStudiedIds] = useState<Set<string>>(new Set())

  // Get cards not yet studied this session
  const remainingCards = cards.filter((c) => !studiedIds.has(c.id))
  const currentCard = getNextCard(remainingCards)

  // Handle empty deck
  if (initialCards.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-600 text-lg mb-4">No cards to study</p>
        <Link
          href={`/deck/${deckId}`}
          className="text-blue-600 hover:underline"
        >
          Add some cards first
        </Link>
      </div>
    )
  }

  // Handle study complete
  if (!currentCard) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-green-600 text-lg font-semibold mb-4">
          Study session complete!
        </p>
        <p className="text-gray-500 mb-4">
          You studied {studiedIds.size} {studiedIds.size === 1 ? 'card' : 'cards'}
        </p>
        <Link
          href={`/deck/${deckId}`}
          className="text-blue-600 hover:underline"
        >
          Back to deck
        </Link>
      </div>
    )
  }

  async function handleAnswer(correct: boolean) {
    if (!currentCard) return

    // Calculate new box using pure function
    const updatedCard = moveCard(currentCard, correct)

    // Update local state
    setCards((prev) =>
      prev.map((c) => (c.id === currentCard.id ? updatedCard : c))
    )
    setStudiedIds((prev) => new Set(prev).add(currentCard.id))
    setShowAnswer(false)

    // Persist to database
    await updateCardBox(currentCard.id, updatedCard.box)
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Progress indicator */}
      <div className="text-sm text-gray-500 mb-4">
        Card {studiedIds.size + 1} of {cards.length} • Box {currentCard.box}
      </div>

      {/* Card front */}
      <div className="mb-6">
        <div className="text-xs font-medium text-gray-500 uppercase mb-2">
          Front
        </div>
        <p className="text-xl text-gray-900">{currentCard.front}</p>
      </div>

      {/* Card back (shown after reveal) */}
      {showAnswer && (
        <div className="mb-6 border-t pt-4">
          <div className="text-xs font-medium text-gray-500 uppercase mb-2">
            Back
          </div>
          <p className="text-xl text-gray-900">{currentCard.back}</p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3">
        {!showAnswer ? (
          <button
            onClick={() => setShowAnswer(true)}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            Show Answer
          </button>
        ) : (
          <>
            <button
              onClick={() => handleAnswer(false)}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Wrong
            </button>
            <button
              onClick={() => handleAnswer(true)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Correct
            </button>
          </>
        )}
      </div>
    </div>
  )
}
