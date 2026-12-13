import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDeck } from '@/app/actions/decks'
import { getCards } from '@/app/actions/cards'
import AddCardForm from '@/app/components/AddCardForm'
import DeleteDeckButton from '@/app/components/DeleteDeckButton'

type Props = {
  params: Promise<{ id: string }>
}

export default async function DeckPage({ params }: Props) {
  const { id } = await params

  const deck = await getDeck(id)
  if (!deck) {
    notFound()
  }

  const cards = await getCards(id)

  return (
    <main className="min-h-screen bg-[var(--color-paper)] py-6 px-4 sm:py-8">
      <div className="max-w-lg mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-[var(--color-slate)] hover:text-[var(--color-ocean)] mb-4 text-sm transition-colors"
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
          Back to decks
        </Link>

        <header className="bg-[var(--color-surface)] rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
                {deck.name}
              </h1>
              <p className="text-[var(--color-slate)] mt-1">
                {cards.length} {cards.length === 1 ? 'card' : 'cards'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <DeleteDeckButton deckId={id} />
              {cards.length > 0 && (
                <Link
                  href={`/deck/${id}/study`}
                  className="inline-flex items-center justify-center px-5 py-2.5 bg-[var(--color-sage)] text-white font-medium rounded-md hover:bg-[var(--color-sage-dark)] focus:ring-2 focus:ring-[var(--color-sage)] focus:ring-offset-2 transition-colors"
                >
                  Study now
                </Link>
              )}
            </div>
          </div>
        </header>

        <section className="mb-6">
          <AddCardForm deckId={id} />
        </section>

        {cards.length === 0 ? (
          <div className="bg-[var(--color-surface)] rounded-lg border border-dashed border-gray-300 p-6 text-center">
            <p className="text-[var(--color-slate)]">
              No cards yet. Add your first card above to start studying.
            </p>
          </div>
        ) : (
          <section>
            <h2 className="text-lg font-semibold text-[var(--color-ink)] mb-3">
              Cards
            </h2>
            <ul className="space-y-3">
              {cards.map((card) => (
                <li
                  key={card.id}
                  className="bg-[var(--color-surface)] rounded-lg shadow-sm border border-gray-100 p-4"
                >
                  <div className="mb-3">
                    <span className="text-xs font-medium text-[var(--color-slate)] mb-1 block">
                      Front
                    </span>
                    <p className="text-[var(--color-ink)]">{card.front}</p>
                  </div>
                  <div className="pt-3 border-t border-gray-100">
                    <span className="text-xs font-medium text-[var(--color-slate)] mb-1 block">
                      Back
                    </span>
                    <p className="text-[var(--color-ink)]">{card.back}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs text-[var(--color-slate-light)]">
                      Box {card.box}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  )
}
