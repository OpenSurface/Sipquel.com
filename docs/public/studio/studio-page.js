// sipquel.com/studio: loads the newest published recipe studio module by hash
// (Sipquel docs/web/STUDIO.md section 7, site mode). The private repository's
// tools/studio_publish.py rewrites the two literals below with each module it
// publishes under /companion/<TAG>/; the module itself is never changed there.
const SH = 'sha384-1dcP43QwHxtJ+A658Ldm63xQJBbUwFa7ClXbWiobx2UaquiV5REi6M6k+4nW4f7x', SU = '/companion/d5d70fe374301f1b/studio.js';
const mount = document.getElementById('sq-studio');
const fail = () => {
  if (mount.dataset.studio !== 'loading') return;
  mount.dataset.studio = 'failed';
  mount.replaceChildren();
  document.getElementById('sq-fail').hidden = false;
};
mount.dataset.studio = 'loading';
const timer = setTimeout(fail, 10000);
const done = () => { clearTimeout(timer); fail() };   // a module that ran leaves the mount 'ready'
document.head.append(Object.assign(document.createElement('script'), {type: 'module', crossOrigin: 'anonymous', integrity: SH, src: SU, onerror: done, onload: done}));
const year = document.getElementById('sq-year');
if (year) year.textContent = String(new Date().getFullYear());
// On a phone the links scroll sideways under a fade; the fade goes once the
// last link is in view.
const nav = document.querySelector('.top .nav');
if (nav) {
  const edge = () => nav.toggleAttribute('data-end', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2);
  nav.addEventListener('scroll', edge, {passive: true});
  addEventListener('resize', edge);
  edge();
}
