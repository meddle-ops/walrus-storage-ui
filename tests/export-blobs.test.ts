// Tests of the blob-list downloads (FU-0186): the file names carry the network and the UTC day, the JSON names the canonical owner and round-trips through the client's reader, and the CSV is the table.
import { describe, expect, it } from 'vitest'
import { parseBlobListCsv, parseBlobListJson } from '@meddleware/walrus-storage-client/export'
import type { OwnedBlob } from '@meddleware/walrus-storage-client'
import { blobListCsv, blobListJson, exportFileName } from '../src/export-blobs.js'

/** Two blobs, one whose id starts with a character a spreadsheet would run as a formula. */
const blobs: OwnedBlob[] = [
  { objectId: `0x${'ab'.repeat(32)}`, blobId: 'A'.repeat(43), size: 10, startEpoch: 1, endEpoch: 9, certified: true, deletable: false },
  { objectId: `0x${'cd'.repeat(32)}`, blobId: `-${'B'.repeat(42)}`, size: 0, startEpoch: 2, endEpoch: 2, certified: false, deletable: true },
]
/** A fixed export time. */
const now = new Date('2026-12-17T23:59:59.000Z')

describe('the blob list downloads', () => {
  // The day in the name is the UTC day, so a late evening elsewhere does not name tomorrow.
  it('name the network and the UTC day', () => {
    expect(exportFileName('testnet', now, 'csv')).toBe('walrus-blobs-testnet-2026-12-17.csv')
    expect(exportFileName('mainnet', now, 'json')).toBe('walrus-blobs-mainnet-2026-12-17.json')
  })

  // A short wallet address is written in its canonical 64-digit form, and the file reads back through the client's own reader.
  it('write the JSON with the canonical owner and read back', () => {
    const parsed = parseBlobListJson(blobListJson(blobs, 'testnet', '0x2', now))
    expect(parsed.blobs).toEqual(blobs)
    expect(parsed).toMatchObject({ network: 'testnet', owner: `0x${'0'.repeat(63)}2`, exportedAt: now.toISOString() })
    // Without an owner the member is left out rather than written empty.
    expect(parseBlobListJson(blobListJson(blobs, 'testnet', null, now)).owner).toBeUndefined()
  })

  // The CSV is the same rows, with the formula guard, and reads back.
  it('write the CSV with the formula guard and read back', () => {
    const csv = blobListCsv(blobs)
    expect(csv).toContain(`,'-${'B'.repeat(42)},`)
    expect(parseBlobListCsv(csv).blobs).toEqual(blobs)
  })
})
