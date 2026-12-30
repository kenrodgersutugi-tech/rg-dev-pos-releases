const repo = 'kenrodgersutugi-tech/rg-dev-pos-releases'
export const releaseFeed = 'https://api.github.com/repos/' + repo + '/releases/latest'
const releasesUrl = 'https://github.com/' + repo + '/releases'
const guideUrl = 'https://rgdevs-nine.vercel.app/guides/rg-dev-pos-setup-guide.pdf'
const filename = version => 'RG-Dev-POS-Setup-' + version + '.exe'
const download = version => releasesUrl + '/download/v' + version + '/' + filename(version)

function makeRelease(version, publishedAt, sizeBytes, digest) {
  return {
    version, publishedAt, sizeBytes, digest, releasesUrl, guideUrl,
    fileName: filename(version),
    size: Math.round(sizeBytes / 1048576) + ' MB',
    downloadUrl: download(version),
    notesUrl: releasesUrl + '/tag/v' + version,
  }
}

// This verified installer is also available when the release API is blocked.
export const verified = makeRelease('1.16.1', '29 December 2026', 122933621,
  '502ec38a982414e4ec90b1e34baf48e99ec6abb6072c348310721462605f68cb')

const sortKey = version => version.split('.').map(n => n.padStart(6, '0')).join('.')

export function selectRelease(release) {
  const tag = release?.tag_name
  if (release?.draft !== false || release?.prerelease !== false ||
      typeof tag !== 'string' || !/^v(0|[1-9]\d{0,5})(\.(0|[1-9]\d{0,5})){2}$/.test(tag) ||
      !Array.isArray(release.assets)) return verified
  const version = tag.slice(1)
  if (sortKey(version) <= sortKey(verified.version)) return verified
  const matches = release.assets.filter(a => a?.name === filename(version))
  const asset = matches[0]
  if (matches.length !== 1 || asset.state !== 'uploaded' || asset.browser_download_url !== download(version) ||
      !Number.isSafeInteger(asset.size) || asset.size < 1048576 || !/^sha256:[0-9a-f]{64}$/.test(asset.digest) ||
      typeof release.published_at !== 'string' || !Number.isFinite(Date.parse(release.published_at))) return verified
  const date = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi', day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date(release.published_at))
  return makeRelease(version, date, asset.size, asset.digest.slice(7))
}

export async function latestRelease(signal) {
  try {
    const response = await fetch(releaseFeed, { credentials: 'omit', referrerPolicy: 'no-referrer', signal })
    return response.ok ? selectRelease(await response.json()) : verified
  } catch {
    return verified
  }
}
