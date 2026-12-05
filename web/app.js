// Pure vanilla JS client for CID Wallet live web portal & OmegaPi RPC tester (zero frameworks).

const I18N = {
  fa: {
    dir: 'rtl',
    subtitle: 'کیف‌پول مستقل و متن‌باز اتریوم با مجوز ام‌آی‌تی، جداسازی دوکلیدی برای رمزنگاری سرتاسری، آماده اتصال به دروازه امگاپای، عامل‌های هوش مصنوعی و کیف سرد تاردی.',
    downloadExt: 'دانلود افزونه کروم',
    repoCore: 'مخزن هسته',
    repoOmega: 'توزیع امگا تتا (Ω.Θ)',
    secWallet: 'اتصال زنده به افزونه کیف‌پول',
    disconnected: 'متصل نیست',
    connected: 'متصل شد',
    connectBtn: 'اتصال به کیف‌پول',
    signLoginBtn: 'آزمون امضای ورود صفحه‌ای',
    lblAccount: 'نشانی متصل‌شده',
    lblWalletChain: 'شناسه شبکه در کیف‌پول',
    walletHint: 'پس از نصب افزونه کروم سی‌آیدی والت، این صفحه آن را به صورت خودکار کشف می‌کند و می‌توانید اتصال و امضای ورود صفحه‌ای را زنده آزمایش کنید.',
    secRpc: 'آزمایشگر زنده دروازه امگاپای و شبکه‌های آزمایشی',
    idle: 'آماده آزمون',
    checking: 'در حال بررسی...',
    online: 'متصل و زنده',
    offline: 'در دسترس نیست',
    presetOmega: 'دروازه امگاپای',
    presetSepolia: 'شبکه آزمایشی سپولیا',
    presetAmoy: 'شبکه آزمایشی پالیگان',
    presetLocal: 'گره محلی',
    probeBtn: 'آزمون زنده',
    lblChainId: 'شناسه شبکه',
    lblBlock: 'شماره بلوک لحظه‌ای',
    lblLatency: 'زمان پاسخ',
    lblBalance: 'موجودی نشانی متصل',
    secE2ee: 'آزمایشگر زنده رمزنگاری سرتاسری دوکلیدی',
    localRam: 'صرفاً در رم مرورگر',
    encryptBtn: 'تولید کلید مستقل و قفل بسته',
    decryptBtn: 'رمزگشایی و راستی‌آزمایی',
    secInstall: 'راهنمای نصب افزونه کروم',
    step1: 'بسته فشرده افزونه کروم را از دکمه بالای صفحه دانلود و از حالت فشرده خارج کنید.',
    step2: 'در مرورگر کروم یا بریو بخش مدیریت افزونه‌ها را باز کرده و حالت توسعه‌دهنده را روشن کنید.',
    step3: 'گزینه بارگذاری افزونه بازشده را بزنید و پوشه استخراج‌شده را انتخاب کنید، سپس همین صفحه را تازه‌سازی کنید تا افزونه خودکار کشف شود.',
    noWallet: 'هیچ افزونه کیف‌پولی در این مرورگر شناسایی نشد. ابتدا افزونه کروم سی‌آیدی والت را نصب کنید.',
    e2eeLocked: 'بسته قفل شد',
    e2eeVerified: 'رمزگشایی و راستی‌آزمایی موفق',
  },
  en: {
    dir: 'ltr',
    subtitle: 'Independent MIT-licensed EVM wallet with dual-key E2EE identity, ready for OmegaPi RPC gateway, AI agent sessions, and Tardi cold QR signing.',
    downloadExt: 'Download Chrome Extension',
    repoCore: 'Core Repository',
    repoOmega: 'OmegaTheta (Ω.Θ) Dist',
    secWallet: 'Live Wallet Extension Connection',
    disconnected: 'Disconnected',
    connected: 'Connected',
    connectBtn: 'Connect Wallet',
    signLoginBtn: 'Test Page Login Signature',
    lblAccount: 'Connected Account',
    lblWalletChain: 'Wallet Chain ID',
    walletHint: 'Install the CID Wallet Chrome extension and reload; this page discovers it automatically via EIP-6963 for live connection and page-login signing.',
    secRpc: 'Live OmegaPi & Testnet RPC Probe',
    idle: 'Ready',
    checking: 'Probing...',
    online: 'Online',
    offline: 'Unreachable',
    presetOmega: 'OmegaPi Gateway',
    presetSepolia: 'Sepolia Testnet',
    presetAmoy: 'Polygon Amoy',
    presetLocal: 'Local Anvil',
    probeBtn: 'Probe Live',
    lblChainId: 'Chain ID',
    lblBlock: 'Latest Block',
    lblLatency: 'Latency',
    lblBalance: 'Connected Balance',
    secE2ee: 'Live Dual-Key E2EE Sandbox (omega-e2ee-v1)',
    localRam: 'Browser RAM Only',
    encryptBtn: 'Generate X25519 Key & Seal Envelope',
    decryptBtn: 'Decrypt & Verify',
    secInstall: 'Chrome Extension Quick Install',
    step1: 'Download and unzip the Chrome extension archive from the button above.',
    step2: 'Open chrome://extensions in Chrome or Brave and enable Developer mode.',
    step3: 'Click Load unpacked, select the unzipped folder, then reload this page to auto-discover CID Wallet.',
    noWallet: 'No EVM wallet extension detected. Install CID Wallet Chrome extension first.',
    e2eeLocked: 'Envelope Sealed',
    e2eeVerified: 'Decrypted & Verified',
  },
}

