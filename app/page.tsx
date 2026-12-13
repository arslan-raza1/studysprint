import Link from 'next/link'
import { getDecks } from './actions/decks'
import { CreateDeckForm } from './components/CreateDeckForm'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const decks = await getDecks()

  return (
    <main className="min-h-screen bg-[var(--color-paper)] py-6 px-4 sm:py-8">
      <div className="max-w-lg mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            StudySprint
          </h1>
          <p className="text-[var(--color-slate)] mt-1">
            Master anything with spaced repetition
          </p>
        </header>

        <section className="bg-[var(--color-surface)] rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 mb-6">
          <h2 className="text-lg font-semibold text-[var(--color-ink)] mb-4">
            Create a deck
          </h2>
          <CreateDeckForm />
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[var(--color-ink)] mb-3">
            Your decks
          </h2>
          {decks.length === 0 ? (
            <div className="bg-[var(--color-surface)] rounded-lg border border-dashed border-gray-300 p-6 text-center">
              <p className="text-[var(--color-slate)]">
                No decks yet. Create one above to start studying.
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {decks.map((deck) => (
                <li key={deck.id}>
                  <Link
                    href={`/deck/${deck.id}`}
                    className="flex items-center justify-between p-4 bg-[var(--color-surface)] rounded-lg border border-gray-100 hover:border-[var(--color-ocean)] hover:shadow-sm transition-all group"
                  >
                    <span className="font-medium text-[var(--color-ink)] group-hover:text-[var(--color-ocean)]">
                      {deck.name}
                    </span>
                    <svg
                      className="w-5 h-5 text-[var(--color-slate-light)] group-hover:text-[var(--color-ocean)] transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
