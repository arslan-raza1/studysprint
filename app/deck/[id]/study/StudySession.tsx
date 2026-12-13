'use client'

import { useState } from 'react'
import type { Card } from '@/app/actions/cards'
import { updateCardBox } from '@/app/actions/cards'
import { getNextCard, moveCard } from '@/lib/leitner'
import StudyState from '@/app/components/StudyState'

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
    return <StudyState deckId={deckId} variant="empty" />
  }

  // Session complete state
  if (!currentCard) {
    return (
      <StudyState deckId={deckId} variant="complete" studiedCount={studiedIds.size} />
    )
  }

  async function handleAnswer(correct: boolean) {
    if (!currentCard || isUpdating) return
    setIsUpdating(true)

    const originalCard = currentCard
    const updatedCard = moveCard(currentCard, correct)

    // Optimistic update: show next card immediately
    setCards((prev) =>
      prev.map((c) => (c.id === currentCard.id ? updatedCard : c))
    )
    setStudiedIds((prev) => new Set(prev).add(currentCard.id))
    setShowAnswer(false)

    try {
      const result = await updateCardBox(currentCard.id, updatedCard.box)
      if (!result.success) {
        // Revert optimistic update on failure
        setCards((prev) =>
          prev.map((c) => (c.id === originalCard.id ? originalCard : c))
        )
        setStudiedIds((prev) => {
          const next = new Set(prev)
          next.delete(originalCard.id)
          return next
        })
        // Could show error toast here, but for now just revert silently
        console.error('Failed to save progress:', result.error)
      }
    } catch {
      // Network error - revert optimistic update
      setCards((prev) =>
        prev.map((c) => (c.id === originalCard.id ? originalCard : c))
      )
      setStudiedIds((prev) => {
        const next = new Set(prev)
        next.delete(originalCard.id)
        return next
      })
      console.error('Network error saving progress')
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
