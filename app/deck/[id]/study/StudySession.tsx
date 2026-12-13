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
  const [cards, setCards] = useState<Card[]>(initialCards)
  const [showAnswer, setShowAnswer] = useState(false)
  const [studiedIds, setStudiedIds] = useState<Set<string>>(new Set())
  const [isUpdating, setIsUpdating] = useState(false)

  const remainingCards = cards.filter((c) => !studiedIds.has(c.id))
  const currentCard = getNextCard(remainingCards)

  // Empty deck state
  if (initialCards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="bg-[var(--color-surface)] rounded-lg shadow-sm border border-gray-100 p-8 max-w-sm w-full">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-[var(--color-slate)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
          </div>
          <p className="text-[var(--color-ink)] font-medium mb-2">
            No cards to study
          </p>
          <p className="text-[var(--color-slate)] text-sm mb-4">
            Add some cards to this deck first.
          </p>
          <Link
            href={`/deck/${deckId}`}
            className="inline-flex items-center text-[var(--color-ocean)] hover:text-[var(--color-ocean-dark)] font-medium text-sm transition-colors"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to deck
          </Link>
        </div>
      </div>
    )
  }

  // Session complete state
  if (!currentCard) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="bg-[var(--color-surface)] rounded-lg shadow-sm border border-gray-100 p-8 max-w-sm w-full">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-[var(--color-sage)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="text-[var(--color-ink)] font-medium mb-2">
            Session complete!
          </p>
          <p className="text-[var(--color-slate)] text-sm mb-4">
            You studied {studiedIds.size}{' '}
            {studiedIds.size === 1 ? 'card' : 'cards'}.
          </p>
          <Link
            href={`/deck/${deckId}`}
            className="inline-flex items-center text-[var(--color-ocean)] hover:text-[var(--color-ocean-dark)] font-medium text-sm transition-colors"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to deck
          </Link>
        </div>
      </div>
    )
  }

  async function handleAnswer(correct: boolean) {
    if (!currentCard || isUpdating) return
    setIsUpdating(true)

    const updatedCard = moveCard(currentCard, correct)

    // Optimistic update: show next card immediately
    setCards((prev) =>
      prev.map((c) => (c.id === currentCard.id ? updatedCard : c))
    )
    setStudiedIds((prev) => new Set(prev).add(currentCard.id))
    setShowAnswer(false)

    try {
      await updateCardBox(currentCard.id, updatedCard.box)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="flex flex-col items-center px-4 py-6 sm:py-8">
      {/* Progress bar */}
      <div className="w-full max-w-md mb-6">
        <div className="flex justify-between text-sm text-[var(--color-slate)] mb-2">
          <span>
            Card {studiedIds.size + 1} of {cards.length}
          </span>
          <span>Box {currentCard.box}</span>
        </div>
        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--color-ocean)] transition-all duration-300"
            style={{
              width: `${((studiedIds.size + 1) / cards.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Flashcard - the hero */}
      <div className="w-full max-w-md bg-[var(--color-surface)] rounded-xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-6">
        {/* Front */}
        <div className="mb-6">
          <span className="text-xs font-medium text-[var(--color-slate)] mb-2 block">
            Question
          </span>
          <p className="text-xl sm:text-2xl text-[var(--color-ink)] leading-relaxed">
            {currentCard.front}
          </p>
        </div>

        {/* Back (revealed) */}
        {showAnswer && (
          <div className="pt-6 border-t border-gray-200">
            <span className="text-xs font-medium text-[var(--color-slate)] mb-2 block">
              Answer
            </span>
            <p className="text-xl sm:text-2xl text-[var(--color-ink)] leading-relaxed">
              {currentCard.back}
            </p>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="w-full max-w-md">
        {!showAnswer ? (
          <button
            onClick={() => setShowAnswer(true)}
            className="w-full py-4 bg-[var(--color-ocean)] text-white text-lg font-medium rounded-lg hover:bg-[var(--color-ocean-dark)] focus:ring-2 focus:ring-[var(--color-ocean)] focus:ring-offset-2 transition-colors"
          >
            Show answer
          </button>
        ) : (
          <div className="flex gap-3">
            {/* Wrong button - smaller, clearly different */}
            <button
              onClick={() => handleAnswer(false)}
              disabled={isUpdating}
              className="flex-1 py-3 bg-[var(--color-coral)] text-white font-medium rounded-lg hover:bg-[var(--color-coral-dark)] focus:ring-2 focus:ring-[var(--color-coral)] focus:ring-offset-2 disabled:opacity-50 transition-colors"
            >
              {isUpdating ? '...' : 'Wrong'}
            </button>
            {/* Correct button - larger, more prominent */}
            <button
              onClick={() => handleAnswer(true)}
              disabled={isUpdating}
              className="flex-[1.5] py-4 bg-[var(--color-sage)] text-white text-lg font-semibold rounded-lg hover:bg-[var(--color-sage-dark)] focus:ring-2 focus:ring-[var(--color-sage)] focus:ring-offset-2 disabled:opacity-50 transition-colors"
            >
              {isUpdating ? '...' : 'Correct'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
