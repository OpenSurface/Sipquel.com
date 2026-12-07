// The project's recipes follow named people's published methods: they are
// credited "after" that person, never as if that person shared them here.
export function credit(r) {
  if (!r || !r.author) return ''
  if (r.author === 'Sipquel' || /^after /i.test(r.author)) return r.author === 'Sipquel' ? 'A Sipquel recipe' : r.author
  return r.submittedById === 0 ? `after ${r.author}` : `by ${r.author}`
}
