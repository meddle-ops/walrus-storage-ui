# @meddleware/walrus-storage-ui

[![License: 0BSD](https://img.shields.io/badge/license-0BSD-blue)](LICENSE)

A Vue 3 SPA for uploading and managing blobs on [Walrus](https://walrus.xyz) decentralised
storage on Sui. Supports NFT-gated Meddleware relays (commission-enforced on-chain via
`access_gate`) with automatic fallback to the public Mysten relay.

## Features

- Connect any Sui wallet (wallet-standard)
- Select between the Meddleware relay (supports the app) and the public relay (free)
- Upload blobs through an NFT-gated or open relay
- View and extend your owned Walrus blobs
- Two-approval upload flow: register tx → upload → certify tx

## Local development

```bash
npm install
npm run dev
```

> `@meddleware/walrus-storage-kit` is resolved from the npm registry. For local development against an
> unpublished library, use `npm link @meddleware/walrus-storage-kit` or an `overrides` entry pointing at
> a local checkout.

## Environment variables

All `VITE_*` vars are baked into the static bundle at build time.

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_NETWORK` | `testnet` | Network the standalone build selects (`testnet` or `mainnet`); embedded, the host's selector rules |
| `VITE_WALRUS_RELAY_TESTNET` | Public Mysten relay | Meddleware relay URL for testnet (https; plain http only on localhost) |
| `VITE_WALRUS_RELAY_MAINNET` | Public Mysten relay | Meddleware relay URL for mainnet (https; plain http only on localhost) |
| `VITE_ACCESS_GATE_ID_TESTNET` | — | Gate object ID (testnet; unset = no gate) |
| `VITE_ACCESS_GATE_SOULBOUND_TESTNET` | `false` | `true` if the gate's passes are soulbound (testnet). It must match the gate: the app uses it to choose how a pass is spent |
| `VITE_ACCESS_GATE_ID_MAINNET` | — | Gate object ID (mainnet; without it Walrus storage is not offered on mainnet) |
| `VITE_ACCESS_GATE_SOULBOUND_MAINNET` | `false` | `true` if the gate's passes are soulbound (mainnet) |
| `VITE_UPLOAD_RELAY_MAX_TIP_MIST` | `5000000` | Max relay tip cap in MIST (0.005 SUI) |
| `VITE_UPLOAD_RELAY_MAX_BYTES` | `100000000` | Largest file the configured relay takes, in bytes (100 MB); set it to your gateway's `MAX_BODY_BYTES`. A larger file is refused before anything is paid; the public relay is not limited |

The `access_gate` package and `PlatformConfig` come from the published deployment
(`relayGateConfig` in `@meddleware/walrus-storage-kit`) — a deployment only configures the values listed
above.

A setting the app cannot serve (a relay URL that is not https, a gate id that is not an object id) makes that network
read "not available here right now" to a person; the variable is named only in the browser console. A gate id set for a
network with no recorded `access_gate` deployment makes the network "not available on <network>" (it would otherwise be
served without the pass). Networks to switch to are the ones that pass the same checks.

## Docker build

The Docker context is this repo root. `@meddleware/walrus-storage-kit` resolves from the npm registry,
so the library must be published before building the image.

```bash
docker build \
  --build-arg VITE_NETWORK=testnet \
  --build-arg VITE_WALRUS_RELAY_TESTNET=https://sui-walrus-storage-relay.example.com \
  --build-arg VITE_ACCESS_GATE_ID_TESTNET=0x... \
  -t walrus-storage-ui:latest .
```

## Architecture

Thin SPA — no accounting logic, no chain state derivation. The app:
1. Reads config from env vars
2. Wires `@meddleware/walrus-storage-kit` composables (`useAccessGate`, `useWalrusRelay`) to the
   connected wallet
3. Passes a `performUpload` callback to `WalrusUpload`, which holds the `@mysten/walrus` client
   and the upload flow logic
4. Displays results

All financial truth is on-chain. This UI is an orchestration shell.

## License

0BSD

## Open standards

What this project speaks, what is planned and where you can extend it: [docs/INTEROP.md](docs/INTEROP.md).

## Contributing

How to run the checks and propose a change: [CONTRIBUTING.md](CONTRIBUTING.md).
