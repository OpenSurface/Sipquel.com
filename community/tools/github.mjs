// A small GitHub REST/GraphQL client on fetch, plus Markdown safety helpers.
// No dependencies. The token comes from GH_TOKEN (the workflow's GITHUB_TOKEN).

export function github({
  token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN,
  repo = process.env.GITHUB_REPOSITORY || 'OpenSurface/Sipquel.com',
  api = process.env.GITHUB_API_URL || 'https://api.github.com',
  fetchImpl = globalThis.fetch,
} = {}) {
  if (!/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(repo)) throw new Error('bad repository name')
  const [owner, name] = repo.split('/')
  const headers = {
    accept: 'application/vnd.github+json',
    'x-github-api-version': '2022-11-28',
    'user-agent': 'sipquel-community-tools',
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  }
  async function rest(method, path, body) {
    const res = await fetchImpl(api + path, {
      method, headers: body ? { ...headers, 'content-type': 'application/json' } : headers,
      body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(20000),
    })
    const text = await res.text()
    let data = null
    try { data = text ? JSON.parse(text) : null } catch { data = null }
    if (!res.ok) {
      const err = new Error(`GitHub ${method} ${path.split('?')[0]} answered ${res.status}`)
      err.status = res.status
      err.data = data
      throw err
    }
    return data
  }
  async function paged(path, { max = 10 } = {}) {
    const out = []
    for (let page = 1; page <= max; page++) {
      const sep = path.includes('?') ? '&' : '?'
      const batch = await rest('GET', `${path}${sep}per_page=100&page=${page}`)
      if (!Array.isArray(batch)) break
      out.push(...batch)
      if (batch.length < 100) break
    }
    return out
  }
  async function graphql(query, variables) {
    const data = await rest('POST', '/graphql', { query, variables })
    if (data && data.errors && data.errors.length) throw new Error('GitHub GraphQL error')
    return data.data
  }
  return { owner, name, repo, rest, paged, graphql }
}

// Text from contributors goes into bot-written Markdown only through this:
// an inline code span, so @mentions, #links, autolinks and Markdown do nothing.
export function code(value, max = 80) {
  let s = String(value ?? '').replace(/[`\r\n\t|]/g, ' ').replace(/\s+/g, ' ').trim()
  if ([...s].length > max) s = [...s].slice(0, max - 1).join('') + '…'
  return s ? '`' + s + '`' : '`-`'
}

// Bot-owned comments are found again by an HTML marker and edited in place.
export async function upsertComment(gh, issue, marker, body) {
  const comments = await gh.paged(`/repos/${gh.repo}/issues/${issue}/comments`, { max: 5 })
  const mine = comments.find(c => c.user && c.user.login === 'github-actions[bot]' && typeof c.body === 'string' && c.body.includes(marker))
  const text = `${marker}\n${body}`
  if (mine) return gh.rest('PATCH', `/repos/${gh.repo}/issues/comments/${mine.id}`, { body: text })
  return gh.rest('POST', `/repos/${gh.repo}/issues/${issue}/comments`, { body: text })
}

export async function tryLabel(gh, issue, op, label) {
  try {
    if (op === 'add') await gh.rest('POST', `/repos/${gh.repo}/issues/${issue}/labels`, { labels: [label] })
    else await gh.rest('DELETE', `/repos/${gh.repo}/issues/${issue}/labels/${encodeURIComponent(label)}`)
  } catch (e) {
    if (e.status !== 404) console.log(`label ${op} ${label} on #${issue} failed: ${e.message}`)
  }
}

export function setOutput(name, value) {
  const file = process.env.GITHUB_OUTPUT
  if (!/^[a-z_]+$/.test(name) || /[\r\n]/.test(String(value))) throw new Error('unsafe step output')
  if (file) return import('node:fs').then(fs => fs.appendFileSync(file, `${name}=${value}\n`))
  console.log(`output ${name}=${value}`)
}

export const sleep = ms => new Promise(r => setTimeout(r, ms))