let lang = localStorage.getItem('cid_lang') || 'fa'
const $ = (id) => document.getElementById(id)

function applyLang(next) {
  lang = next
  localStorage.setItem('cid_lang', lang)
  const dict = I18N[lang]
  document.documentElement.lang = lang
  document.documentElement.dir = dict.dir
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n')
    if (dict[k]) el.textContent = dict[k]
  })
}

function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem('cid_theme', dark ? 'dark' : 'light')
}

$('year').textContent = String(new Date().getFullYear())
applyTheme(localStorage.getItem('cid_theme') === 'dark')
applyLang(lang)

$('themeBtn').addEventListener('click', () => applyTheme(!document.documentElement.classList.contains('dark')))
$('langBtn').addEventListener('click', () => applyLang(lang === 'fa' ? 'en' : 'fa'))

// --- 1. EIP-6963 Discovery & Wallet Connection ---
const discovered = new Map()
let activeProvider = null
let connectedAddress = null

function renderDiscovered() {
  const host = $('discoveredProviders')
  host.textContent = ''
  for (const { info, provider } of discovered.values()) {
    const btn = document.createElement('button')
    btn.className = 'provider-card'
    if (info.icon) {
      const img = document.createElement('img')
      img.src = info.icon
      img.alt = info.name
      btn.appendChild(img)
    }
    const label = document.createElement('span')
    label.textContent = info.name
    btn.appendChild(label)
    btn.addEventListener('click', () => connectWithProvider(provider, info.name))
    host.appendChild(btn)
  }
}

window.addEventListener('eip6963:announceProvider', (ev) => {
  const d = ev.detail
  if (!d?.info?.uuid || !d?.provider) return
  discovered.set(d.info.uuid, d)
  // Prefer CID Wallet or OmegaTheta automatically
  if (!activeProvider || d.info.rdns === 'info.soheil.cidwallet' || d.info.rdns === 'ir.omega.theta') {
    activeProvider = d.provider
  }
  renderDiscovered()
})
window.dispatchEvent(new Event('eip6963:requestProvider'))

function setBadge(id, cls, text) {
  const el = $(id)
  el.className = `badge ${cls}`.trim()
  el.innerHTML = `<span class="dot"></span><span></span>`
  el.lastElementChild.textContent = text
}

async function connectWithProvider(provider, label) {
  const out = $('loginOut')
  try {
    const accounts = await provider.request({ method: 'eth_requestAccounts' })
    const chainHex = await provider.request({ method: 'eth_chainId' })
    activeProvider = provider
    connectedAddress = accounts?.[0] || null
    $('valAccount').textContent = connectedAddress || '—'
    $('valWalletChain').textContent = chainHex ? `${parseInt(chainHex, 16)} (${chainHex})` : '—'
    $('signLoginBtn').disabled = !connectedAddress
    setBadge('walletBadge', 'ok', `${I18N[lang].connected}${label ? ` · ${label}` : ''}`)
    out.hidden = true
  } catch (err) {
    setBadge('walletBadge', 'err', err?.message || 'Error')
  }
}

$('connectBtn').addEventListener('click', async () => {
  const provider = activeProvider || window.ethereum
  if (!provider) {
    setBadge('walletBadge', 'warn', I18N[lang].disconnected)
    $('loginOut').hidden = false
    $('loginOut').textContent = I18N[lang].noWallet
    return
  }
  await connectWithProvider(provider)
})

