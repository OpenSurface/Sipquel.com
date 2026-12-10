// sipquel.com/studio: loads the newest published recipe studio module by hash
// (Sipquel docs/web/STUDIO.md section 7, site mode). The private repository's
// tools/studio_publish.py rewrites the two literals below with each module it
// publishes under /companion/<TAG>/; the module itself is never changed there.
const SH = 'sha384-eSM6oUVuGxmT3rJ6HggsCGIXgZqzS6zCtnZkOu0BZDBqoVSqJDtCVbfZz5yZjOTT', SU = '/companion/79233aa1456e1b19/studio.js';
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
// The page's own section about opening a draft on the panel belongs to the
// library, not to the editor below the header.
const topanel = document.getElementById('sq-topanel');
const route = () => { if (topanel) topanel.hidden = !/^#?\/?(drafts)?$/.test(location.hash) };
addEventListener('hashchange', route);
route();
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
