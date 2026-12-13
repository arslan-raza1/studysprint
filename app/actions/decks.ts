'use server'

import { supabase } from '@/lib/supabase'
import { validateDeckName } from '@/lib/validation'
import { revalidatePath } from 'next/cache'

export type Deck = {
  id: string
  name: string
  created_at: string
}

export type ActionResult = {
  success: boolean
  error?: string
  deck?: Deck
}

/**
 * Creates a new deck with the given name.
 * Returns the created deck or an error message.
 */
export async function createDeck(formData: FormData): Promise<ActionResult> {
  const name = formData.get('name')

  if (typeof name !== 'string') {
    return { success: false, error: 'Deck name is required' }
  }

  const validation = validateDeckName(name)
  if (!validation.valid) {
    return { success: false, error: validation.error }
  }

  const trimmedName = name.trim()

  const { data, error } = await supabase
    .from('decks')
    .insert({ name: trimmedName })
    .select()
    .single()

  if (error) {
    console.error('Error creating deck:', error)
    return { success: false, error: 'Failed to create deck' }
  }

  revalidatePath('/')
  return { success: true, deck: data }
}

/**
 * Fetches all decks ordered by creation date (newest first).
 */
export async function getDecks(): Promise<Deck[]> {
  const { data, error } = await supabase
    .from('decks')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching decks:', error)
    return []
  }

  return data || []
}

/**
 * Fetches a single deck by ID.
 */
export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await supabase
    .from('decks')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching deck:', error)
    return null
  }

  return data
}

/**
 * Deletes a deck by ID.
 * Cards are automatically deleted via cascade in the database.
 */
export async function deleteDeck(id: string): Promise<ActionResult> {
  if (!id || typeof id !== 'string') {
    return { success: false, error: 'Deck ID is required' }
  }

  const { error } = await supabase.from('decks').delete().eq('id', id)

  if (error) {
    console.error('Error deleting deck:', error)
    return { success: false, error: 'Failed to delete deck' }
  }

  revalidatePath('/')
  return { success: true }
}