$('signLoginBtn').addEventListener('click', async () => {
  if (!activeProvider || !connectedAddress) return
  const out = $('loginOut')
  try {
    const chainHex = await activeProvider.request({ method: 'eth_chainId' })
    const chainId = parseInt(chainHex, 16)
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('')
    const issuedAt = new Date().toISOString()
    const expiresAt = new Date(Date.now() + 300_000).toISOString()
    const msg = [
      `${location.host || 'soheil.info'} wants you to sign in with your CID Wallet account:`,
      connectedAddress,
      '',
      'Sign in to activate RAM-only query session (no gas, no asset transfer).',
      '',
      `URI: ${location.origin}`,
      'Version: 1',
      `Chain ID: ${chainId}`,
      `Nonce: 0x${nonce}`,
      `Issued At: ${issuedAt}`,
      `Expiration Time: ${expiresAt}`,
    ].join('\n')
    const msgHex = '0x' + Array.from(new TextEncoder().encode(msg), (b) => b.toString(16).padStart(2, '0')).join('')
    const sig = await activeProvider.request({ method: 'personal_sign', params: [msgHex, connectedAddress] })
    out.hidden = false
    out.textContent = JSON.stringify({ status: 'SIGNED_OK', account: connectedAddress, chainId, nonce: `0x${nonce}`, signature: sig }, null, 2)
  } catch (err) {
    out.hidden = false
    out.textContent = `Signature cancelled or failed: ${err?.message || String(err)}`
  }
})

