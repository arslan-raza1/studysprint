'use server'

import { supabase } from '@/lib/supabase'
import { validateCard } from '@/lib/validation'
import { revalidatePath } from 'next/cache'

export type Card = {
  id: string
  deck_id: string
  front: string
  back: string
  box: number
  created_at: string
}

export type CardActionResult = {
  success: boolean
  errors?: {
    front?: string
    back?: string
    general?: string
  }
  card?: Card
}

/**
 * Creates a new card in the given deck.
 * Validates front and back before inserting.
 * New cards start at box = 1.
 */
export async function createCard(
  deckId: string,
  formData: FormData
): Promise<CardActionResult> {
  const front = formData.get('front')
  const back = formData.get('back')

  // Type check
  if (typeof front !== 'string' || typeof back !== 'string') {
    return {
      success: false,
      errors: { general: 'Front and back are required' }
    }
  }

  // Validate
  const validation = validateCard(front, back)
  if (!validation.valid) {
    return { success: false, errors: validation.errors }
  }

  // Insert with box = 1
  const { data, error } = await supabase
    .from('cards')
    .insert({
      deck_id: deckId,
      front: front.trim(),
      back: back.trim(),
      box: 1
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating card:', error)
    return { success: false, errors: { general: 'Failed to create card' } }
  }

  revalidatePath(`/deck/${deckId}`)
  return { success: true, card: data }
}

/**
 * Fetches all cards for a deck, ordered by creation date.
 */
export async function getCards(deckId: string): Promise<Card[]> {
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .eq('deck_id', deckId)
    .order('created_at', { ascending: true })

  if (error) {
    console.error('Error fetching cards:', error)
    return []
  }

  return data || []
}
