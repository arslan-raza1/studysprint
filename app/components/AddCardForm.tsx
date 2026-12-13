'use client'

import { useState } from 'react'
import { createCard, CardActionResult } from '@/app/actions/cards'

type Props = {
  deckId: string
}

export default function AddCardForm({ deckId }: Props) {
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [errors, setErrors] = useState<CardActionResult['errors']>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})

    const formData = new FormData()
    formData.set('front', front)
    formData.set('back', back)

    const result = await createCard(deckId, formData)

    if (result.success) {
      setFront('')
      setBack('')
    } else {
      setErrors(result.errors)
    }

    setIsSubmitting(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--color-surface)] rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6"
    >
      <h2 className="text-lg font-semibold text-[var(--color-ink)] mb-4">
        Add a card
      </h2>

      {errors?.general && (
        <p className="text-[var(--color-coral)] text-sm mb-4" role="alert">
          {errors.general}
        </p>
      )}

      <div className="mb-4">
        <label
          htmlFor="front"
          className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
        >
          Front (question)
        </label>
        <textarea
          id="front"
          name="front"
          value={front}
          onChange={(e) => setFront(e.target.value)}
          className="w-full px-3 py-2.5 text-base border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-[var(--color-ocean)] focus:border-transparent resize-none transition-shadow"
          rows={2}
          maxLength={200}
          placeholder="What do you want to remember?"
          aria-describedby={errors?.front ? 'front-error' : 'front-count'}
        />
        <div className="flex justify-between text-sm mt-1.5">
          {errors?.front ? (
            <span id="front-error" className="text-[var(--color-coral)]">
              {errors.front}
            </span>
          ) : (
            <span />
          )}
          <span
            id="front-count"
            className={`text-[var(--color-slate-light)] ${
              front.length > 180 ? 'text-[var(--color-coral)]' : ''
            }`}
          >
            {front.length}/200
          </span>
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="back"
          className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
        >
          Back (answer)
        </label>
        <textarea
          id="back"
          name="back"
          value={back}
          onChange={(e) => setBack(e.target.value)}
          className="w-full px-3 py-2.5 text-base border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-[var(--color-ocean)] focus:border-transparent resize-none transition-shadow"
          rows={2}
          maxLength={200}
          placeholder="The answer you need to recall"
          aria-describedby={errors?.back ? 'back-error' : 'back-count'}
        />
        <div className="flex justify-between text-sm mt-1.5">
          {errors?.back ? (
            <span id="back-error" className="text-[var(--color-coral)]">
              {errors.back}
            </span>
          ) : (
            <span />
          )}
          <span
            id="back-count"
            className={`text-[var(--color-slate-light)] ${
              back.length > 180 ? 'text-[var(--color-coral)]' : ''
            }`}
          >
            {back.length}/200
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-4 py-2.5 bg-[var(--color-ocean)] text-white font-medium rounded-md hover:bg-[var(--color-ocean-dark)] focus:ring-2 focus:ring-[var(--color-ocean)] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Adding...
          </span>
        ) : (
          'Add card'
        )}
      </button>
    </form>
  )
}
