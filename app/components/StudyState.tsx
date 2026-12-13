import Link from 'next/link'

type StudyStateProps = {
  deckId: string
  variant: 'empty' | 'complete'
  studiedCount?: number
}

/**
 * Displays study session state messages (empty deck or session complete).
 */
export default function StudyState({
  deckId,
  variant,
  studiedCount = 0,
}: StudyStateProps) {
  const isComplete = variant === 'complete'

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="bg-[var(--color-surface)] rounded-lg shadow-sm border border-gray-100 p-8 max-w-sm w-full">
        {/* Icon */}
        <div
          className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${
            isComplete ? 'bg-green-100' : 'bg-gray-100'
          }`}
        >
          {isComplete ? (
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
          ) : (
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
          )}
        </div>

        {/* Message */}
        <p className="text-[var(--color-ink)] font-medium mb-2">
          {isComplete ? 'Session complete!' : 'No cards to study'}
        </p>
        <p className="text-[var(--color-slate)] text-sm mb-4">
          {isComplete
            ? `You studied ${studiedCount} ${studiedCount === 1 ? 'card' : 'cards'}.`
            : 'Add some cards to this deck first.'}
        </p>

        {/* Back link */}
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
