import { describe, it, expect } from 'vitest'
import { validateDeckName } from './validation'

describe('validateDeckName', () => {
  it('returns valid for a normal deck name', () => {
    const result = validateDeckName('My Study Deck')
    expect(result.valid).toBe(true)
    expect(result.error).toBeUndefined()
  })

  it('returns error for empty string', () => {
    const result = validateDeckName('')
    expect(result.valid).toBe(false)
    expect(result.error).toBe('Deck name is required')
  })

  it('returns error for whitespace-only string', () => {
    const result = validateDeckName('   ')
    expect(result.valid).toBe(false)
    expect(result.error).toBe('Deck name is required')
  })

  it('returns error for name exceeding 80 characters', () => {
    const longName = 'a'.repeat(81)
    const result = validateDeckName(longName)
    expect(result.valid).toBe(false)
    expect(result.error).toBe('Deck name must be 80 characters or less')
  })

  it('returns valid for name exactly 80 characters', () => {
    const exactName = 'a'.repeat(80)
    const result = validateDeckName(exactName)
    expect(result.valid).toBe(true)
  })

  it('returns valid for name with 1 character', () => {
    const result = validateDeckName('A')
    expect(result.valid).toBe(true)
  })

  it('trims the name before validation', () => {
    const result = validateDeckName('  My Deck  ')
    expect(result.valid).toBe(true)
  })
})
