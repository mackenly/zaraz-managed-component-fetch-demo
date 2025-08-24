import crypto from 'crypto'

beforeAll(() => {
  vi.stubGlobal('crypto', crypto)
})

describe('mc-fetch', () => {
  it('example test', () => {
    expect(true).toEqual(true)
  })
})
