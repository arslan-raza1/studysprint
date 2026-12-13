export type ValidationResult = {
  valid: boolean
  error?: string
}

export type CardValidationResult = {
  valid: boolean
  errors: {
    front?: string
    back?: string
  }
}

/**
 * Validates a deck name.
 * - Required (non-empty after trimming)
 * - Maximum 80 characters
 */
export function validateDeckName(name: string): ValidationResult {
  const trimmed = name.trim()

  if (trimmed.length === 0) {
    return { valid: false, error: 'Deck name is required' }
  }

  if (trimmed.length > 80) {
    return { valid: false, error: 'Deck name must be 80 characters or less' }
  }

  return { valid: true }
}

const CARD_MAX_LENGTH = 200

/**
 * Validates a flashcard's front and back text.
 * - Both fields are required (non-empty after trimming)
 * - Maximum 200 characters each
 */
export function validateCard(front: string, back: string): CardValidationResult {
  const errors: { front?: string; back?: string } = {}
  const trimmedFront = front.trim()
  const trimmedBack = back.trim()

  // Validate front
  if (trimmedFront.length === 0) {
    errors.front = 'Front is required'
  } else if (trimmedFront.length > CARD_MAX_LENGTH) {
    errors.front = 'Front must be 200 characters or less'
  }

  // Validate back
  if (trimmedBack.length === 0) {
    errors.back = 'Back is required'
  } else if (trimmedBack.length > CARD_MAX_LENGTH) {
    errors.back = 'Back must be 200 characters or less'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}
