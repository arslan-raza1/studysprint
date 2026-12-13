import Link from 'next/link'

type Props = {
  params: Promise<{ id: string }>
}

export default async function DeckPage({ params }: Props) {
  const { id } = await params

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          ← Back to Decks
        </Link>

        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Deck Details
          </h1>
          <p className="text-gray-600">
            Deck ID: {id}
          </p>
          <p className="text-gray-500 mt-4">
            Card management coming in the next ticket.
          </p>
        </div>
      </div>
    </main>
  )
}
