import { formatIssues, parseDocument, type TakeSixDocument } from '@takesix/core'
import { readDocumentFromHash } from '@takesix/react'

// Where the view page takes its diagram from: the URL fragment
// (#takesix=..., as the editor's links carry it; never sent to a server) or
// ?src=<url> of a public .takesix.json file, fetched by the browser.

export type Loaded =
  // `baseUrl`: where the file came from; its relative videos and pictures load from there
  | { ok: true; document: TakeSixDocument; baseUrl?: string }
  | { ok: false; message: string }

export const NO_DIAGRAM =
  'No diagram in this link. Open a diagram with ?src=<URL of a .takesix.json file>, ' +
  'or copy a view link from the TakeSix editor (Save → View link). See takesix.vapnik.de/embed/'

/**
 * A GitHub file page (github.com/<owner>/<repo>/blob/<ref>/<path>) turned into
 * its raw file, which GitHub serves to other sites (CORS). Other URLs as they are.
 */
export function rawUrl(src: string): string {
  const m = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/.exec(src)
  return m ? `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}` : src
}

function check(data: unknown, name: string): Loaded {
  const result = parseDocument(data)
  return result.ok
    ? { ok: true, document: result.document }
    : { ok: false, message: `${name} is not a valid TakeSix document:\n${formatIssues(result.issues)}` }
}

async function fromUrl(src: string): Promise<Loaded> {
  let url: URL
  try {
    url = new URL(rawUrl(src), window.location.href)
  } catch {
    return { ok: false, message: `"${src}" is not a URL.` }
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    return { ok: false, message: `Only http(s) links can be opened, not ${url.protocol}` }
  }
  let response: Response
  try {
    response = await fetch(url, { credentials: 'omit' })
  } catch {
    return {
      ok: false,
      message: `Could not load ${url.href}: the server did not answer, or it does not let other sites read the file (CORS). ` +
        'Raw files on GitHub and gists work.',
    }
  }
  if (!response.ok) {
    return { ok: false, message: `Could not load ${url.href}: the server answered ${response.status} ${response.statusText}`.trim() }
  }
  const text = await response.text()
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch (e) {
    return { ok: false, message: `${url.href} is not JSON: ${(e as Error).message}` }
  }
  const loaded = check(data, url.href)
  // After a redirect the media are next to the file that was really read
  return loaded.ok ? { ...loaded, baseUrl: response.url || url.href } : loaded
}

/** The diagram the page's URL points at. */
export async function loadFromLocation(location: Location): Promise<Loaded> {
  if (new URLSearchParams(location.hash.replace(/^#/, '')).has('takesix')) {
    let data: unknown
    try {
      data = await readDocumentFromHash(location.hash)
    } catch {
      return { ok: false, message: 'The link is damaged: the diagram in it could not be read.' }
    }
    return check(data, 'The linked diagram')
  }
  const src = new URLSearchParams(location.search).get('src')
  return src ? fromUrl(src) : { ok: false, message: NO_DIAGRAM }
}
