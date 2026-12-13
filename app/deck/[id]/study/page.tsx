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
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link
          href={`/deck/${id}`}
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          ← Back to {deck.name}
        </Link>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Study: {deck.name}
        </h1>

        <StudySession deckId={id} initialCards={cards} />
      </div>
    </main>
  )
}
