// sipquel.com/studio: loads the newest published recipe studio module by hash
// (Sipquel docs/web/STUDIO.md section 7, site mode). The private repository's
// tools/studio_publish.py rewrites the two literals below with each module it
// publishes under /companion/<TAG>/; the module itself is never changed there.
const SH = 'sha384-Ln+OWlNJmzqYzk3WXp35AqgoOeKnkN/0ANE2rgGVZLbMzAp5dscmyK5TiFaG9B+T', SU = '/companion/2e7f8e5a53499b3a/studio.js';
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
