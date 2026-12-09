// sipquel.com/studio: loads the newest published recipe studio module by hash
// (Sipquel docs/web/STUDIO.md section 7, site mode). The private repository's
// tools/studio_publish.py rewrites the two literals below with each module it
// publishes under /companion/<TAG>/; the module itself is never changed there.
const SH = 'sha384-apU/HckdsqD2WmSvstQESpd/xdsd3/C0dIuFD0vNiYduy1UDQSIYJMdRauZRSMqq', SU = '/companion/6a953f1dc91db2a0/studio.js';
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
