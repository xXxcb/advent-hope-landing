// The support form's side of the API's bot check (advent-hope-api, lib/supportProof.js).

const encoder = new TextEncoder()

/** @param {string} hex */
function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  return bytes
}

/**
 * Finds the number n where sha256(salt + n) is the challenge. Hashes in batches, so the page stays
 * responsive; about a second on a phone.
 * @param {{ salt: string, challenge: string, maxnumber: number }} challenge
 * @returns {Promise<number | null>}
 */
export async function solveChallenge({ salt, challenge, maxnumber }, batch = 1000) {
  const target = hexToBytes(challenge)
  const matches = (digest) => {
    const bytes = new Uint8Array(digest)
    for (let i = 0; i < target.length; i += 1) if (bytes[i] !== target[i]) return false
    return true
  }
  for (let start = 0; start <= maxnumber; start += batch) {
    const count = Math.min(batch, maxnumber - start + 1)
    const digests = await Promise.all(Array.from({ length: count }, (_, i) => crypto.subtle.digest('SHA-256', encoder.encode(salt + (start + i)))))
    const found = digests.findIndex(matches)
    if (found !== -1) return start + found
  }
  return null
}

/**
 * The key of the message to show (support.errors.*) when a send fails.
 * @param {number | undefined} status HTTP status, undefined when the request never got an answer
 * @param {string | undefined} problem the API's `problem` code
 */
export function supportError(status, problem) {
  if (problem === 'alreadySent') return 'expired'
  if (['tooFast', 'expired', 'emailLimit', 'busy'].includes(problem)) return problem
  if (status === 422) return 'invalid'
  if (status === 429) return 'tooMany'
  return 'generic'
}
