import { describe, it, expect } from 'vitest'
import { destinations, getDestination } from '../../data/destinations.js'

describe('destinations data helpers', () => {
  it('has at least one destination with the expected shape', () => {
    expect(destinations.length).toBeGreaterThan(0)
    const first = destinations[0]
    expect(first).toHaveProperty('id')
    expect(first).toHaveProperty('city')
    expect(first).toHaveProperty('priceFrom')
  })

  it('getDestination finds a destination by id', () => {
    const known = destinations[0]
    expect(getDestination(known.id)).toEqual(known)
  })

  it('getDestination returns undefined for an unknown id', () => {
    expect(getDestination('not-a-real-city-id')).toBeUndefined()
  })
})
