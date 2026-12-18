// The blob list a person can take with them (FU-0186, ADR-0013 commitment 2): the file names and the content of the two downloads on the "My blobs" panel.
// The formats are the client library's `./export` entry (`blobListToJson`, `blobListToCsv`; the entry has no SDK import, so the Walrus client stays out of the first bundle); this module only chooses the names and the context, so the panel stays markup.

import { normalizeSuiAddress } from '@mysten/sui/utils'
import { blobListToCsv, blobListToJson } from '@meddleware/walrus-storage-client/export'
import type { OwnedBlob } from '@meddleware/walrus-storage-client'

/** `walrus-blobs-<network>-<YYYY-MM-DD>.<ext>`: the date is the export day in UTC, so a saved file says when the list was true. */
export function exportFileName(network: string, now: Date, ext: 'json' | 'csv'): string {
  return `walrus-blobs-${network}-${now.toISOString().slice(0, 10)}.${ext}`
}

/** The JSON document of `blobs` for `owner` on `network`, as of `now`. The owner is written in its canonical form (a wallet may report a short address). */
export function blobListJson(blobs: readonly OwnedBlob[], network: string, owner: string | null, now: Date): string {
  return blobListToJson(blobs, { network, ...(owner ? { owner: normalizeSuiAddress(owner) } : {}), exportedAt: now })
}

/** The CSV table of `blobs`: the rows only (the CSV format carries no owner, network or time, so the file name says which). */
export function blobListCsv(blobs: readonly OwnedBlob[]): string {
  return blobListToCsv(blobs)
}