// --- 2. Live OmegaPi & Testnet RPC Probe ---
async function rpcCall(url, method, params = []) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: Math.floor(Math.random() * 1e6), method, params }),
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 140)}`)
  const json = JSON.parse(text)
  if (json.error) throw new Error(`RPC ${json.error.code}: ${json.error.message}`)
  return json.result
}

function formatEth(hexWei) {
  const wei = BigInt(hexWei)
  const whole = wei / 10n ** 18n
  const frac = ((wei % 10n ** 18n) * 10000n) / 10n ** 18n
  return `${whole}.${frac.toString().padStart(4, '0')}`
}

async function probeRpc() {
  const url = $('rpcUrlInput').value.trim()
  const log = $('rpcLog')
  setBadge('rpcBadge', 'warn', I18N[lang].checking)
  $('rpcChainId').textContent = '…'
  $('rpcBlock').textContent = '…'
  $('rpcLatency').textContent = '…'
  $('rpcBalance').textContent = '—'
  log.hidden = true

  const t0 = performance.now()
  try {
    const [chainHex, blockHex, gasHex] = await Promise.all([
      rpcCall(url, 'eth_chainId'),
      rpcCall(url, 'eth_blockNumber'),
      rpcCall(url, 'eth_gasPrice').catch(() => null),
    ])
    const ms = Math.round(performance.now() - t0)
    const chainId = parseInt(chainHex, 16)
    const blockNum = parseInt(blockHex, 16)
    $('rpcChainId').textContent = `${chainId} (${chainHex})`
    $('rpcBlock').textContent = blockNum.toLocaleString('en-US')
    $('rpcLatency').textContent = `${ms} ms`

    let balText = '—'
    if (connectedAddress) {
      const balHex = await rpcCall(url, 'eth_getBalance', [connectedAddress, 'latest']).catch(() => null)
      if (balHex) balText = `${formatEth(balHex)} native`
    }
    $('rpcBalance').textContent = balText
    setBadge('rpcBadge', 'ok', `${I18N[lang].online} · ${ms}ms`)
    log.hidden = false
    log.textContent = JSON.stringify({ endpoint: url, chainId, blockNumber: blockNum, gasPriceWei: gasHex ? BigInt(gasHex).toString() : null, latencyMs: ms }, null, 2)
  } catch (err) {
    const ms = Math.round(performance.now() - t0)
    $('rpcChainId').textContent = '—'
    $('rpcBlock').textContent = '—'
    $('rpcLatency').textContent = `${ms} ms`
    setBadge('rpcBadge', 'err', I18N[lang].offline)
    log.hidden = false
    log.textContent = JSON.stringify({
      endpoint: url,
      reachable: false,
      latencyMs: ms,
      error: err?.message || String(err),
      note: 'If OmegaPi tunnel is offline (e.g. Cloudflare 1033) or CORS-blocked, switch preset above to Sepolia or Polygon Amoy for immediate live testing.',
    }, null, 2)
  }
}

$('rpcPresets').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip')
  if (!btn) return
  $('rpcPresets').querySelectorAll('.chip').forEach((c) => c.classList.remove('active'))
  btn.classList.add('active')
  $('rpcUrlInput').value = btn.dataset.rpc
  probeRpc()
})
$('probeRpcBtn').addEventListener('click', probeRpc)

// --- 3. Live Dual-Key E2EE Sandbox (omega-e2ee-v1, pure WebCrypto in RAM) ---
const b64 = (u8) => btoa(String.fromCharCode(...u8))
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
const toHex = (u8) => '0x' + Array.from(u8, (b) => b.toString(16).padStart(2, '0')).join('')

let ramE2eeState = null

$('encryptBtn').addEventListener('click', async () => {
  const out = $('e2eeOut')
  try {
    const enc = new TextEncoder()
    // Isolated X25519 keypair in RAM (never reuses EVM secp256k1 signing key)
    const ownerPair = await crypto.subtle.generateKey({ name: 'X25519' }, true, ['deriveBits'])
    const ownerPubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', ownerPair.publicKey))

    const doc = {
      filename: $('docNameInput').value.trim() || 'untitled.txt',
      mimeType: 'text/plain',
      body: $('docBodyInput').value,
      createdAt: new Date().toISOString(),
    }

    const dekRaw = crypto.getRandomValues(new Uint8Array(32))
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const dekKey = await crypto.subtle.importKey('raw', dekRaw, 'AES-GCM', false, ['encrypt'])
    const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, tagLength: 128 }, dekKey, enc.encode(JSON.stringify(doc))))
    const ciphertext = sealed.slice(0, sealed.length - 16)
    const tag = sealed.slice(sealed.length - 16)

    // Ephemeral X25519 ECDH + HKDF-SHA256 + unique wrapIv
    const eph = await crypto.subtle.generateKey({ name: 'X25519' }, true, ['deriveBits'])
    const ephPubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey))
    const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'X25519', public: ownerPair.publicKey }, eph.privateKey, 256))
    const hkdfBase = await crypto.subtle.importKey('raw', shared, 'HKDF', false, ['deriveKey'])
    const kek = await crypto.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: ephPubRaw, info: enc.encode('OMEGA-E2EE-v1-wrap:owner') },
      hkdfBase,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt'],
    )
    const wrapIv = crypto.getRandomValues(new Uint8Array(12))
    const wrappedDek = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: wrapIv, tagLength: 128 }, kek, dekRaw))

    const envelope = {
      version: 'omega-e2ee-v1',
      cipher: 'AES-256-GCM',
      kex: 'X25519-HKDF-SHA256',
      iv: b64(iv),
      ciphertext: b64(ciphertext),
      tag: b64(tag),
      recipients: [
        {
          role: 'owner',
          address: connectedAddress || '0x0000000000000000000000000000000000000000',
          ephemeralPubKey: b64(ephPubRaw),
          wrapIv: b64(wrapIv),
          wrappedDek: b64(wrappedDek),
        },
      ],
    }
    const cipherHash = toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(JSON.stringify(envelope)))))
    ramE2eeState = { ownerPair, envelope, cipherHash }

    $('decryptBtn').disabled = false
    setBadge('e2eeBadge', 'ok', I18N[lang].e2eeLocked)
    out.hidden = false
    out.textContent = JSON.stringify({
      x25519PubKeyHex: toHex(ownerPubRaw),
      cipherHash,
      plaintextLeaked: JSON.stringify(envelope).includes(doc.filename),
      envelope,
    }, null, 2)
  } catch (err) {
    setBadge('e2eeBadge', 'err', 'WebCrypto X25519 Error')
    out.hidden = false
    out.textContent = err?.message || String(err)
  }
})

$('decryptBtn').addEventListener('click', async () => {
  if (!ramE2eeState) return
  const out = $('e2eeOut')
  try {
    const enc = new TextEncoder()
    const { ownerPair, envelope } = ramE2eeState
    const rec = envelope.recipients[0]
    const ephPubRaw = unb64(rec.ephemeralPubKey)
    const ephPub = await crypto.subtle.importKey('raw', ephPubRaw, { name: 'X25519' }, true, [])
    const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'X25519', public: ephPub }, ownerPair.privateKey, 256))
    const hkdfBase = await crypto.subtle.importKey('raw', shared, 'HKDF', false, ['deriveKey'])
    const kek = await crypto.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: ephPubRaw, info: enc.encode('OMEGA-E2EE-v1-wrap:owner') },
      hkdfBase,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt'],
    )
    const dekRaw = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(rec.wrapIv), tagLength: 128 }, kek, unb64(rec.wrappedDek)))
    const dekKey = await crypto.subtle.importKey('raw', dekRaw, 'AES-GCM', false, ['decrypt'])
    const ct = unb64(envelope.ciphertext)
    const tg = unb64(envelope.tag)
    const combined = new Uint8Array(ct.length + tg.length)
    combined.set(ct, 0)
    combined.set(tg, ct.length)
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(envelope.iv), tagLength: 128 }, dekKey, combined)
    const restored = JSON.parse(new TextDecoder().decode(plain))
    setBadge('e2eeBadge', 'ok', I18N[lang].e2eeVerified)
    out.hidden = false
    out.textContent = JSON.stringify({ verified: true, restoredDocument: restored }, null, 2)
  } catch (err) {
    setBadge('e2eeBadge', 'err', 'Decrypt Failed')
    out.hidden = false
    out.textContent = err?.message || String(err)
  }
})
