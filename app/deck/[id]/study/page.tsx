import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDeck } from '@/app/actions/decks'
import { getCards } from '@/app/actions/cards'
import StudySession from './StudySession'

type Props = {
  params: Promise<{ id: string }>
}

export default async function StudyPage({ params }: Props) {
  const { id } = await params

  const deck = await getDeck(id)
  if (!deck) {
    notFound()
  }

  const cards = await getCards(id)

  return (
    <main className="min-h-screen bg-[var(--color-paper)]">
      <header className="bg-[var(--color-surface)] border-b border-gray-100 px-4 py-3 sm:py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link
            href={`/deck/${id}`}
            className="inline-flex items-center gap-1 text-[var(--color-slate)] hover:text-[var(--color-ocean)] text-sm transition-colors"
          >
            <svg
              className="w-4 h-4"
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
            Exit
          </Link>
          <h1 className="font-semibold text-[var(--color-ink)] truncate max-w-[200px] sm:max-w-none">
            {deck.name}
          </h1>
          <div className="w-12" /> {/* Spacer for centering */}
        </div>
      </header>

      <StudySession deckId={id} initialCards={cards} />
    </main>
  )
}
