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
      // Clear form on success
      setFront('')
      setBack('')
    } else {
      setErrors(result.errors)
    }

    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Add New Card</h2>

      {errors?.general && (
        <p className="text-red-600 text-sm mb-4">{errors.general}</p>
      )}

      <div className="mb-4">
        <label
          htmlFor="front"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Front (Question)
        </label>
        <textarea
          id="front"
          name="front"
          value={front}
          onChange={(e) => setFront(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={2}
          maxLength={200}
          placeholder="Enter the question..."
        />
        <div className="flex justify-between text-sm mt-1">
          {errors?.front ? (
            <span className="text-red-600">{errors.front}</span>
          ) : (
            <span />
          )}
          <span className="text-gray-400">{front.length}/200</span>
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="back"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Back (Answer)
        </label>
        <textarea
          id="back"
          name="back"
          value={back}
          onChange={(e) => setBack(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={2}
          maxLength={200}
          placeholder="Enter the answer..."
        />
        <div className="flex justify-between text-sm mt-1">
          {errors?.back ? (
            <span className="text-red-600">{errors.back}</span>
          ) : (
            <span />
          )}
          <span className="text-gray-400">{back.length}/200</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? 'Adding...' : 'Add Card'}
      </button>
    </form>
  )
}
