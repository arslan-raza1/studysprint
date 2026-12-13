import { describe, it, expect } from 'vitest'
import { validateDeckName, validateCard } from './validation'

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

describe('validateCard', () => {
  it('returns valid for a card with both front and back', () => {
    const result = validateCard('What is 2+2?', 'Four')
    expect(result.valid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('returns error for empty front', () => {
    const result = validateCard('', 'Some answer')
    expect(result.valid).toBe(false)
    expect(result.errors.front).toBe('Front is required')
  })

  it('returns error for whitespace-only front', () => {
    const result = validateCard('   ', 'Some answer')
    expect(result.valid).toBe(false)
    expect(result.errors.front).toBe('Front is required')
  })

  it('returns error for empty back', () => {
    const result = validateCard('Some question', '')
    expect(result.valid).toBe(false)
    expect(result.errors.back).toBe('Back is required')
  })

  it('returns error for whitespace-only back', () => {
    const result = validateCard('Some question', '   ')
    expect(result.valid).toBe(false)
    expect(result.errors.back).toBe('Back is required')
  })

  it('returns errors for both empty front and back', () => {
    const result = validateCard('', '')
    expect(result.valid).toBe(false)
    expect(result.errors.front).toBe('Front is required')
    expect(result.errors.back).toBe('Back is required')
  })

  it('returns error for front exceeding 200 characters', () => {
    const longFront = 'a'.repeat(201)
    const result = validateCard(longFront, 'Answer')
    expect(result.valid).toBe(false)
    expect(result.errors.front).toBe('Front must be 200 characters or less')
  })

  it('returns error for back exceeding 200 characters', () => {
    const longBack = 'a'.repeat(201)
    const result = validateCard('Question', longBack)
    expect(result.valid).toBe(false)
    expect(result.errors.back).toBe('Back must be 200 characters or less')
  })

  it('returns valid for front exactly 200 characters', () => {
    const exactFront = 'a'.repeat(200)
    const result = validateCard(exactFront, 'Answer')
    expect(result.valid).toBe(true)
  })

  it('returns valid for back exactly 200 characters', () => {
    const exactBack = 'a'.repeat(200)
    const result = validateCard('Question', exactBack)
    expect(result.valid).toBe(true)
  })

  it('trims front and back before validation', () => {
    const result = validateCard('  Question  ', '  Answer  ')
    expect(result.valid).toBe(true)
  })
})
