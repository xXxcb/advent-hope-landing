import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { solveChallenge, supportError } from '../app/utils/support.js'

const sha256 = (value) => createHash('sha256').update(value).digest('hex')
const salt = `${'ab'.repeat(12)}.${Date.now()}`

describe('solveChallenge', () => {
  it('finds the number the API picked', async () => {
    expect(await solveChallenge({ salt, challenge: sha256(salt + 1234), maxnumber: 5000 })).toBe(1234)
  })

  it('finds the first and the last number, across batches', async () => {
    expect(await solveChallenge({ salt, challenge: sha256(salt + 0), maxnumber: 2500 }, 1000)).toBe(0)
    expect(await solveChallenge({ salt, challenge: sha256(salt + 2500), maxnumber: 2500 }, 1000)).toBe(2500)
  })

  it('gives null when no number matches', async () => {
    expect(await solveChallenge({ salt, challenge: sha256('something else'), maxnumber: 300 })).toBeNull()
  })
})

describe('supportError', () => {
  it('uses the API’s problem code when there is one', () => {
    expect(supportError(400, 'tooFast')).toBe('tooFast')
    expect(supportError(400, 'expired')).toBe('expired')
    expect(supportError(400, 'alreadySent')).toBe('expired')
    expect(supportError(429, 'emailLimit')).toBe('emailLimit')
    expect(supportError(429, 'busy')).toBe('busy')
  })

  it('falls back on the status', () => {
    expect(supportError(422)).toBe('invalid')
    expect(supportError(429)).toBe('tooMany')
    expect(supportError(503)).toBe('generic')
    expect(supportError(undefined)).toBe('generic')
  })
})
