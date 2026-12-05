import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const html = readFileSync('web/index.html', 'utf8')
const js = readFileSync('web/app.js', 'utf8')
assert.ok(existsSync('web/icon.svg'))

// Matches soheil.info visual design system
assert.ok(html.includes('Outfit'))
assert.ok(html.includes('Vazirmatn'))
assert.ok(html.includes('#1155CC'))
assert.ok(html.includes('#CC0000'))
assert.ok(html.includes('#FFB600'))
assert.ok(html.includes('html.dark'))

// Links & features
assert.ok(html.includes('https://soheil.info/'))
assert.ok(html.includes('./downloads/CID-Wallet-chrome-mv3.zip'))
assert.ok(html.includes('https://api.rpcnode.ir'))
assert.ok(html.includes('https://github.com/SoheilNikzad/CID-Wallet'))
assert.ok(html.includes('https://github.com/SoheilNikzad/OmegaTheta'))

// EIP-6963 discovery, RPC probe & omega-e2ee-v1 sandbox
assert.ok(js.includes('eip6963:announceProvider'))
assert.ok(js.includes('eth_blockNumber'))
assert.ok(js.includes('omega-e2ee-v1'))
assert.ok(js.includes('X25519'))

// Built Chrome manifest check
const manifest = JSON.parse(readFileSync('.output/chrome-mv3/manifest.json', 'utf8'))
assert.equal(manifest.name, 'CID Wallet')
assert.equal(manifest.action.default_title, 'CID Wallet')

console.log('CID Wallet web portal (soheil.info theme), OmegaPi probe, E2EE sandbox & Chrome manifest ok')
