// sipquel.com/studio: loads the newest published recipe studio module by hash
// (Sipquel docs/web/STUDIO.md section 7, site mode). The private repository's
// tools/studio_publish.py rewrites the two literals below with each module it
// publishes under /companion/<TAG>/; the module itself is never changed there.
const SH = 'sha384-0Q7ZD01j0n+R53wjiPFSgCs6r+F3+EDSrNMYEACL05sC47XrZ1gp4eRDjBOATebX', SU = '/companion/d10ed90f4d63d27f/studio.js';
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
// (read after the studio's own hashchange handler, which can put a draft's address back)
const route = () => setTimeout(() => { if (topanel) topanel.hidden = !/^#?\/?(drafts)?$/.test(location.hash) });
addEventListener('hashchange', route);
route();
const year = document.getElementById('sq-year');
if (year) year.textContent = String(new Date().getFullYear());
// On a phone the links sit behind a menu button and open under the bar.
const top = document.querySelector('.top'), menu = top?.querySelector('.menu');
if (menu) {
  const set = open => { top.toggleAttribute('data-open', open); menu.setAttribute('aria-expanded', String(open)) };
  menu.addEventListener('click', () => set(!top.hasAttribute('data-open')));
  top.querySelector('.nav')?.addEventListener('click', e => { if (e.target.closest('a')) set(false) });
  addEventListener('keydown', e => { if (e.key === 'Escape' && top.hasAttribute('data-open')) { set(false); menu.focus() } });
  addEventListener('pointerdown', e => { if (!top.contains(e.target)) set(false) });
}
