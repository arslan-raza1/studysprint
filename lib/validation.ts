export type ValidationResult = {
  valid: boolean
  error?: string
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
