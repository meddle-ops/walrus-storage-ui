// Mainnet once its `access_gate` record is published, which is the state right after the mainnet publish: Walrus storage is offered there only with the relay
// gate's id (D168). `config.test.ts` covers mainnet without the record, which is the state today.
import { describe, it, expect, vi } from 'vitest'

// No mainnet record exists yet, so testnet's stands in for it.
vi.mock('@meddleware/access-gate-client/deployments', async (importOriginal) => {
  const real = await importOriginal<typeof import('@meddleware/access-gate-client/deployments')>()
  return { ...real, accessGateDeployment: () => real.accessGateDeployment('testnet') }
})

import { availabilityOf } from '../src/config.js'

/** Any well-formed object id. */
const GATE = `0x${'ab'.repeat(32)}`

describe('mainnet with a published access_gate record', () => {
  it('is not usable without the gate id, whichever relay is configured', () => {
    for (const relay of [undefined, 'https://relay.example']) {
      const a = availabilityOf('mainnet', { VITE_WALRUS_RELAY_MAINNET: relay })
      expect(a.usable).toBe(false)
      expect(a.cause).toMatch(/^VITE_ACCESS_GATE_ID_MAINNET is not set/)
      // The person reads plain words; the setting's name is for the console only.
      expect(a.message).not.toMatch(/VITE_|gate/i)
    }
  })

  it('is usable with the gate id', () => {
    expect(availabilityOf('mainnet', { VITE_ACCESS_GATE_ID_MAINNET: GATE })).toEqual({ usable: true, message: null, cause: null })
  })

  it('leaves testnet usable with nothing set', () => {
    expect(availabilityOf('testnet', {}).usable).toBe(true)
  })
})
