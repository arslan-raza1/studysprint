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
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          ← Back to Decks
        </Link>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {deck.name}
              </h1>
              <p className="text-gray-500">
                {cards.length} {cards.length === 1 ? 'card' : 'cards'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <DeleteDeckButton deckId={id} />
              <Link
                href={`/deck/${id}/study`}
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Study
              </Link>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <AddCardForm deckId={id} />
        </div>

        {cards.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Cards</h2>
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500"
              >
                <div className="mb-2">
                  <span className="text-xs font-medium text-gray-500 uppercase">
                    Front
                  </span>
                  <p className="text-gray-900">{card.front}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">
                    Back
                  </span>
                  <p className="text-gray-900">{card.back}</p>
                </div>
                <div className="mt-2 text-xs text-gray-400">
                  Box {card.box}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
