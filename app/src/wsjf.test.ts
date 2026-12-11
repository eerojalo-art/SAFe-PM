import { describe, expect, it } from 'vitest'
import { calculateWsjf } from './wsjf'

describe('calculateWsjf', () => {
  it('adds value, criticality, and risk reduction before dividing by size', () => {
    expect(calculateWsjf({ value: 20, criticality: 13, risk: 13, size: 5 })).toBe(9.2)
  })

  it('returns zero for a non-positive job size', () => {
    expect(calculateWsjf({ value: 13, criticality: 8, risk: 5, size: 0 })).toBe(0)
  })
})
