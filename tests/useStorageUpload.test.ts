// The size limit of the configured relay (workspace FU-0390): its gateway refuses a larger body only when the body arrives, with the pass
// use, the storage and the tip already paid, so the app has to refuse the file before the wallet is asked for anything.
import { beforeEach, describe, expect, it, vi } from 'vitest'

/** The relay behind the gateway, the public one, and a limit small enough for a test. */
const RELAY = 'https://relay.example.com'
const PUBLIC_RELAY = 'https://public-relay.example.com'
const LIMIT = 2048

// The steps that spend something, or lead to it: none may run for a refused file.
const { buildExecutor, accessFor, runBlobUpload } = vi.hoisted(() => ({
  buildExecutor: vi.fn(async () => ({})),
  accessFor: vi.fn(() => undefined),
  runBlobUpload: vi.fn(async () => ({ blobId: 'blob' })),
}))
vi.mock('../src/config.js', () => ({
  availability: { value: { message: null } },
  walrusNetwork: { value: 'testnet' },
  relayHosts: () => ({ operator: 'https://relay.example.com', public: 'https://public-relay.example.com' }),
  uploadRelayMaxBytes: () => 2048,
  uploadRelayMaxTipMist: () => 5_000_000,
}))
vi.mock('../src/wallet.js', () => ({
  buildExecutor,
  getSuiClient: () => ({}),
  useWallet: () => ({ account: { value: { address: '0xowner' } }, signPersonalMessage: vi.fn() }),
}))
vi.mock('../src/walrus.js', () => ({ walrusClient: vi.fn(), walrusLib: vi.fn(), walrusWasmUrl: '/walrus.wasm' }))
vi.mock('@meddleware/walrus-storage-kit', () => ({ useGatedUpload: () => ({ accessFor }) }))
vi.mock('@meddleware/walrus-storage-client/flow', () => ({
  browserStorage: () => ({}),
  clearPendingCertify: vi.fn(),
  loadPendingCertifies: () => ({}),
  pendingCertifyKey: () => 'key',
  runBlobUpload,
  savePendingCertify: vi.fn(),
}))

import { useStorageUpload } from '../src/composables/useStorageUpload.js'

/** Upload `size` bytes through `relayHost`, as the widget does. */
function upload(size: number, relayHost: string) {
  const { performUpload } = useStorageUpload(() => null as never)
  return performUpload(new Uint8Array(size), { relayHost, epochs: 1, onStatus: vi.fn() })
}

beforeEach(() => vi.clearAllMocks())

// Refused before any payment, allowed up to the limit, and no limit on the public relay.
describe('useStorageUpload: the size limit of the relay', () => {
  it('refuses a file over the limit before the wallet, the pass or the relay is touched', async () => {
    await expect(upload(LIMIT + 1024, RELAY)).rejects.toThrow(
      'This file is too large for the relay: it is 3.0 KiB, and the relay takes up to 2.0 KiB. Nothing was charged. Choose a smaller file, or split this one.',
    )
    expect(buildExecutor).not.toHaveBeenCalled()
    expect(accessFor).not.toHaveBeenCalled()
    expect(runBlobUpload).not.toHaveBeenCalled()
  })

  it('takes a file of exactly the limit', async () => {
    await expect(upload(LIMIT, RELAY)).resolves.toEqual({ blobId: 'blob' })
    expect(runBlobUpload).toHaveBeenCalledWith(expect.objectContaining({ relayHost: RELAY, maxTipMist: 5_000_000 }))
  })

  it('does not limit the public relay', async () => {
    await expect(upload(LIMIT + 1024, PUBLIC_RELAY)).resolves.toEqual({ blobId: 'blob' })
    expect(accessFor).toHaveBeenCalledWith(expect.objectContaining({ relayHost: PUBLIC_RELAY, publicHost: PUBLIC_RELAY }))
  })
})
