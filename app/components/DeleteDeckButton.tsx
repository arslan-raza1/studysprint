'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { deleteDeck } from '@/app/actions/decks'

type Props = {
  deckId: string
}

export default function DeleteDeckButton({ deckId }: Props) {
  const [showConfirm, setShowConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  // Lock body scroll when modal is open
  useEffect(() => {
    if (showConfirm) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [showConfirm])

  // Close on Escape key
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape' && showConfirm && !isDeleting) {
        setShowConfirm(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [showConfirm, isDeleting])

  async function handleDelete() {
    setIsDeleting(true)
    setError(null)

    const result = await deleteDeck(deckId)

    if (result.success) {
      router.push('/')
    } else {
      setError(result.error || 'Failed to delete deck')
      setIsDeleting(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setShowConfirm(true)}
        className="text-[var(--color-coral)] hover:text-[var(--color-coral-dark)] text-sm font-medium transition-colors"
      >
        Delete
      </button>

      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !isDeleting && setShowConfirm(false)}
            aria-hidden="true"
          />

          {/* Modal */}
          <div className="relative bg-[var(--color-surface)] rounded-lg shadow-xl max-w-sm w-full p-6 animate-in fade-in zoom-in-95 duration-200">
            <h2
              id="delete-modal-title"
              className="text-lg font-semibold text-[var(--color-ink)] mb-2"
            >
              Delete this deck?
            </h2>
            <p className="text-[var(--color-slate)] mb-6">
              All cards in this deck will be permanently deleted. This cannot be
              undone.
            </p>

            {error && (
              <p className="text-[var(--color-coral)] text-sm mb-4" role="alert">
                {error}
              </p>
            )}

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirm(false)}
                disabled={isDeleting}
                className="px-4 py-2 text-[var(--color-ink)] font-medium rounded-md hover:bg-gray-100 focus:ring-2 focus:ring-[var(--color-ocean)] focus:ring-offset-2 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-[var(--color-coral)] text-white font-medium rounded-md hover:bg-[var(--color-coral-dark)] focus:ring-2 focus:ring-[var(--color-coral)] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isDeleting ? (
                  <span className="flex items-center gap-2">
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
                    Deleting...
                  </span>
                ) : (
                  'Delete deck'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
