'use client'

import { useActionState } from 'react'
import { createDeck, ActionResult } from '../actions/decks'

const initialState: ActionResult = { success: false }

export function CreateDeckForm() {
  const [state, formAction, isPending] = useActionState(
    async (_prevState: ActionResult, formData: FormData) => {
      return await createDeck(formData)
    },
    initialState
  )

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <div>
        <label
          htmlFor="deck-name"
          className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
        >
          Deck name
        </label>
        <input
          type="text"
          id="deck-name"
          name="name"
          maxLength={80}
          placeholder="e.g., Spanish vocabulary"
          className="w-full px-3 py-2.5 text-base border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-[var(--color-ocean)] focus:border-transparent transition-shadow"
          disabled={isPending}
          aria-describedby={state.error ? 'deck-error' : undefined}
        />
      </div>

      {state.error && (
        <p id="deck-error" className="text-[var(--color-coral)] text-sm" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="px-4 py-2.5 bg-[var(--color-ocean)] text-white font-medium rounded-md hover:bg-[var(--color-ocean-dark)] focus:ring-2 focus:ring-[var(--color-ocean)] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isPending ? (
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
            Creating...
          </span>
        ) : (
          'Create deck'
        )}
      </button>
    </form>
  )
}
