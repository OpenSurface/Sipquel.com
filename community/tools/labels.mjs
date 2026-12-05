// Display names and links shared by the tools and the website. Browser-safe.

export const BREWER_LABELS = {
  v60: 'V60', chemex: 'Chemex', kalita: 'Kalita Wave', origami: 'Origami', april: 'April', stagg: 'Stagg',
  melitta: 'Melitta', aeropress: 'AeroPress', french: 'French press', clever: 'Clever',
}
export const CATEGORY_LABELS = { espresso: 'Espresso', 'pour-over': 'Pour-over', immersion: 'Immersion' }
export const STEP_LABELS = {
  pour: 'Pour', bloom: 'Bloom', wait: 'Wait', swirl: 'Swirl', stir: 'Stir', steep: 'Steep', press: 'Press',
  remove: 'Lift', bypass: 'Dilute', plunger_in: 'Plunger in', cap: 'Cap', skim: 'Skim', settle: 'Settle', flip: 'Flip', cool: 'Cool',
}

export const REPO = 'OpenSurface/Sipquel.com'
export const REPO_URL = `https://github.com/${REPO}`
export const SITE_URL = 'https://sipquel.com'

export function brewerLabel(brewer) {
  if (typeof brewer !== 'string') return ''
  const key = Object.keys(BREWER_LABELS).find(k => brewer.startsWith(k))
  return key ? BREWER_LABELS[key] : brewer
}

export function clock(seconds) {
  const s = Math.max(0, Math.round(Number(seconds) || 0))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const trim = n => String(Math.round(n * 10) / 10)

/** Short summary values for cards. */
export function summary(r) {
  if (r.type === 'espresso') {
    return {
      method: r.profile ? r.profile : 'Espresso',
      amounts: `${trim(r.dose)} g → ${trim(r.yield)} g`,
      ratio: `1:${trim(r.yield / r.dose)}`,
      temp: r.temp !== undefined ? `${trim(r.temp)} °C` : 'Machine profile temperature',
      time: r.seconds ? `${trim(r.seconds)} s` : 'No time target',
    }
  }
  const total = r.water + (r.bypass || 0)
  const target = r.end && (r.end.target ?? r.end.at)
  return {
    method: brewerLabel(r.brewer),
    amounts: `${trim(r.dose)} g → ${trim(total)} g`,
    ratio: `1:${trim(total / r.dose)}`,
    temp: `${trim(r.temp)} °C`,
    time: target ? clock(target) : 'Until the last step',
  }
}

/** The issue form, prefilled, for a new submission or an edit of an existing recipe. */
export function submitUrl({ recipe, title } = {}) {
  const p = new URLSearchParams({ template: 'submit-recipe.yml', title: `Recipe: ${title || (recipe && recipe.name) || ''}` })
  if (recipe) p.set('recipe_json', JSON.stringify(recipe, null, 2))
  return `${REPO_URL}/issues/new?${p.toString()}`
}

export function reportUrl(recipe) {
  const p = new URLSearchParams({ template: 'report-recipe.yml', title: `Report: ${recipe.name}`, recipe_id: recipe.id })
  return `${REPO_URL}/issues/new?${p.toString()}`
}

export const issueUrl = n => `${REPO_URL}/issues/${n}`
