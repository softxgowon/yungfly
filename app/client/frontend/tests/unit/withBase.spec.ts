import { describe, it, expect } from 'vitest'
import { joinBase } from '../../utils/withBase.js'

describe('joinBase', () => {
  it('keeps paths unchanged at the domain root', () => {
    expect(joinBase('/', '/tour?id=tokyo')).toBe('/tour?id=tokyo')
    expect(joinBase(undefined, '/destinations')).toBe('/destinations')
  })

  it('prefixes paths with the GitHub Pages sub-folder', () => {
    expect(joinBase('/yungfly/', '/tour?id=tokyo')).toBe('/yungfly/tour?id=tokyo')
    expect(joinBase('/yungfly', '/')).toBe('/yungfly/')
  })

  it('adds a missing leading slash to the path', () => {
    expect(joinBase('/yungfly/', 'about')).toBe('/yungfly/about')
  })
})
