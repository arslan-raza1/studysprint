import Link from 'next/link'
import { getDecks } from './actions/decks'
import { CreateDeckForm } from './components/CreateDeckForm'

// Always fetch fresh data from Supabase
export const dynamic = 'force-dynamic'

export default async function Home() {
  const decks = await getDecks()

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">StudySprint</h1>

        {/* Create Deck Form */}
        <section className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Create New Deck
          </h2>
          <CreateDeckForm />
        </section>

        {/* Deck List */}
        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Your Decks
          </h2>
          {decks.length === 0 ? (
            <p className="text-gray-500">
              No decks yet. Create your first deck above!
            </p>
          ) : (
            <ul className="space-y-3">
              {decks.map((deck) => (
                <li key={deck.id}>
                  <Link
                    href={`/deck/${deck.id}`}
                    className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-lg font-medium text-gray-900">
                      {deck.name}
                    </span>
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
