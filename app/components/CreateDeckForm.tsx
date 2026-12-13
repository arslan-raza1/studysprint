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
    <form action={formAction} className="flex flex-col gap-4">
      <div>
        <label htmlFor="deck-name" className="block text-sm font-medium text-gray-700 mb-1">
          Deck Name
        </label>
        <input
          type="text"
          id="deck-name"
          name="name"
          maxLength={80}
          placeholder="Enter deck name (1-80 characters)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isPending}
        />
      </div>

      {state.error && (
        <p className="text-red-600 text-sm" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isPending ? 'Creating...' : 'Create Deck'}
      </button>
    </form>
  )
}
