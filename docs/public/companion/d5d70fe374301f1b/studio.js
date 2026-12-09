// SIPQUEL Recipe Studio. Built by studio/build.mjs from studio/src; do not edit.
// One self-contained module, loaded by hash (docs/web/STUDIO.md).
const __css = ".sqs{--sq-gap:16px;display:block;color:var(--ink);font-family:var(--f,system-ui,sans-serif);padding-bottom:24px}.sqs *{box-sizing:border-box}.sqs .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.sqs .hdr{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px 16px;margin:4px 0 16px}.sqs .ttl{flex:1 1 280px;min-width:0}.sqs .bk{display:inline-block;color:var(--acci);font-weight:600;font-size:14px;text-decoration:none;margin-bottom:6px;padding:6px 0}.sqs .bk:hover{text-decoration:underline}.sqs .h1{font-size:28px;line-height:1.15;font-weight:700;letter-spacing:-.01em;margin:0;overflow-wrap:anywhere}.sqs .h1:focus{outline:none}.sqs .sub{margin:4px 0 0;color:var(--ink3);font-size:14px}.sqs .acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.sqs .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:var(--r-m);border:0;background:var(--s2);color:var(--ink);font:inherit;font-size:15px;font-weight:600;cursor:pointer;text-decoration:none;transition:background var(--d1,.14s),opacity var(--d1,.14s)}.sqs .btn:hover{background:var(--s3)}.sqs .btn.p{background:var(--acc);color:var(--onacc)}.sqs .btn.p:hover{background:var(--acch)}.sqs .btn.o{background:transparent;box-shadow:inset 0 0 0 1.5px var(--line2)}.sqs .btn.o:hover{background:var(--accs)}.sqs .btn.g{background:transparent;color:var(--acci)}.sqs .btn.g:hover{background:var(--accs)}.sqs .btn.d{color:var(--crit)}.sqs .btn.sm{min-height:36px;padding:0 12px;font-size:14px}.sqs .btn.icon{width:36px;padding:0;font-size:20px}.sqs .btn:disabled{opacity:.45;cursor:default;background:var(--s2);color:var(--ink3)}.sqs .btn.g:disabled,.sqs .btn.o:disabled{background:transparent}.sqs .btn[aria-busy=true]{opacity:.7;cursor:progress}.sqs :focus-visible{outline:2px solid var(--acci);outline-offset:2px}.sqs .card{background:var(--s1);border-radius:var(--r-l);box-shadow:var(--edge),var(--shadow);padding:18px 20px;min-width:0}.sqs .ch{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;margin-bottom:12px}.sqs .ch h2{font-size:17px;font-weight:700;margin:0}.sqs h3{font-size:15px;font-weight:700;margin:16px 0 8px}.sqs .sp{flex:1}.sqs .meta{color:var(--ink3);font-size:13px;margin:4px 0}.sqs .meta.over,.sqs .cnt.over{color:var(--crit);font-weight:600}.sqs .hint{color:var(--ink3);font-size:13px;margin:6px 0 0}.sqs .err{color:var(--crit);font-size:13px;font-weight:600;margin:6px 0 0}.sqs .warnline{color:var(--warn);font-size:13px;margin:8px 0 0}.sqs .cols{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(330px,1fr);gap:var(--sq-gap);align-items:start}.sqs .col{display:grid;gap:var(--sq-gap);min-width:0}.sqs .col.stick{position:sticky;top:12px}@media (max-width:1099px){.sqs .cols{grid-template-columns:minmax(0,1fr)}.sqs .col.stick{position:static}}.sqs .notes{display:grid;gap:8px;margin-bottom:var(--sq-gap)}.sqs .banner{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:var(--r-m);background:var(--accs);color:var(--ink);font-size:14px}.sqs .banner.good{background:var(--goods)}.sqs .banner.warn{background:var(--warns)}.sqs .banner.bad{background:var(--crits);color:var(--ink)}.sqs .banner .grow{flex:1}.sqs .fld{display:grid;gap:4px;margin:10px 0;min-width:0;align-content:start}.sqs .fld>label,.sqs .lbl{font-size:13px;font-weight:600;color:var(--ink2);display:flex;align-items:baseline;gap:8px}.sqs .cnt{margin-left:auto;font-weight:500;color:var(--ink3);font-size:12px}.sqs .in{width:100%;min-height:44px;padding:8px 12px;border-radius:var(--r-s);border:1.5px solid var(--line2);background:var(--bg);color:var(--ink);font:inherit;font-size:15px}.sqs textarea.in{resize:vertical;min-height:72px;line-height:1.4}.sqs .in:focus{border-color:var(--acc);outline:none;box-shadow:0 0 0 3px var(--accs)}.sqs .in[aria-invalid=true]{border-color:var(--crit)}.sqs .inu,.sqs .stp{display:flex;align-items:center;gap:6px}.sqs .inu .in,.sqs .stp .in{flex:1;min-width:0}.sqs .stp .in{text-align:center}.sqs .unit{color:var(--ink3);font-size:13px;min-width:20px}.sqs .sb{width:44px;height:44px;flex:none;border-radius:var(--r-s);border:0;background:var(--s2);color:var(--ink);font:inherit;font-size:20px;cursor:pointer}.sqs .sb:hover{background:var(--s3)}.sqs .grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.sqs .grid3,.sqs .calc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px}.sqs .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.sqs .row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0}.sqs .rowf{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:0 10px;align-items:end}.sqs .rowf>.btn{margin-bottom:10px}.sqs .seg{display:inline-flex;flex-wrap:wrap;gap:4px;padding:4px;border-radius:var(--r-m);background:var(--s2)}.sqs .seg button{min-height:36px;padding:0 12px;border:0;border-radius:calc(var(--r-m) - 4px);background:transparent;color:var(--ink2);font:inherit;font-size:14px;font-weight:600;cursor:pointer}.sqs .seg button[aria-checked=true]{background:var(--s1);color:var(--ink);box-shadow:var(--edge),var(--shadow)}.sqs .tog{display:inline-flex;align-items:center;gap:6px;font-size:14px;color:var(--ink2);min-height:36px}.sqs .tog input{width:18px;height:18px;accent-color:var(--acc)}.sqs .fs{border:0;border-top:1px solid var(--line);margin:16px 0 0;padding:8px 0 0}.sqs .fs legend{font-size:15px;font-weight:700;padding:8px 0 0}.sqs .chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.sqs .chip{display:inline-flex;align-items:center;gap:4px;min-height:32px;padding:0 4px 0 12px;border-radius:999px;background:var(--accs);color:var(--ink);font-size:14px}.sqs .cmc .chip{padding:0 12px}.sqs .chip.bad{background:var(--crits)}.sqs .chip .x{width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:var(--ink2);font-size:18px;cursor:pointer}.sqs .chip .x:hover{background:var(--s3)}.sqs .say{color:var(--ink2);font-size:14px;margin:4px 0 0}.sqs ul.say{padding-left:18px}.sqs .say .by{color:var(--ink3)}.sqs .adj{border-bottom:1px dashed var(--line);padding-bottom:8px;margin-bottom:8px}.sqs .radios{display:grid;gap:6px}.sqs .opt{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:var(--r-m);background:var(--bg);cursor:pointer;box-shadow:inset 0 0 0 1.5px transparent}.sqs .opt.on{box-shadow:inset 0 0 0 1.5px var(--acc);background:var(--accs)}.sqs .opt input{width:18px;height:18px;margin:2px 0 0;accent-color:var(--acc);flex:none}.sqs .opt .t{display:block;font-weight:600;font-size:15px}.sqs .opt .s{display:block;color:var(--ink3);font-size:13px}.sqs .fresh{margin:10px 0 4px}.sqs .fresh .ft{position:relative;display:flex;height:10px;border-radius:5px;overflow:hidden;background:var(--s2)}.sqs .fresh .ft i{display:block;height:100%}.sqs .fresh .f0{background:var(--bandn)}.sqs .fresh .f1{background:var(--good)}.sqs .fresh .f2{background:var(--s3)}.sqs .fresh .ft b{position:absolute;top:-3px;width:4px;height:16px;margin-left:-2px;border-radius:2px;background:var(--ink)}.sqs .fresh .rw{position:relative;height:8px;margin-top:4px}.sqs .fresh .rw span{position:absolute;top:0;height:6px;border-radius:3px;background:var(--acc)}.sqs .fresh .fl{display:flex;justify-content:space-between;color:var(--ink3);font-size:12px;margin-top:2px}.sqs .plot,.sqs .lane{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none}.sqs .lane{margin-top:4px}.sqs .plot .g,.sqs .lane .g{stroke:var(--grid);stroke-width:1}.sqs .ax{fill:var(--ink3);font-size:11px;font-variant-numeric:tabular-nums}.sqs .ax.bl{fill:var(--acci);font-weight:600}.sqs .ax.gt{fill:var(--ink3)}.sqs .gl{stroke:var(--line2);stroke-dasharray:3 4}.sqs .band{fill:var(--band)}.sqs .tgt{stroke:var(--acci);stroke-width:1.5;stroke-dasharray:5 4}.sqs path.plan{fill:none;stroke:var(--acc);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}.sqs .bypass{fill:none;stroke:var(--acci);stroke-width:2.5;stroke-dasharray:2 4;stroke-linecap:round}.sqs .tol{stroke:var(--bande);stroke-width:6;stroke-linecap:round;opacity:.7}.sqs .hd{cursor:grab;outline:none}.sqs .hd .hit{fill:transparent}.sqs .hd .dot{fill:var(--s1);stroke:var(--acc);stroke-width:3}.sqs .hd.bp .dot{stroke:var(--acci);stroke-dasharray:3 2}.sqs .hd.on .dot{fill:var(--acc)}.sqs .hd:hover .dot,.sqs .hd:focus-visible .dot{stroke-width:4;r:8}.sqs .hd:focus-visible .hit{stroke:var(--acci);stroke-width:2;fill:var(--accs)}.sqs .hd.win .grip{fill:var(--acci)}.sqs .hd.win .tgrip{fill:var(--acci)}.sqs .hd.win:focus-visible .hit{fill:var(--accs);stroke:var(--acci)}.sqs .bar{cursor:grab;outline:none}.sqs .bar .hit{fill:transparent}.sqs .bar .body{fill:var(--s2);stroke:var(--line2);stroke-width:1}.sqs .bar.w .body{fill:var(--accs);stroke:var(--bande)}.sqs .bar.bp .body{stroke-dasharray:3 2}.sqs .bar.on .body{fill:var(--acc);stroke:var(--acc)}.sqs .bar.lap .body{stroke:var(--warn);stroke-width:2}.sqs .bar .bt{fill:var(--ink);font-size:12px;font-weight:600;pointer-events:none}.sqs .bar.on .bt{fill:var(--onacc)}.sqs .bar .bto{fill:var(--ink)}.sqs .bar.on .bto{fill:var(--acci)}.sqs .bar .bld{stroke:var(--line2);stroke-width:1}.sqs .bar.on .bld{stroke:var(--acci)}.sqs .bar:focus-visible .body{stroke:var(--ink);stroke-width:2}.sqs .edge{cursor:ew-resize;outline:none}.sqs .edge .hit{fill:transparent}.sqs .edge .grip{fill:var(--ink)}.sqs .edge:focus-visible .hit{fill:var(--accs);stroke:var(--acci)}.sqs .sqro{margin:8px 0 0;min-height:20px;font-size:14px;font-weight:600;color:var(--ink2);font-variant-numeric:tabular-nums}.sqs .step{border-top:1px solid var(--line);margin-top:14px;padding-top:8px}.sqs .snav{display:flex;align-items:center;gap:8px}.sqs .snav h3{flex:1;margin:8px 0;text-align:center}.sqs .tbl{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}.sqs .tbl th,.sqs .tbl td{text-align:left;padding:8px 6px;border-bottom:1px solid var(--line)}.sqs .tbl th{color:var(--ink3);font-size:12px;font-weight:600}.sqs .cmc{border-radius:var(--r-m);background:var(--bg);padding:14px 16px;margin:8px 0 12px}.sqs .cmc .t{font-weight:700;font-size:16px;overflow-wrap:anywhere}.sqs .cmc .s{color:var(--ink3);font-size:13px}.sqs .cmc .nums{font-size:14px;margin:6px 0;font-variant-numeric:tabular-nums}.sqs .cmc .d{font-size:14px;margin:6px 0;color:var(--ink2);overflow-wrap:anywhere}.sqs .tabs{position:sticky;top:var(--sq-top,0px);z-index:2;display:flex;gap:4px;padding:6px;margin:0 0 12px;border-radius:var(--r-m);background:var(--glass,var(--s1));backdrop-filter:blur(12px);box-shadow:var(--edge)}.sqs .tabs button{flex:1;min-height:40px;border:0;border-radius:calc(var(--r-m) - 4px);background:transparent;color:var(--ink2);font:inherit;font-size:14px;font-weight:600;cursor:pointer}.sqs .tabs button[aria-selected=true]{background:var(--acc);color:var(--onacc)}.sqs .tabs button.bad::after{content:\"\";display:inline-block;width:7px;height:7px;margin-left:5px;border-radius:50%;background:var(--crit);vertical-align:middle}.sqs .tabs button[aria-selected=true].bad::after{background:var(--onacc)}.sqs .foot{position:sticky;bottom:calc(var(--tabs,0px) + env(safe-area-inset-bottom,0px) + 8px);z-index:3;display:flex;align-items:center;gap:8px;margin-top:12px;padding:10px;border-radius:var(--r-l);background:var(--glass,var(--s1));backdrop-filter:blur(12px);box-shadow:var(--shadow)}.sqs .foot .sum{flex:1;font-size:13px;color:var(--ink2);font-variant-numeric:tabular-nums}.sqs .dlg{max-width:min(560px,calc(100vw - 32px));width:100%;border:0;border-radius:var(--r-l);padding:22px;background:var(--s1);color:var(--ink);box-shadow:var(--shadow)}.sqs .dlg::backdrop{background:var(--scrim)}.sqs .dlg h2{margin:0 0 6px;font-size:19px}.sqs .dlg .acts{justify-content:flex-end;margin-top:16px}.sqs .diff{margin:10px 0 0;padding-left:20px;max-height:50vh;overflow:auto;font-size:14px;line-height:1.5}.sqs .dl{list-style:none;margin:0;padding:0}.sqs .dl li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding:10px 0;border-bottom:1px solid var(--line)}.sqs .dl li a{font-weight:600;color:var(--acci);text-decoration:none;min-height:24px}.sqs .dl li a:hover{text-decoration:underline}.sqs .dl li .meta{flex:1}.sqs .skel{min-height:200px}@media (max-width:760px){.sqs .h1{font-size:23px}.sqs .card{padding:14px 14px;border-radius:var(--r-m)}.sqs .grid3{grid-template-columns:minmax(0,1fr)}.sqs .calc{grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px}.sqs .grid2{grid-template-columns:minmax(0,1fr)}.sqs .rowf{grid-template-columns:minmax(0,1fr)}.sqs .acts .btn.sm{min-height:36px}}@media (prefers-reduced-motion:reduce){.sqs *{transition:none!important}}";
const __vectors = {"schema":"sipquel-recipe-about-vectors/1","contract":"docs/web/API_CONTRACT.md section 16 (aboutV1 and its routes)","howToRun":"For each case take the request body (text, or hex when it is not UTF-8), run the about-route check for `kind`, and compare with `expect`: status, reason, and for 400 the rule and field; for 200 the canonical aboutV1 text and aboutRev. A store, built-in, rev, editor or room outcome is never in a vector.","limits":{"bodyMax":1536,"aboutMax":1024,"depthMax":6,"idMax":{"pour":31,"espresso":13}},"glyphs":{"ranges":[[32,63],[65,126],[160,172],[174,382]],"singles":[8211,8217,8220,8221,8230,8250,8594,8722,916],"note":"Code points the panel fonts draw (tools/gen_fonts.py TEXT range), as sipquel_community.cpp glyph(). U+0040 @ is outside the set and has its own rule, at. U+00AD (a soft hyphen, which the fonts draw as a visible hyphen) and U+017F (long s, which the fonts do not have) are outside the set."},"enums":{"if":["sour","bitter","weak","strong","fast","slow","astringent"],"do":["finer","coarser","hotter","cooler","moreDose","lessDose","longerRatio","shorterRatio"],"roast":["light","medium","dark"]},"sentences":{"if":{"sour":"it tastes sour","bitter":"it tastes bitter","weak":"it tastes weak","strong":"it tastes strong","fast":"it runs fast","slow":"it runs slow","astringent":"it tastes dry or astringent"},"do":{"finer":"grind finer","coarser":"grind coarser","hotter":"use hotter water","cooler":"use cooler water","moreDose":"use more coffee","lessDose":"use less coffee","longerRatio":"use a longer ratio","shorterRatio":"use a shorter ratio"},"rule":"If {if}, {do}.","review":"The recipe says: if {if}, {do}.","authorNote":"From the author: {note}","examples":{"sour+finer":"If it tastes sour, grind finer.","fast+finer review":"The recipe says: if it runs fast, grind finer."}},"schemaTable":[{"key":"notes","type":"text","max":200},{"key":"flavour","type":"list","max":6,"item":{"type":"text","max":23},"unique":"value"},{"key":"coffee","type":"object","fields":[{"key":"name","type":"text","max":39},{"key":"roaster","type":"text","max":27},{"key":"origin","type":"text","max":27},{"key":"process","type":"text","max":63},{"key":"variety","type":"text","max":63},{"key":"roast","type":"enum","values":["light","medium","dark"]}]},{"key":"water","type":"object","fields":[{"key":"name","type":"text","max":23},{"key":"tds","type":"int","min":0,"max":1000},{"key":"gh","type":"int","min":0,"max":500},{"key":"kh","type":"int","min":0,"max":500}]},{"key":"filter","type":"text","max":23,"kinds":["pour"]},{"key":"brewer","type":"text","max":23,"kinds":["pour"]},{"key":"targetTds","type":"pair","min":1,"max":2500},{"key":"targetEy","type":"pair","min":1,"max":300},{"key":"restDays","type":"pair","min":0,"max":120},{"key":"grinders","type":"list","max":3,"unique":"name","item":{"type":"object","fields":[{"key":"name","type":"text","max":23,"required":true},{"key":"setting","type":"text","max":15,"required":true}]}},{"key":"adjust","type":"list","max":6,"unique":"if+do","item":{"type":"object","fields":[{"key":"if","type":"enum","values":["sour","bitter","weak","strong","fast","slow","astringent"],"required":true},{"key":"do","type":"enum","values":["finer","coarser","hotter","cooler","moreDose","lessDose","longerRatio","shorterRatio"],"required":true},{"key":"note","type":"text","max":63}]}},{"key":"difficulty","type":"int","min":1,"max":3}],"rules":["utf8","json","depth","key_escape","duplicate_key","type","required","unknown_key","empty","too_long","padding","at","glyph","link","range","whole","order","count","enum","duplicate","not_for_kind","format"],"aboutRevOfNull":"77074ba4"};
// ---- about.js
const __about = (() => {
// aboutV1: the recipe's About block (docs/web/API_CONTRACT.md section 16).
// Table-driven from tools/recipe_about/vectors.json (limits, glyph set,
// enums, sentences, schema table): the build inlines that data without its
// cases, and studio/test runs every case of the same file against checkBody.
const ABOUT = __vectors;

const ABOUT_DATA = ABOUT;
const LIM = ABOUT.limits, GLY = ABOUT.glyphs, TABLE = ABOUT.schemaTable;
const ABOUT_NULL_REV = ABOUT.aboutRevOfNull;
const enc = new TextEncoder();
const utf8Len = s => enc.encode(s).length;

class Refusal extends Error {
  constructor(status, reason, rule, field) { super(rule || reason); this.out = {status, reason}; if (rule != null) Object.assign(this.out, {rule, field}) }
}
const bad = (rule, field = '') => { throw new Refusal(400, 'invalid', rule, field) };

// ---- strict RFC 8259 scan (16.4 step 3): json, utf8 (lone surrogate escapes), depth, key_escape, duplicate_key.
// Returns the keys as written ({k: keys, c: Map key -> child} for an object, {a: children} for an array, null for
// a value): JSON.parse lists digit keys first, the panel's ArduinoJson walks them in written order.
const HEX4 = /^[0-9A-Fa-f]{4}$/, NUM = /-?(0|[1-9][0-9]*)(\.[0-9]+)?([eE][+-]?[0-9]+)?/y;
function strictJson(s) {
  let i = 0, depth = 0;
  const ws = () => { while (i < s.length && ' \t\n\r'.includes(s[i])) i++ };
  const enter = () => { if (++depth > LIM.depthMax) bad('depth'); i++ };
  const str = () => {
    i++;
    let high = false;
    for (;;) {
      if (i >= s.length) bad('json');
      const c = s[i], u = c === '\\' && s[i + 1] === 'u' && HEX4.test(s.slice(i + 2, i + 6)) ? parseInt(s.slice(i + 2, i + 6), 16) : null;
      if (high && !(u != null && u >= 0xDC00 && u <= 0xDFFF)) bad('utf8');
      if (!high && u != null && u >= 0xDC00 && u <= 0xDFFF) bad('utf8');
      high = u != null && u >= 0xD800 && u <= 0xDBFF;
      if (c === '"') { i++; return }
      if (c.charCodeAt(0) < 0x20) bad('json');
      if (c === '\\') {
        const e = s[i + 1];
        if (e && '"\\/bfnrt'.includes(e)) i += 2; else if (u != null) i += 6; else bad('json');
      } else i++;
    }
  };
  const value = () => {
    ws();
    const c = s[i];
    if (c === '{') {
      enter(); const keys = new Set(), o = {k: [], c: new Map()}; ws();
      if (s[i] === '}') { i++; depth--; return o }
      for (;;) {
        ws(); if (s[i] !== '"') bad('json');
        const a = i + 1; str(); const raw = s.slice(a, i - 1);
        if (raw.includes('\\')) bad('key_escape', raw);
        if (keys.has(raw)) bad('duplicate_key', raw);
        keys.add(raw); o.k.push(raw); ws();
        if (s[i] !== ':') bad('json');
        i++; o.c.set(raw, value()); ws();
        const d = s[i++];
        if (d === '}') { depth--; return o }
        if (d !== ',') bad('json');
      }
    }
    if (c === '[') {
      enter(); ws(); const o = {a: []};
      if (s[i] === ']') { i++; depth--; return o }
      for (;;) { o.a.push(value()); ws(); const d = s[i++]; if (d === ']') { depth--; return o } if (d !== ',') bad('json') }
    }
    if (c === '"') { str(); return null }
    if (c === '-' || (c >= '0' && c <= '9')) { NUM.lastIndex = i; const m = NUM.exec(s); if (!m || !m[0] || m[0] === '-') bad('json'); i += m[0].length; return null }
    for (const lit of ['true', 'false', 'null']) if (s.startsWith(lit, i)) { i += lit.length; return null }
    bad('json');
  };
  const top = value(); ws();
  if (i !== s.length) bad('json');
  return top;
}

// ---- text rules (sipquel_community_text_ok, rules named apart)
const glyphOk = c => GLY.ranges.some(([a, b]) => c >= a && c <= b) || GLY.singles.includes(c);
const alnum = b => ((b | 0x20) >= 0x61 && (b | 0x20) <= 0x7a) || (b >= 0x30 && b <= 0x39);
function isLink(b) {
  const n = b.length, low = b.map(x => x >= 0x41 && x <= 0x5a ? x | 0x20 : x);
  const at = (i, w) => w.split('').every((ch, k) => low[i + k] === ch.charCodeAt(0));
  for (let i = 0; i < n; i++) {
    if (i + 4 <= n && (at(i, 'http') || at(i, 'www.'))) return true;
    if (b[i] === 0x2e && i && alnum(b[i - 1])) {
      let letters = false, j = i;
      while (j > 0 && (alnum(b[j - 1]) || b[j - 1] === 0x2d)) { letters ||= !(b[j - 1] >= 0x30 && b[j - 1] <= 0x39); j-- }
      let k = i + 1;
      while (k < n && low[k] >= 0x61 && low[k] <= 0x7a) k++;
      if (letters && k - i - 1 >= 2 && k - i - 1 <= 6 && (k === n || !alnum(b[k]))) return true;
    }
  }
  return false;
}
// The first rule a text breaks, or null. Exported for the recipe's own text checks.
function textRule(v, max) {
  if (typeof v !== 'string') return 'type';
  const b = [...enc.encode(v)];
  if (b.length > max) return 'too_long';
  if (!b.length) return 'empty';
  if (b[0] === 0x20 || b[b.length - 1] === 0x20) return 'padding';
  for (const ch of v) { const c = ch.codePointAt(0); if (c === 0x40) return 'at'; if (!glyphOk(c)) return 'glyph' }
  return isLink(b) ? 'link' : null;
}
const isNum = v => typeof v === 'number';
function integer(v, lo, hi, path, f) {
  if (!isNum(v)) return f('type', path);
  if (!Number.isFinite(v) || v < lo || v > hi) return f('range', path);
  if (!Number.isInteger(v)) return f('whole', path);
  return v === 0 ? 0 : v;
}
const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
function field(d, v, path, kind, f, o) {
  switch (d.type) {
    case 'text': { const r = textRule(v, d.max); return r ? f(r, path) : v }
    case 'int': return integer(v, d.min, d.max, path, f);
    case 'enum': return typeof v !== 'string' ? f('type', path) : d.values.includes(v) ? v : f('enum', path);
    case 'pair': {
      if (!Array.isArray(v)) return f('type', path);
      if (v.length !== 2) return f('count', path);
      const out = v.map((x, i) => integer(x, d.min, d.max, `${path}[${i}]`, f));
      if (out.some(x => x === undefined)) return;
      return out[0] > out[1] ? f('order', path) : out;
    }
    case 'object': return obj(v, d.fields, path, kind, f, o);
    case 'list': {
      if (!Array.isArray(v)) return f('type', path);
      if (!v.length) return f('empty', path);
      if (v.length > d.max) return f('count', path);
      const out = [], seen = [];
      v.forEach((x, i) => {
        const p = `${path}[${i}]`, y = field(d.item, x, p, kind, f, o?.a?.[i]);
        if (y === undefined) return;
        const key = d.unique === 'value' ? y : d.unique === 'name' ? y.name : y.if + '\u0000' + y.do;
        if (key !== undefined && seen.includes(key)) return f('duplicate', p);
        seen.push(key); out.push(y);
      });
      return out.length === v.length ? out : undefined;
    }
  }
  throw new Error('schema type ' + d.type);
}
// o: the written key order from strictJson, when the block came from request text.
function obj(v, fields, path, kind, f, o) {
  if (!isObj(v)) return f('type', path);
  const names = fields.map(x => x.key), at = k => (path ? path + '.' : '') + k;
  for (const k of o?.k || Object.keys(v)) if (!names.includes(k)) return f('unknown_key', at(k));
  if (!Object.keys(v).length) return f('empty', path);
  const out = {};
  let ok = true;
  for (const d of fields) {
    const p = at(d.key);
    if (!(d.key in v)) { if (d.required) { f('required', p); ok = false } continue }
    if (d.kinds && !d.kinds.includes(kind)) { f('not_for_kind', p); ok = false; continue }
    if (v[d.key] === null) { f('type', p); ok = false; continue }
    const y = field(d, v[d.key], p, kind, f, o?.c?.get(d.key));
    if (y === undefined) ok = false; else out[d.key] = y;
  }
  return ok ? out : undefined;
}
// Walk a parsed block. first: throw the first failure (the route's order).
// Otherwise collect every failure as {rule, field} (the editor's per-field messages).
function walkAbout(v, kind, all, order) {
  const errs = [];
  const f = all ? (rule, field) => { errs.push({rule, field}) } : bad;
  const out = obj(v, TABLE, 'aboutV1', kind, f, order);
  if (out && !errs.length) {
    const c = canonical(out);
    if (utf8Len(c) > LIM.aboutMax) f('too_long', 'aboutV1');
  }
  return all ? {value: errs.length ? undefined : out, errors: errs} : out;
}
const canonical = o => o == null ? 'null' : JSON.stringify(o);
function fnv(s) {
  let h = 2166136261;
  for (const x of enc.encode(s)) h = Math.imul(h ^ x, 16777619) >>> 0;
  return h.toString(16).padStart(8, '0');
}
const aboutRev = o => fnv(canonical(o));

// The whole About route check (16.4 steps 1-6, 16.5) on the request bytes.
function checkBody(bytes, kind) {
  try {
    if (bytes.length > LIM.bodyMax) throw new Refusal(413, 'too_large');
    let s;
    try { s = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true}).decode(bytes) } catch (e) { bad('utf8') }
    const order = strictJson(s);
    const doc = JSON.parse(s);
    if (!isObj(doc)) bad('type');
    for (const k of order.k) if (!['id', 'aboutRev', 'aboutV1'].includes(k)) bad('unknown_key', k);
    if (!('id' in doc)) bad('required', 'id');
    if (typeof doc.id !== 'string') bad('type', 'id');
    if (!doc.id) bad('empty', 'id');
    if (utf8Len(doc.id) > LIM.idMax[kind]) bad('too_long', 'id');
    if (!('aboutRev' in doc)) bad('required', 'aboutRev');
    if (typeof doc.aboutRev !== 'string' || !/^[0-9a-f]{8}$/.test(doc.aboutRev)) bad('format', 'aboutRev');
    if (!('aboutV1' in doc)) bad('required', 'aboutV1');
    let c = 'null';
    if (doc.aboutV1 !== null) {
      if (!isObj(doc.aboutV1)) bad('type', 'aboutV1');
      c = canonical(walkAbout(doc.aboutV1, kind, false, order.c.get('aboutV1')));
    }
    return {status: 200, canonical: c, aboutRev: fnv(c)};
  } catch (e) {
    if (e instanceof Refusal) return e.out;
    throw e;
  }
}

// ---- wording (16.9) and labels (16.3) for the editor and the read-only views
const S = ABOUT.sentences;
const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const adjustRule = a => fill(S.rule, {if: S.if[a.if], do: S.do[a.do]});
const IF_WORDS = S.if;
const DO_WORDS = S.do;
const ENUMS = ABOUT.enums;
const LABEL = {
  'aboutV1': 'About', notes: 'Notes', flavour: 'Flavour', coffee: 'Coffee it was written for', 'coffee.name': 'Name', 'coffee.roaster': 'Roaster',
  'coffee.origin': 'Origin', 'coffee.process': 'Process', 'coffee.variety': 'Variety', 'coffee.roast': 'Roast', water: 'Water',
  'water.name': 'Water name', 'water.tds': 'Water TDS', 'water.gh': 'GH', 'water.kh': 'KH', filter: 'Filter', brewer: 'Brewer',
  targetTds: 'Target TDS', targetEy: 'Target extraction', restDays: 'Rest', grinders: 'Other grinders', 'grinders.name': 'Grinder',
  'grinders.setting': 'Setting', adjust: 'When to adjust', 'adjust.if': 'If', 'adjust.do': 'Then', 'adjust.note': 'Note', difficulty: 'Difficulty',
};
const specOf = path => {
  let t = {type: 'object', fields: TABLE};
  for (const part of path.replace(/^aboutV1\.?/, '').split('.').filter(Boolean)) {
    const k = part.replace(/\[\d+\]$/, ''), d = (t.fields || []).find(x => x.key === k);
    if (!d) return null;
    t = /\[\d+\]$/.test(part) && d.item ? d.item : d;
  }
  return t;
};
// One sentence for a failure, written by the Studio (clients key on field and rule, 16.4).
function aboutMessage({rule, field}) {
  const key = field.replace(/^aboutV1\.?/, '').replace(/\[\d+\]/g, ''), l = LABEL[key] || LABEL[key.split('.').pop()] || 'This', d = specOf(field.replace(/\[\d+\]$/, '')) || {};
  const it = specOf(field) || d;
  switch (rule) {
    case 'too_long': return field === 'aboutV1' ? `The About block is over ${LIM.aboutMax.toLocaleString('en')} bytes. Shorten a note.` : `${l} can be ${it.max} bytes at most.`;
    case 'empty': return `${l} cannot be empty. Fill it in or remove it.`;
    case 'padding': return `${l} cannot start or end with a space.`;
    case 'at': return `${l} cannot contain @.`;
    case 'glyph': return `${l} has a character the panel cannot show (line breaks, emoji and some symbols).`;
    case 'link': return `${l} must not contain links or web addresses.`;
    case 'range': return `${l} must be from ${it.min ?? d.min} to ${it.max ?? d.max}.`;
    case 'whole': return `${l} must be a whole number.`;
    case 'order': return `${l}: the first value must not be above the second.`;
    case 'count': return d.type === 'pair' ? `${l} needs two values.` : `${l} holds at most ${d.max}.`;
    case 'duplicate': return `${l} has the same entry twice.`;
    case 'required': return `${l} is required.`;
    case 'enum': return `Choose a ${l.toLowerCase()} from the list.`;
    case 'not_for_kind': return `${l} is for pour-over recipes only.`;
    default: return `${l} is not valid (${rule}).`;
  }
}
return {ABOUT_DATA, ABOUT_NULL_REV, utf8Len, strictJson, glyphOk, isLink, textRule, walkAbout, canonical, fnv, aboutRev, checkBody, adjustRule, IF_WORDS, DO_WORDS, ENUMS, LABEL, aboutMessage};
})();
// ---- recipe.js
const __recipe = (() => {
// The pour recipe model: the panel's validator, ported, and the editing
// operations the timeline needs. Rules and sentences follow
// src/net/web_recipes.cpp pour_apply, include/recipes/sipquel_recipe_diagnostic.h
// and include/pour/sipquel_pour.h sipquel_recipe_valid / _step_bypass; the
// panel stays the authority and its own refusal is shown when it differs.
const {utf8Len} = __about;

const KINDS = ['Pour', 'Bloom', 'Wait', 'Swirl', 'Stir', 'Steep', 'Press', 'Lift', 'Dilute', 'Plunger in', 'Cap', 'Skim', 'Settle', 'Flip', 'Cool'];
const ADVANCE = ['Auto', 'On time', 'On event', 'Manual'];
const METHODS = ['V60', 'Chemex', 'Kalita Wave', 'Origami', 'April', 'Stagg', 'Melitta', 'AeroPress', 'French press', 'Clever'];
const DILUTE = 8;
const MAX_STEPS = 12;
const isWater = k => k === 0 || k === 1 || k === DILUTE;
const POUR_KEYS = ['name', 'author', 'method', 'dose', 'water', 'temperature', 'grind', 'end', 'grinder', 'steps', 'bypass', 'coffee'];
const r1 = x => Math.round(x * 10) / 10;
const f32 = Math.fround;

// The water the Dilute steps add after the coffee's own (sipquel_recipe_step_bypass).
function bypassOf(steps) {
  let prev = 0, added = 0;
  for (const s of steps) if (isWater(s.kind)) { if (s.kind === DILUTE) added += s.to - prev; prev = s.to }
  return r1(added);
}
// Cumulative water at each step: a non-water step holds the water poured before it.
function cumulative(steps) {
  let prev = 0;
  return steps.map(s => (isWater(s.kind) ? prev = s.to : prev));
}
const endOf = s => (s.at || 0) + (s.duration || 0);

// The body POST /api/recipes/save takes (6.7). coffee: undefined keeps, null asks, "" without, id.
function saveBody(r, {keepSrc} = {}) {
  const prev = cumulative(r.steps);
  const b = {
    name: (r.name || '').trim(), author: (r.author || '').trim(), method: r.method, dose: r.dose, water: r.water,
    temperature: r.temperature, grind: r.grind,
    end: {mode: r.end.mode, target: r.end.target || 0, min: r.end.min || 0, max: r.end.max || 0},
    grinder: {rpm: r.grinder.rpm ?? null, feeder: r.grinder.feeder ?? null, preset: r.grinder.preset ?? null},
    steps: r.steps.map((s, i) => {
      const o = {kind: s.kind, at: s.at, duration: s.duration, to: isWater(s.kind) ? s.to : prev[i], instruction: (s.instruction || '').trim(), advance: s.advance ?? 0};
      if (keepSrc && Number.isInteger(s.src)) o.src = s.src;
      return o;
    }),
  };
  b.bypass = bypassOf(r.steps);
  if (r.coffee !== undefined) b.coffee = r.coffee;
  return b;
}

const isNum = v => typeof v === 'number' && Number.isFinite(v);
const whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const num = (v, lo, hi) => isNum(v) && v >= lo && v <= hi;
const named = s => typeof s === 'string' && /[^\x00-\x20]/.test(s);
function line(v, cap, label, required) {
  if (typeof v !== 'string' || v.includes('\u0000')) return `${label} must be text`;
  if (utf8Len(v) > cap) return `${label} is longer than ${cap} bytes`;
  if (/[\u0000-\u001f\u007f]/.test(v)) return `${label} must be one line of text`;
  if (required && !named(v)) return `${label} is required`;
  return null;
}
const endValid = e => whole(e.mode, 0, 1) && whole(e.target, 0, 65535) && whole(e.min, 0, 65535) && whole(e.max, 0, 65535) &&
  !(e.min && !e.max) && !(e.max && e.min > e.max) && !(e.max && e.target && (e.target < e.min || e.target > e.max));
const END_RULE = 'Window end must cover its start, and an explicit finish target must lie inside the window. Clear both bounds to remove it.';
const GRIND_RULE = 'Burr: 500-1500 rpm. Feeder: 10-65 rpm. Preset: -1 through 9.';

// Every problem of a draft, as {field, text}, in the order the panel checks:
// the first is the sentence the panel would answer with.
function validatePour(draft) {
  const r = saveBody(draft), out = [], add = (field, text) => out.push({field, text});
  const nameWhy = typeof r.name === 'string' && !named(r.name) ? 'Give the recipe a name.' : line(r.name, 47, 'Name', true);
  if (nameWhy) add('name', nameWhy);
  const aw = line(r.author, 39, 'Author', false);
  if (aw) add('author', aw);
  if (!whole(r.method, 0, 9)) add('method', 'Choose a supported brewing method.');
  const doseOk = num(r.dose, 0, 100000), waterOk = num(r.water, 0, 100000);
  if (!doseOk) add('dose', 'Enter a complete number');
  if (!waterOk) add('water', 'Enter a complete number');
  if (!num(r.temperature, 20, 100)) add('temperature', 'Temperature must be from 20 to 100 °C');
  if (!whole(r.grind, 0, 999)) add('grind', 'Grind must be a whole number from 0 to 999 µm');
  if (!num(r.bypass, 0, 100000)) add('bypass', 'Enter a complete number');
  else if (waterOk && r.bypass >= r.water) add('bypass', 'Bypass water must stay below the total water.');
  if (!endValid(r.end)) add('end', END_RULE);
  const g = r.grinder;
  if ((g.rpm != null && !whole(g.rpm, 500, 1500))) add('grinder.rpm', GRIND_RULE);
  if ((g.feeder != null && !whole(g.feeder, 10, 65))) add('grinder.feeder', GRIND_RULE);
  if ((g.preset != null && !whole(g.preset, -1, 9))) add('grinder.preset', GRIND_RULE);
  if (!r.steps.length) add('steps', 'A recipe needs at least one step.');
  if (r.steps.length > MAX_STEPS) add('steps', 'A recipe can hold 12 steps.');
  r.steps.forEach((s, i) => {
    const p = `steps[${i}].`;
    if (!whole(s.kind, 0, 14)) add(p + 'kind', 'Choose a supported step type and advance mode.');
    if (!whole(s.at, 0, 65535)) add(p + 'at', "Enter a complete number within the step's range");
    if (!whole(s.duration, 0, 65535)) add(p + 'duration', "Enter a complete number within the step's range");
    if (!num(s.to, 0, 3000)) add(p + 'to', "Enter a complete number within the step's range");
    if (!whole(s.advance, 0, 3)) add(p + 'advance', 'Choose a supported step type and advance mode.');
    const iw = line(s.instruction, 63, 'Instruction', false);
    if (iw) add(p + 'instruction', iw);
  });
  if (out.length) return out;
  // Ranges the panel's diagnostic names (sipquel_recipe_diagnostic), in its order.
  if (r.dose < 1 || r.dose > 100) add('dose', 'Dose must be from 1 to 100 g.');
  else if (r.water <= r.dose || r.water > 3000) add('water', 'Water must exceed the dose and be at most 3000 g.');
  if (out.length) return out;
  let prev = 0, at = 0, last = 0;
  for (let i = 0; i < r.steps.length; i++) {
    const s = r.steps[i], p = `steps[${i}].`;
    if (s.at < at) add(p + 'at', `Step ${i + 1}: start time is before the previous step starts.`);
    else if (f32(s.to) > f32(r.water) + f32(0.1)) add(p + 'to', `Step ${i + 1}: water target exceeds the recipe's total water.`);
    else if (isWater(s.kind)) {
      if (s.to < prev) add(p + 'to', `Step ${i + 1}: cumulative water is below the previous water step.`);
      prev = s.to; last = i;
    }
    if (out.length) return out;
    at = s.at;
  }
  if (!(Math.abs(f32(prev) - f32(r.water)) < 0.5)) add(`steps[${last}].to`, `Step ${last + 1}: the final water target must match the recipe's total water.`);
  return out;
}

// ---- edits (each returns nothing; the caller snapshots for undo first)
const clampN = (x, a, b) => Math.min(b, Math.max(a, x));
// Scale every pour to a new coffee water (panel parity, sipquel_recipe_link): the
// Dilute steps end at the total, the last brewing water step at total - bypass.
function rescale(r, from, to) {
  const [w0, b0] = from, [w, bp] = to, c0 = w0 - b0;
  if (!(c0 > 0 && w > bp && bp >= 0)) return false;
  let last = -1;
  r.steps.forEach((s, i) => { if (isWater(s.kind)) { if (s.kind === DILUTE) s.to = w; else { s.to = r1(s.to * (w - bp) / c0); last = i } } });
  if (last >= 0) r.steps[last].to = w - bp;
  r.water = w;
  return true;
}
// The linked calculator: dose, water and ratio; the last two edited set the third.
function link(r, lk, key, value) {
  const w0 = r.water, b0 = bypassOf(r.steps);
  const order = (lk || ['dose', 'water']).filter(x => x !== key).concat(key).slice(-2);
  let ratio = r.dose > 0 ? r.water / r.dose : null;
  if (key === 'ratio') ratio = value; else r[key] = value;
  const other = ['dose', 'water', 'ratio'].find(x => !order.includes(x));
  let w = r.water;
  if (other === 'water' && r.dose > 0 && ratio > 0) w = Math.round(r.dose * ratio);
  if (other === 'dose' && w > 0 && ratio > 0) r.dose = r1(w / ratio);
  if (key === 'water') w = value;
  if (isNum(w) && w > 0 && w !== w0 && w0 > 0) rescale(r, [w0, b0], [w, r1(b0 * w / w0)]); else if (isNum(w)) r.water = w;
  return order;
}
// Multiply dose, water, bypass and every target (the cups scaler).
function scaleAll(r, f) {
  r.dose = r1(r.dose * f); r.water = Math.round(r.water * f);
  const last = r.steps.length - 1;
  r.steps.forEach(s => { if (isWater(s.kind)) s.to = r1(s.to * f) });
  const lw = [...r.steps].reverse().find(s => isWater(s.kind));
  if (lw) lw.to = r.water;
  return last;
}
// Set bypass: add a Dilute step at the end when there is none, then hold the total.
function setBypass(r, b) {
  if (!(b >= 0 && b < r.water)) return 'Bypass water must stay below the total water.';
  const st = r.steps;
  if (b && !st.some(s => s.kind === DILUTE)) {
    if (st.length >= MAX_STEPS) return 'A recipe can hold 12 steps. Remove one to add the Dilute step.';
    const l = st[st.length - 1];
    st.push({kind: DILUTE, at: endOf(l), duration: 10, to: r.water, instruction: '', advance: 0});
  }
  if (!b) { const i = st.findIndex(s => s.kind === DILUTE); if (i >= 0 && st.filter(s => s.kind === DILUTE).length === 1 && st.length > 1) st.splice(i, 1) }
  rescale(r, [r.water, bypassOf(st)], [r.water, b]);
  return null;
}
// The water poured by each water step (the increment), and back again.
function incs(st) { let p = 0; return st.map(s => { if (!isWater(s.kind)) return 0; const d = s.to - p; p = s.to; return d }) }
function fromIncs(st, d) { let p = 0; st.forEach((s, i) => { if (isWater(s.kind)) { p = r1(p + d[i]); s.to = p } }) }
// Move a step to another place: each keeps its duration, its gap before it
// and the water it pours; times and cumulative targets reflow (no swap of times).
function move(r, from, to) {
  const st = r.steps;
  if (from === to || to < 0 || to >= st.length) return;
  const d = incs(st), gaps = st.map((s, i) => i ? Math.max(0, s.at - endOf(st[i - 1])) : 0), first = st[0].at;
  const order = st.map((_, i) => i);
  order.splice(to, 0, order.splice(from, 1)[0]);
  const next = order.map(i => st[i]), nd = order.map(i => d[i]), ng = order.map(i => gaps[i]);
  let t = first;
  next.forEach((s, i) => { s.at = i ? endOf(next[i - 1]) + ng[i] : t });
  st.splice(0, st.length, ...next);
  fromIncs(st, nd);
}
// Insert a step after index i (or at the start with i = -1), in the gap when there is one.
function insert(r, i, kind = 0) {
  const st = r.steps;
  if (st.length >= MAX_STEPS) return 'A recipe can hold 12 steps.';
  const prev = st[i], next = st[i + 1], at = prev ? endOf(prev) : 0;
  const cum = cumulative(st)[i] ?? 0;
  const s = {kind, at, duration: isWater(kind) ? 15 : 10, to: cum, instruction: '', advance: 0};
  if (next && next.at - at > 0) s.duration = Math.min(s.duration, next.at - at);
  if (next && endOf(s) > next.at) for (let j = i + 1; j < st.length; j++) st[j].at += endOf(s) - next.at;
  st.splice(i + 1, 0, s);
  return null;
}
function duplicate(r, i) {
  const st = r.steps;
  if (st.length >= MAX_STEPS) return 'A recipe can hold 12 steps.';
  const d = incs(st), s = {...st[i]};
  delete s.src;
  const shift = endOf(st[i]) - st[i].at;
  st.splice(i + 1, 0, s);
  d.splice(i + 1, 0, d[i]);
  s.at = endOf(st[i]);
  for (let j = i + 2; j < st.length; j++) st[j].at += shift;
  // A duplicated water step pours its amount again: later targets move up, the total follows.
  fromIncs(st, d);
  const lw = [...st].reverse().find(x => isWater(x.kind));
  if (lw && isWater(s.kind)) r.water = lw.to;
  return null;
}
function remove(r, i) {
  const st = r.steps;
  if (st.length < 2) return 'A recipe needs at least one step.';
  const d = incs(st), was = st[i];
  st.splice(i, 1); d.splice(i, 1);
  fromIncs(st, d);
  if (isWater(was.kind)) { const lw = [...st].reverse().find(x => isWater(x.kind)); if (lw) r.water = lw.to }
  return null;
}
// Change a step's end (start + duration): ripple moves every later step by the
// same amount; without ripple the end stops at the next step's start, so no
// edit can make two steps overlap. Returns the end actually set.
function setEnd(r, i, end, ripple) {
  const st = r.steps, s = st[i], next = st[i + 1];
  end = clampN(Math.round(end), s.at, 65535);
  const was = endOf(s);
  if (!ripple && next) end = Math.min(end, Math.max(next.at, was));
  const d = end - was;
  s.duration = end - s.at;
  if (ripple && d) for (let j = i + 1; j < st.length; j++) st[j].at = clampN(st[j].at + d, 0, 65535);
  return end;
}
// Change a step's start, keeping its end: never before the previous step ends.
function setStart(r, i, at) {
  const st = r.steps, s = st[i], prev = st[i - 1], end = endOf(s);
  const lo = prev ? Math.min(endOf(prev), s.at) : 0;
  at = clampN(Math.round(at), lo, end);
  s.duration = end - at; s.at = at;
  return at;
}
// Move a whole step in time (keyboard on the bar): ripple carries later steps.
function shift(r, i, d, ripple) {
  const st = r.steps, s = st[i], prev = st[i - 1], next = st[i + 1];
  let at = s.at + d;
  at = Math.max(at, prev ? Math.min(endOf(prev), s.at) : 0);
  if (!ripple && next) at = Math.min(at, Math.max(s.at, next.at - s.duration));
  const dd = at - s.at;
  s.at = at;
  if (ripple && dd) for (let j = i + 1; j < st.length; j++) st[j].at = clampN(st[j].at + dd, 0, 65535);
}
// Set a water step's cumulative target between its neighbours. The last
// brewing water step sets the coffee's water, so the total follows it.
function setTo(r, i, g) {
  const st = r.steps, s = st[i];
  if (!isWater(s.kind)) return;
  const cum = cumulative(st), prev = i ? cum[i - 1] : 0;
  const nextW = st.findIndex((x, j) => j > i && isWater(x.kind));
  const lastBrew = (() => { for (let j = st.length - 1; j >= 0; j--) if (isWater(st[j].kind) && st[j].kind !== DILUTE) return j; return -1 })();
  g = r1(g);
  if (i === lastBrew && s.kind !== DILUTE) {
    const bp = bypassOf(st), lo = Math.max(prev, r.dose > 0 ? r.dose + 1 - bp : prev);
    g = clampN(g, Math.max(prev, lo, 1), 3000 - bp);
    const d = g - s.to;
    s.to = g;
    for (let j = i + 1; j < st.length; j++) if (st[j].kind === DILUTE) st[j].to = r1(st[j].to + d);
    r.water = r1(r.water + d);
    return;
  }
  const hi = nextW >= 0 ? st[nextW].to : r.water;
  s.to = clampN(g, prev, hi);
  if (s.kind === DILUTE && nextW < 0) { s.to = r.water }
}
// Overlaps a draft holds (a loaded recipe may have them; edits never add one).
const overlaps = st => st.map((s, i) => i < st.length - 1 && endOf(s) > st[i + 1].at ? i : -1).filter(i => i >= 0);
const aim = (st, i) => { const c = cumulative(st), d = st[i].duration; return isWater(st[i].kind) && d > 0 ? (st[i].to - (i ? c[i - 1] : 0)) / d : null };
const finishTime = r => r.end.target || (r.end.max ? Math.round((r.end.min + r.end.max) / 2) : endOf(r.steps[r.steps.length - 1] || {at: 0, duration: 0}));

// ---- "What changed": lines in the panel's words, base -> draft
const fmt = v => v == null || v === '' ? 'none' : typeof v === 'number' ? String(r1(v)) : `"${v}"`;
function diffPour(a, b, coffeeName = x => x) {
  const out = [], ch = (l, x, y, u = '') => { if (JSON.stringify(x) !== JSON.stringify(y)) out.push(`${l}: ${fmt(x)}${x != null && u ? ' ' + u : ''} → ${fmt(y)}${y != null && u ? ' ' + u : ''}`) };
  ch('Name', a.name, b.name); ch('Author', a.author, b.author);
  if (a.method !== b.method) out.push(`Brewer: ${METHODS[a.method] || a.method} → ${METHODS[b.method] || b.method}`);
  ch('Dose', a.dose, b.dose, 'g'); ch('Water', a.water, b.water, 'g'); ch('Bypass', bypassOf(a.steps), bypassOf(b.steps), 'g');
  ch('Temperature', a.temperature, b.temperature, '°C'); ch('Grind', a.grind, b.grind, 'µm');
  ch('Burr speed', a.grinder.rpm, b.grinder.rpm, 'rpm'); ch('Feeder speed', a.grinder.feeder, b.grinder.feeder, 'rpm'); ch('Grinder preset', a.grinder.preset, b.grinder.preset);
  if (a.end.mode !== b.end.mode) out.push(`Ends: ${b.end.mode ? 'after the last step' : 'on lift or removal'}`);
  ch('Target time', a.end.target, b.end.target, 's'); ch('Window start', a.end.min, b.end.min, 's'); ch('Window end', a.end.max, b.end.max, 's');
  if (a.coffee !== b.coffee && b.coffee !== undefined) out.push(`Coffee: ${coffeeName(a.coffee)} → ${coffeeName(b.coffee)}`);
  const n = Math.max(a.steps.length, b.steps.length);
  for (let i = 0; i < n; i++) {
    const x = a.steps[i], y = b.steps[i], l = `Step ${i + 1}`;
    if (!x) { out.push(`${l} added: ${KINDS[y.kind]}`); continue }
    if (!y) { out.push(`${l} removed: ${KINDS[x.kind]}`); continue }
    if (x.kind !== y.kind) out.push(`${l}: ${KINDS[x.kind]} → ${KINDS[y.kind]}`);
    ch(`${l} start`, x.at, y.at, 's'); ch(`${l} duration`, x.duration, y.duration, 's');
    if (isWater(y.kind)) ch(`${l} water to`, x.to, y.to, 'g');
    ch(`${l} instruction`, x.instruction || '', y.instruction || '');
    if ((x.advance || 0) !== (y.advance || 0)) out.push(`${l} advance: ${ADVANCE[x.advance || 0]} → ${ADVANCE[y.advance || 0]}`);
  }
  return out;
}
// Three-way merge after a 409 changed: the panel's new value wherever this draft
// left the old one alone, this draft's value wherever it was edited.
function rebase(old, mine, theirs) {
  const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  if (mine && theirs && old && typeof mine === 'object' && !Array.isArray(mine) && typeof theirs === 'object' && !Array.isArray(theirs)) {
    const out = {...theirs};
    for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) out[k] = rebase(old[k], mine[k], theirs[k]);
    return out;
  }
  return same(mine, old) ? theirs : mine;
}
return {KINDS, ADVANCE, METHODS, DILUTE, MAX_STEPS, isWater, POUR_KEYS, bypassOf, cumulative, endOf, saveBody, endValid, validatePour, rescale, link, scaleAll, setBypass, move, insert, duplicate, remove, setEnd, setStart, shift, setTo, overlaps, aim, finishTime, diffPour, rebase};
})();
// ---- handoff.js
const __handoff = (() => {
// The link handoff (docs/web/STUDIO.md section 6): sipquel.com/studio ->
// http://<panel>/#/studio/import?d=<base64url envelope>. Pre-fill only: the
// draft opens under a banner and nothing is written until Save. Vectors:
// tools/recipe_about/handoff_vectors.json.
const {strictJson, walkAbout, canonical, ABOUT_DATA} = __about;
const {POUR_KEYS, validatePour} = __recipe;

const D_MAX = 16384;
const TTL = 7 * 86400;
const NONCES = 'sq.studio.nonces';
const HOST_KEY = 'sq.studio.host';
const ESP_KEYS = ['name', 'dose', 'stop', 'seconds', 'tolerance', 'temperature', 'bladeGap', 'grindRpm', 'feedingRpm'];
const LINK_POUR = POUR_KEYS.filter(k => k !== 'coffee');
const LOCAL = {pour: ['coffee'], espresso: ['coffee', 'basket', 'profile', 'preset']};
const MESSAGES = {
  too_long: 'This link is too long to open.', encoding: 'This link is damaged. Copy it again.', json: 'This link is damaged. Copy it again.',
  depth: 'This link is damaged. Copy it again.', key_escape: 'This link is damaged. Copy it again.', duplicate_key: 'This link is damaged. Copy it again.',
  utf8: 'This link is damaged. Copy it again.', invalid: 'This link is damaged. Copy it again.',
  version: 'This link needs a newer panel. Update the panel, then open it again.', unknown_key: 'This link needs a newer panel. Update the panel, then open it again.',
  kind: "This panel's studio cannot open espresso links yet.", local_ref: 'This link names something only one panel has.',
  recipe: 'This recipe cannot be used on this panel',
};
const NAME = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.local$/;
// A panel address the site may send a link to: a *.local name or a private IPv4, no port or path.
function hostOk(h) {
  if (typeof h !== 'string') return false;
  if (NAME.test(h)) return true;
  const p = h.split('.');
  if (p.length !== 4 || !p.every(x => /^(0|[1-9][0-9]{0,2})$/.test(x) && +x <= 255)) return false;
  const [a, b] = p.map(Number);
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
}
function b64urlEncode(text) {
  let bin = '';
  for (const x of new TextEncoder().encode(text)) bin += String.fromCharCode(x);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64urlBytes(d) {
  const bin = atob(d.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - d.length % 4) % 4));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}
const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
class Stop extends Error { constructor(code, detail) { super(code); this.code = code; this.detail = detail } }
const refuse = (code, detail) => { throw new Stop(code, detail) };

// Open a link payload. ctx: {now (Unix s), nonces (the store's entries), kinds (what this Studio edits)}.
// Returns {outcome:'refuse', code, message} or {outcome:'new'|'edit', kind, recipe, aboutV1?, aboutDropped?, targetIgnored?, id?, rev?, aboutRev?, nonce?}.
function openLink(d, {now, nonces = [], kinds = ['pour']} = {}) {
  try {
    if (typeof d !== 'string') refuse('encoding');
    if (d.length > D_MAX) refuse('too_long');
    if (!d || !/^[A-Za-z0-9_-]*$/.test(d) || d.length % 4 === 1) refuse('encoding');
    let text;
    try { text = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true}).decode(b64urlBytes(d)) } catch (e) { refuse('encoding') }
    let order;
    try { order = strictJson(text) } catch (e) { refuse(e.out?.rule || 'json') }
    const env = JSON.parse(text);
    if (!isObj(env)) refuse('invalid');
    const v = env.v;
    if (typeof v !== 'number' || !Number.isInteger(v) || v < 1) refuse('invalid');
    if (v !== 1) refuse('version');
    for (const k of Object.keys(env)) if (!['v', 'kind', 'recipe', 'aboutV1', 'target', 'host'].includes(k)) refuse('unknown_key');
    const kind = env.kind;
    if (kind !== 'pour' && kind !== 'espresso') refuse('invalid');
    if (!kinds.includes(kind)) refuse('kind');
    const rec = env.recipe;
    if (!isObj(rec)) refuse('invalid');
    for (const k of LOCAL[kind]) if (k in rec) refuse('local_ref');
    if (kind === 'pour') {
      if (isObj(rec.grinder) && 'preset' in rec.grinder) refuse('local_ref');
      if (Array.isArray(rec.steps) && rec.steps.some(s => isObj(s) && 'src' in s)) refuse('local_ref');
    }
    const allowed = kind === 'pour' ? LINK_POUR : ESP_KEYS;
    for (const k of Object.keys(rec)) if (!allowed.includes(k)) refuse('recipe', `${k} is not a recipe field`);
    if ('host' in env && !hostOk(env.host)) refuse('invalid');
    let out = {outcome: 'new', kind};
    if ('target' in env) {
      const t = env.target, enc = new TextEncoder();
      if (!isObj(t) || Object.keys(t).length !== 2 || !('id' in t) || !('nonce' in t) || typeof t.id !== 'string' ||
          !(enc.encode(t.id).length >= 1 && enc.encode(t.id).length <= ABOUT_DATA.limits.idMax[kind]) ||
          typeof t.nonce !== 'string' || !/^[A-Za-z0-9_-]{22}$/.test(t.nonce)) refuse('invalid');
      const hit = nonces.find(n => n.n === t.nonce && n.kind === kind && n.id === t.id && !n.used && now - n.t >= 0 && now - n.t <= TTL);
      if (hit) out = {outcome: 'edit', kind, id: t.id, rev: hit.rev, aboutRev: hit.aboutRev, nonce: t.nonce};
      else out.targetIgnored = true;
    }
    if ('aboutV1' in env) {
      const a = env.aboutV1;
      if (!isObj(a)) out.aboutDropped = {rule: 'type', field: 'aboutV1'};
      else {
        try { out.aboutV1 = canonical(walkAbout(a, kind, false, order.c.get('aboutV1'))) } catch (e) { if (!e.out) throw e; out.aboutDropped = {rule: e.out.rule, field: e.out.field} }
      }
    }
    // The recipe itself: the port of the panel's validator (6.7 shape).
    if (kind === 'pour') {
      const why = pourShape(rec) || validatePour(rec)[0]?.text;
      if (why) refuse('recipe', why);
    }
    out.recipe = rec;
    return out;
  } catch (e) {
    if (!(e instanceof Stop)) throw e;
    const m = MESSAGES[e.code] || MESSAGES.invalid;
    return {outcome: 'refuse', code: e.code, message: e.code === 'recipe' && e.detail ? `${m}: ${e.detail.replace(/\.$/, '')}.` : m};
  }
}
// The 6.7 save shape before the range rules: every required key with its JSON type.
function pourShape(r) {
  for (const k of ['name', 'author', 'method', 'dose', 'water', 'temperature', 'grind', 'end', 'grinder', 'steps']) if (!(k in r)) return `${k} is missing`;
  if (!isObj(r.end) || !isObj(r.grinder) || !Array.isArray(r.steps)) return 'Enter a complete number';
  for (const s of r.steps) {
    if (!isObj(s)) return 'Each step must be an object';
    for (const k of Object.keys(s)) if (!['kind', 'at', 'duration', 'to', 'instruction', 'advance'].includes(k)) return `${k} is not a recipe field`;
  }
  return null;
}

// ---- the nonce store (this origin's localStorage): at most 8 entries, 7 days, used by a save or discard
function nonceList(store = globalThis.localStorage) {
  try { const a = JSON.parse(store.getItem(NONCES) || '[]'); return Array.isArray(a) ? a.filter(isObj) : [] } catch (e) { return [] }
}
function nonceIssue({kind, id, rev, aboutRev}, store = globalThis.localStorage) {
  const b = crypto.getRandomValues(new Uint8Array(16));
  const nb = btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const list = nonceList(store).filter(x => !x.used).concat({n: nb, kind, id, rev, aboutRev, t: Math.floor(Date.now() / 1000)}).slice(-8);
  try { store.setItem(NONCES, JSON.stringify(list)) } catch (e) { return null }
  return nb;
}
function nonceUse(n, store = globalThis.localStorage) {
  const list = nonceList(store).map(x => x.n === n ? {...x, used: true} : x).filter(x => Date.now() / 1000 - x.t <= TTL);
  try { store.setItem(NONCES, JSON.stringify(list.slice(-8))) } catch (e) { /* private mode: the link then opens as new */ }
}
// The envelope for a link: v1, the 6.7 shape without panel-local references.
function envelope({kind = 'pour', recipe, aboutV1, target, host}) {
  const r = {};
  for (const k of LINK_POUR) if (k in recipe && k !== 'bypass') r[k] = recipe[k];
  if (r.grinder) { r.grinder = {...r.grinder}; delete r.grinder.preset }
  if (r.steps) r.steps = r.steps.map(({src, ...s}) => s);
  const env = {v: 1, kind, recipe: r};
  if (aboutV1) env.aboutV1 = aboutV1;
  if (target) env.target = target;
  if (host) env.host = host;
  return env;
}
const linkFor = (env, base) => base + b64urlEncode(JSON.stringify(env));
return {D_MAX, TTL, NONCES, HOST_KEY, MESSAGES, hostOk, b64urlEncode, openLink, nonceList, nonceIssue, nonceUse, envelope, linkFor};
})();
// ---- dom.js
const __dom = (() => {
// A small DOM builder: every text goes in as a text node (community and link
// data are untrusted), attributes are set by name, listeners are functions,
// never inline handler strings (the companion's CSP allows no inline script).
const SVG = 'http://www.w3.org/2000/svg';
function h(tag, props, ...kids) {
  const svg = tag.startsWith('svg:'), el = svg ? document.createElementNS(SVG, tag.slice(4)) : document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'on') for (const [e, f] of Object.entries(v)) el.addEventListener(e, f);
    else if (k === 'class') el.setAttribute('class', Array.isArray(v) ? v.filter(Boolean).join(' ') : v);
    else if (k === 'k') el.setAttribute('data-k', v);
    else if (k === 'value' && !svg) el.value = v;
    else if (k === 'checked' || k === 'selected' || k === 'disabled') { el[k] = !!v; if (v) el.setAttribute(k, '') }
    else if (k === 'text') el.textContent = v;
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const c of kids) {
    if (c == null || c === false || c === '') continue;
    if (Array.isArray(c)) add(el, c);
    else el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}
const s = (tag, props, ...kids) => h('svg:' + tag, props, ...kids);
// Replace root's children, keeping the focused control (by data-k), its caret and the scroll.
function swap(root, next) {
  const a = document.activeElement, key = a && root.contains(a) ? a.getAttribute('data-k') : null;
  let sel = null;
  try { if (key && a.selectionStart != null) sel = [a.selectionStart, a.selectionEnd] } catch (e) { sel = null }
  const x = window.scrollX, y = window.scrollY;
  root.replaceChildren(...[].concat(next));
  if (key) {
    const b = root.querySelector(`[data-k="${CSS.escape(key)}"]`);
    if (b) { b.focus({preventScroll: true}); if (sel) try { b.setSelectionRange(...sel) } catch (e) { /* not a text field */ } }
  }
  if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
}
return {h, s, swap};
})();
// ---- api.js
const __api = (() => {
// The panel's REST API from inside its own page (docs/web/STUDIO.md section 7):
// relative /api paths, JSON bodies, one request at a time, no credentials,
// writes never retried blind (a lost answer is "unknown": read back first).
let chain = Promise.resolve();
function api(path, {method = 'GET', body, timeout = 10000} = {}) {
  const write = method !== 'GET';
  const job = async () => {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), timeout);
    try {
      const init = {method, signal: ctl.signal, cache: 'no-store', credentials: 'omit'};
      if (write) { init.headers = {'Content-Type': 'application/json'}; init.body = JSON.stringify(body || {}) }
      const r = await fetch(path, init), text = await r.text();
      let data = {}, parsed = true;
      if (text) { try { data = JSON.parse(text) } catch (e) { parsed = false } }
      if (!data || typeof data !== 'object') { data = {}; parsed = false }
      const ok = r.ok && parsed;
      return {ok, status: r.status, data, reason: data.reason || '', error: ok ? '' : data.error || (r.status ? `The panel refused this (HTTP ${r.status}).` : 'The panel did not answer.')};
    } catch (e) {
      return {ok: false, status: 0, data: {}, reason: '', net: true, uncertain: write,
        error: write ? 'The panel did not answer, so whether this was saved is unknown.' : 'The panel did not answer. Check that it is on and on the same Wi-Fi.'};
    } finally { clearTimeout(timer) }
  };
  const p = chain.then(job, job);
  chain = p.then(() => 0, () => 0);
  return p;
}
const post = (path, body) => api(path, {method: 'POST', body});
const token = () => 's' + Array.from(crypto.getRandomValues(new Uint8Array(10)), b => (b % 36).toString(36)).join('') + Date.now().toString(36).slice(-6);
return {api, post, token};
})();
// ---- plan.js
const __plan = (() => {
// The plan editor: cumulative water against time, with a handle at the end of
// every water step, the finish window, the bypass water, and the step lane
// under it. Pointer (mouse and touch) and keyboard edit the same fields:
// handle x = at + duration, y = to; lane edges = at / duration; lane body =
// order (times reflow); window edges = end.min / end.max, its line = end.target.
// While a drag runs only the plan is redrawn; the editor redraws on release.
const {h, s} = __dom;
const {KINDS, isWater, cumulative, endOf, bypassOf, setEnd, setStart, setTo, shift, move, aim, overlaps, DILUTE} = __recipe;

const mmss = t => { t = Math.round(t); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') };
const g1 = x => (Math.round(x * 10) / 10).toLocaleString('en', {maximumFractionDigits: 1});
const niceUp = (x, step) => Math.max(step, Math.ceil(x / step) * step);
const tLabel = mmss;

function geometry(r, width, phone) {
  const st = r.steps, last = st.length ? Math.max(...st.map(endOf)) : 60, e = r.end;
  const tEnd = Math.max(last, e.max || 0, e.target || 0, 30);
  const tMax = niceUp(tEnd * 1.12 + 5, tEnd > 300 ? 60 : 30), gMax = niceUp((r.water || 100) * 1.08, (r.water || 0) > 600 ? 100 : 50);
  const W = Math.max(280, width), H = phone ? 220 : 280, L = 46, R = 14, T = 16, B = 28;
  const x = t => L + (t / tMax) * (W - L - R), y = g => T + (1 - g / gMax) * (H - T - B);
  return {W, H, L, R, T, B, tMax, gMax, x, y, t: px => (px - L) / (W - L - R) * tMax, g: py => (1 - (py - T) / (H - T - B)) * gMax};
}
const stepName = (st, i) => `Step ${i + 1} ${KINDS[st[i].kind]}`;
function readoutFor(r, i) {
  const st = r.steps, s = st[i];
  if (!s) return '';
  const c = cumulative(st)[i], a = aim(st, i);
  return `${mmss(s.at)}–${mmss(endOf(s))} · ${stepName(st, i)} · ${g1(c)} g${a != null ? ` · aim ${g1(a)} g/s` : ''}${s.kind === DILUTE ? ' · bypass, into the server' : ''}`;
}

let G = null; // geometry of the plan as last painted, for the pointer maths
// A drag: window listeners (the plan is redrawn under the pointer, so no capture).
function drag(E, e, key, onMove) {
  if (e.button > 0) return;
  e.preventDefault();
  E.gesture(key);
  const svg = e.currentTarget.ownerSVGElement || e.currentTarget;
  const box = () => (E.el.querySelector('[data-plan]') || svg).getBoundingClientRect();
  const mv = ev => {
    const b = box(), sx = (ev.clientX - b.left) * (G.W / b.width), sy = (ev.clientY - b.top) * (G.H / b.height);
    onMove(G.t(sx), G.g(sy), ev.shiftKey);
    E.paintPlan();
  };
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); E.dragging = false; E.render() };
  E.dragging = true;
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
const snap = (v, big, shiftKey) => Math.round(v / (shiftKey ? big : 1)) * (shiftKey ? big : 1);
// Arrow keys on a handle: x time (1 s, Shift 5 s), y grams (1 g, Shift 10 g), PageUp/PageDown 10 g, Enter opens the step.
function keys(E, e, key, {dt, dg, enter}) {
  const k = e.key, big = e.shiftKey;
  const t = {ArrowLeft: -1, ArrowRight: 1}[k], g = {ArrowDown: -1, ArrowUp: 1, PageDown: -10, PageUp: 10}[k];
  if (k === 'Enter' && enter) { e.preventDefault(); enter(); return }
  if (t && dt) { e.preventDefault(); E.gesture(key); dt(t * (big ? 5 : 1)); E.render() }
  else if (g && dg) { e.preventDefault(); E.gesture(key); dg(g * (big && Math.abs(g) === 1 ? 10 : 1)); E.render() }
}

function planChart(E, width, phone) {
  const r = E.draft, st = r.steps, geo = G = geometry(r, width, phone), {x, y, W, H, L, T, B} = geo;
  const cum = cumulative(st), bp = bypassOf(st), coffeeWater = r.water - bp, kids = [];
  // grid and axes
  for (let gv = 0; gv <= geo.gMax; gv += geo.gMax > 600 ? 200 : geo.gMax > 300 ? 100 : 50)
    kids.push(s('line', {class: 'g', x1: L, x2: W - geo.R, y1: y(gv), y2: y(gv)}), y(gv) < T + 10 ? null : s('text', {class: 'ax', x: L - 6, y: y(gv) + 4, 'text-anchor': 'end'}, String(gv)));
  const tStep = geo.tMax > 600 ? 120 : geo.tMax > 240 ? 60 : 30;
  for (let tv = 0; tv <= geo.tMax; tv += tStep) kids.push(s('line', {class: 'g', x1: x(tv), x2: x(tv), y1: T, y2: H - B}), s('text', {class: 'ax', x: x(tv), y: H - B + 16, 'text-anchor': 'middle'}, mmss(tv)));
  kids.push(s('text', {class: 'ax u', x: L - 6, y: T - 4, 'text-anchor': 'end'}, 'g'));
  // finish window and target
  const e = r.end;
  if (e.max) kids.push(s('rect', {class: 'band', x: x(e.min), y: T, width: Math.max(1, x(e.max) - x(e.min)), height: H - T - B}),
    s('text', {class: 'ax bl', x: (x(e.min) + x(e.max)) / 2, y: T - 4, 'text-anchor': 'middle'}, 'finish'));
  if (e.target) kids.push(s('line', {class: 'tgt', x1: x(e.target), x2: x(e.target), y1: T, y2: H - B}));
  // brewer water and total water guides
  if (bp > 0) kids.push(s('line', {class: 'gl', x1: L, x2: W - geo.R, y1: y(coffeeWater), y2: y(coffeeWater)}), s('text', {class: 'ax gt', x: W - geo.R - 2, y: y(coffeeWater) + 14, 'text-anchor': 'end'}, `brewer ${g1(coffeeWater)} g`));
  const tot = `total ${g1(r.water)} g${bp > 0 ? `, ${g1(bp)} g bypass` : ''}`, handles = st.filter(s0 => isWater(s0.kind)).map(s0 => [x(endOf(s0)), y(s0.to)]);
  if (e.max) handles.push([x(e.min), T + 29], [x(e.max), T + 29]);
  const [tx, ta] = totalLabelAt(tot, L, W - geo.R - 2, y(r.water) - 5, handles);
  kids.push(s('line', {class: 'gl', x1: L, x2: W - geo.R, y1: y(r.water), y2: y(r.water)}), s('text', {class: 'ax gt', x: tx, y: y(r.water) - 5, 'text-anchor': ta}, tot));
  // the plan line: a water step rises from the water before it to its target over its duration
  let d = `M${x(0)},${y(0)}`, db = '', prev = 0;
  st.forEach((s0, i) => {
    if (!isWater(s0.kind)) return;
    const seg = `L${x(s0.at)},${y(prev)}L${x(endOf(s0))},${y(s0.to)}`;
    if (s0.kind === DILUTE) { db += `M${x(s0.at)},${y(prev)}L${x(endOf(s0))},${y(s0.to)}`; d += `M${x(endOf(s0))},${y(s0.to)}` } else d += seg;
    prev = s0.to;
  });
  const tEnd = Math.max(e.max || 0, st.length ? endOf(st[st.length - 1]) : 0);
  d += `L${x(Math.max(tEnd, st.length ? endOf(st[st.length - 1]) : 0))},${y(prev)}`;
  kids.push(s('path', {class: 'plan', d}));
  if (db) kids.push(s('path', {class: 'bypass', d: db}));
  // tolerance ticks at each water target: max(4 g, 8 %) of the step's water
  st.forEach((s0, i) => {
    if (!isWater(s0.kind)) return;
    const tol = Math.max(4, 0.08 * (s0.to - (i ? cum[i - 1] : 0)));
    kids.push(s('line', {class: 'tol', x1: x(endOf(s0)), x2: x(endOf(s0)), y1: y(Math.min(geo.gMax, s0.to + tol)), y2: y(Math.max(0, s0.to - tol))}));
  });
  // handles: water steps (2-D), then the window edges and target (time only)
  st.forEach((s0, i) => {
    if (!isWater(s0.kind)) return;
    const k = `h${i}`, on = E.sel === i;
    kids.push(s('g', {class: ['hd', on && 'on', s0.kind === DILUTE && 'bp'], tabindex: 0, role: 'slider', k, 'data-k': k,
      'aria-label': `${stepName(st, i)}: end time and water`, 'aria-valuemin': 0, 'aria-valuemax': 3000, 'aria-valuenow': Math.round(s0.to),
      'aria-valuetext': `ends ${mmss(endOf(s0))}, water to ${g1(s0.to)} g`,
      on: {
        pointerdown: ev => { E.select(i, true); drag(E, ev, k, (t, g, sh) => { setEnd(r, i, snap(t, 5, sh), E.ripple); setTo(r, i, snap(g, 10, sh)); E.say(readoutFor(r, i)) }) },
        keydown: ev => keys(E, ev, k, {dt: dd => setEnd(r, i, endOf(s0) + dd, E.ripple), dg: dg => setTo(r, i, s0.to + dg), enter: () => E.openStep(i)}),
        focus: () => { E.say(readoutFor(r, i)) },
      }},
    s('circle', {class: 'hit', cx: x(endOf(s0)), cy: y(s0.to), r: 16}), s('circle', {class: 'dot', cx: x(endOf(s0)), cy: y(s0.to), r: on ? 7 : 6})));
  });
  if (e.max) {
    const edge = (which, label) => {
      const k = 'w' + which, t0 = e[which];
      return s('g', {class: 'hd win', tabindex: 0, role: 'slider', 'data-k': k, 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': 65535, 'aria-valuenow': t0, 'aria-valuetext': mmss(t0),
        on: {pointerdown: ev => drag(E, ev, k, (t, g, sh) => { winSet(r, which, snap(t, 5, sh)); E.say(`${label} ${mmss(r.end[which])}`) }),
          keydown: ev => keys(E, ev, k, {dt: dd => winSet(r, which, t0 + dd)}), focus: () => E.say(`${label} ${mmss(t0)}`)}},
      s('rect', {class: 'hit', x: x(t0) - 12, y: T, width: 24, height: H - T - B}), s('rect', {class: 'grip', x: x(t0) - 3, y: T + 18, width: 6, height: 22, rx: 3}));
    };
    kids.push(edge('min', 'Finish window start'), edge('max', 'Finish window end'));
  }
  if (e.target) {
    const k = 'wt';
    kids.push(s('g', {class: 'hd win', tabindex: 0, role: 'slider', 'data-k': k, 'aria-label': 'Finish target', 'aria-valuemin': 0, 'aria-valuemax': 65535, 'aria-valuenow': e.target, 'aria-valuetext': mmss(e.target),
      on: {pointerdown: ev => drag(E, ev, k, (t, g, sh) => { winSet(r, 'target', snap(t, 5, sh)); E.say(`Finish target ${mmss(r.end.target)}`) }),
        keydown: ev => keys(E, ev, k, {dt: dd => winSet(r, 'target', e.target + dd)}), focus: () => E.say(`Finish target ${mmss(e.target)}`)}},
    s('rect', {class: 'hit', x: x(e.target) - 10, y: H - B - 30, width: 20, height: 30}), s('path', {class: 'tgrip', d: `M${x(e.target) - 6},${H - B}l6,-10l6,10z`})));
  }
  // hover scrub: the readout follows the pointer over the plan
  const scrub = ev => {
    if (E.dragging) return;
    const b = ev.currentTarget.getBoundingClientRect(), t = G.t((ev.clientX - b.left) * (G.W / b.width));
    if (t < 0 || t > G.tMax) return;
    let i = st.findIndex(s0 => t >= s0.at && t <= endOf(s0));
    if (i < 0) i = st.reduce((a, s0, j) => s0.at <= t ? j : a, 0);
    let g = 0, p = 0;
    for (const s0 of st) { if (!isWater(s0.kind)) continue; if (t >= endOf(s0)) { g = p = s0.to; continue } if (t > s0.at) g = p + (s0.to - p) * (t - s0.at) / Math.max(1, s0.duration); break }
    E.say(`${mmss(t)} · ${stepName(st, i)} · ${g1(g)} g${aim(st, i) != null ? ` · aim ${g1(aim(st, i))} g/s` : ''}`);
  };
  return s('svg', {class: 'plot', 'data-plan': 1, viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'group', 'aria-label': 'Plan: water in grams against time. Each step handle moves its end time and water target.',
    preserveAspectRatio: 'none', style: `aspect-ratio:${W}/${H}`, on: {pointermove: scrub}}, kids);
}
function winSet(r, which, t) {
  const e = r.end;
  t = Math.max(0, Math.min(65535, Math.round(t)));
  if (which === 'min') e.min = Math.min(t, e.max);
  if (which === 'max') e.max = Math.max(t, e.min);
  if (which === 'target') e.target = e.max ? Math.min(e.max, Math.max(e.min, t)) : t;
  if (e.target && e.max && (e.target < e.min || e.target > e.max)) e.target = Math.min(e.max, Math.max(e.min, e.target));
}

// The step lane's layout, kept pure so it can be tested without a browser.
// bars: [{x0, x1, num, full, aim, lap}] in lane units (1 unit = 1 CSS px: the
// lane is drawn at its own width). A bar that only looks like it overlaps the
// one before (an instant step drawn 4 units wide, or two at the same second) is
// nudged right; a real overlap in time stays drawn as one (it is flagged).
// A label goes inside its bar when it fits; otherwise it drops to the row under
// the bars, centred on the bar where it can be and pushed aside, with a leader,
// where a neighbour's label is in the way. An aim is drawn under its bar only
// where no step number needs the room. Character widths are generous estimates
// for the lane's 12 px (labels) and 11 px (aims) tabular figures.
const LANE = {H: 62, ROW: 52, CH: 7.4, ACH: 6.4, GAP: 3};
// Where the total water line names itself (baseline y): beside the axis, or at the line's right end
// when a handle (water step dot, finish window grip; about 10 units round) would sit on the words.
function totalLabelAt(text, left, right, y, handles) {
  const w = text.length * LANE.ACH + 4, at = [[left + 6, 'start'], [right, 'end']];
  const hit = ([x0, a]) => { const l = a === 'start' ? x0 : x0 - w; return handles.some(([cx, cy]) => cx + 10 >= l && cx - 10 <= l + w && cy + 10 >= y - 12 && cy - 10 <= y + 3) };
  return at.find(c => !hit(c)) || at[1];
}
function laneLayout(bars, left, right) {
  const {CH, ACH, GAP} = LANE, out = [];
  let prevEnd = -Infinity;
  bars.forEach((b, i) => {
    const w = Math.max(4, b.x1 - b.x0), lapPrev = i > 0 && bars[i - 1].lap;
    const bx0 = !lapPrev && b.x0 < prevEnd + 1 ? Math.min(prevEnd + 1, right - w) : b.x0, bx1 = bx0 + w;
    prevEnd = Math.max(prevEnd, bx1);
    const fullW = b.full ? CH * b.full.length + 12 : Infinity, numW = CH * b.num.length;
    const o = {bx0, bx1, cx: (bx0 + bx1) / 2, numW};
    if (w > 46 && fullW <= w) Object.assign(o, {text: b.full, inside: true, lx: bx0 + 6, anchor: 'start'});
    else if (numW + 3 <= w) Object.assign(o, {text: b.num, inside: true, lx: o.cx, anchor: 'middle'});
    else Object.assign(o, {text: b.num, inside: false, lx: o.cx, anchor: 'middle'});
    out.push(o);
  });
  // The row under the bars: left to right, then right to left, so every label
  // keeps GAP from its neighbours and stays inside the lane.
  const row = out.filter(o => !o.inside);
  for (let k = 0; k < row.length; k++) {
    const o = row[k], lo = Math.max(left + o.numW / 2, k ? row[k - 1].lx + (row[k - 1].numW + o.numW) / 2 + GAP : -Infinity);
    o.lx = Math.max(o.lx, lo);
  }
  for (let k = row.length - 1; k >= 0; k--) {
    const o = row[k], hi = Math.min(right - o.numW / 2, k < row.length - 1 ? row[k + 1].lx - (row[k + 1].numW + o.numW) / 2 - GAP : Infinity);
    o.lx = Math.min(o.lx, hi);
  }
  const taken = row.map(o => [o.lx - o.numW / 2 - GAP, o.lx + o.numW / 2 + GAP]);
  out.forEach((o, i) => {
    const a = bars[i].aim;
    if (!a || o.bx1 - o.bx0 <= 40) return;
    const aw = ACH * a.length, l = o.cx - aw / 2, r = o.cx + aw / 2;
    if (l < left || r > right || taken.some(([x0, x1]) => l < x1 && r > x0)) return;
    o.aim = a; o.ax = o.cx;
    taken.push([l - GAP, r + GAP]);
  });
  return out;
}

// The step lane: one bar per step on the plan's time axis.
function stepLane(E) {
  const r = E.draft, st = r.steps, geo = G, {x, W, L} = geo, {H, ROW} = LANE, lap = overlaps(st), kids = [];
  kids.push(s('line', {class: 'g', x1: L, x2: W - geo.R, y1: H - 6, y2: H - 6}));
  const lay = laneLayout(st.map((s0, i) => {
    const x0 = x(s0.at), a = aim(st, i);
    return {x0, x1: Math.max(x0 + 4, x(endOf(s0))), num: String(i + 1), full: `${i + 1} ${KINDS[s0.kind]}`, aim: a != null ? `${g1(a)} g/s` : null, lap: lap.includes(i)};
  }), 2, W - 2);
  st.forEach((s0, i) => {
    const {bx0: x0, bx1: x1, text, inside, lx, anchor, cx} = lay[i], on = E.sel === i, k = `b${i}`, a = aim(st, i);
    const narrow = x1 - x0 < 42, pad = Math.max(0, (24 - (x1 - x0)) / 2), full = text !== String(i + 1);
    const bar = s('g', {class: ['bar', on && 'on', isWater(s0.kind) ? 'w' : 'o', s0.kind === DILUTE && 'bp', lap.includes(i) && 'lap'], tabindex: 0, role: 'button', 'data-k': k,
      // starts with the bar's visible words (number, kind), as axe's label-content rule asks
      'aria-label': `${full ? `${i + 1} ${KINDS[s0.kind]}` : `${i + 1}, ${KINDS[s0.kind]}`}${a != null ? `, aim ${g1(a)} g/s` : ''}, step ${i + 1}, ${mmss(s0.at)} to ${mmss(endOf(s0))}. Arrow keys move it in time; Enter edits it.`,
      'aria-pressed': on ? 'true' : 'false',
      on: {
        pointerdown: ev => {
          E.select(i, true);
          const t0 = geo.t(ev.offsetX != null ? ev.offsetX * (G.W / ev.currentTarget.ownerSVGElement.getBoundingClientRect().width) : 0);
          let moved = false;
          drag(E, ev, k, t => {
            // reorder: the step goes to the place its centre passes; times reflow (recipe.move)
            const mid = (st[E.sel].at + endOf(st[E.sel])) / 2 + (t - t0);
            if (Math.abs(t - t0) > 2) moved = true;
            let to = st.findIndex((o, j) => j !== E.sel && mid < (o.at + endOf(o)) / 2);
            if (to < 0) to = st.length - 1; else if (to > E.sel) to--;
            if (moved && to !== E.sel) { move(r, E.sel, to); E.sel = to; E.say(`${stepName(st, to)} moved to place ${to + 1}`) }
          });
        },
        keydown: ev => keys(E, ev, k, {dt: dd => shift(r, i, dd, E.ripple), enter: () => E.openStep(i)}),
        focus: () => E.say(readoutFor(r, i)),
      }},
    s('rect', {class: 'hit', x: x0 - pad, y: 4, width: x1 - x0 + 2 * pad, height: 34}),
    s('rect', {class: 'body', x: x0, y: 8, width: x1 - x0, height: 26, rx: Math.min(6, (x1 - x0) / 2)}),
    inside ? null : s('line', {class: 'bld', x1: cx, y1: 36, x2: lx, y2: ROW - 11}),
    s('text', {class: inside ? 'bt' : 'bt bto', x: lx, y: inside ? 25 : ROW, 'text-anchor': anchor}, text));
    // the aim under the bar is drawn beside it, not inside the button (its name says it)
    const aimT = lay[i].aim ? s('text', {class: 'ax', x: lay[i].ax, y: ROW, 'text-anchor': 'middle', 'aria-hidden': 'true'}, lay[i].aim) : null;
    const edge = (side) => {
      const ek = `e${side}${i}`, xx = side === 'l' ? x0 : x1, hx = narrow ? (side === 'l' ? x0 - pad - 18 : x1 + pad) : xx - 9;
      return s('g', {class: 'edge', tabindex: 0, role: 'slider', 'data-k': ek, 'aria-label': `${stepName(st, i)} ${side === 'l' ? 'start' : 'end'}`,
        'aria-valuemin': 0, 'aria-valuemax': 65535, 'aria-valuenow': side === 'l' ? s0.at : endOf(s0), 'aria-valuetext': mmss(side === 'l' ? s0.at : endOf(s0)),
        on: {pointerdown: ev => { ev.stopPropagation(); E.select(i, true); drag(E, ev, ek, (t, g, sh) => { side === 'l' ? setStart(r, i, snap(t, 5, sh)) : setEnd(r, i, snap(t, 5, sh), E.ripple); E.say(readoutFor(r, i)) }) },
          keydown: ev => keys(E, ev, ek, {dt: dd => side === 'l' ? setStart(r, i, s0.at + dd) : setEnd(r, i, endOf(s0) + dd, E.ripple)}), focus: () => E.say(readoutFor(r, i))}},
      s('rect', {class: 'hit', x: hx, y: 4, width: 18, height: 34}), s('rect', {class: 'grip', x: hx + 7, y: 12, width: 4, height: 18, rx: 2}));
    };
    kids.push(bar, aimT);
    if (on) kids.push(edge('l'), edge('r'));
  });
  return s('svg', {class: 'lane', viewBox: `0 0 ${W} ${H}`, width: '100%', preserveAspectRatio: 'none', style: `aspect-ratio:${W}/${H}`, role: 'group', 'aria-label': 'Step lane: one bar per step'}, kids);
}

// "Show as table": the same plan, for reading.
function planTable(r) {
  const st = r.steps, cum = cumulative(st);
  return h('table', {class: 'tbl'}, h('caption', {class: 'sr'}, 'The plan as a table'),
    h('thead', null, h('tr', null, ['Step', 'Kind', 'Start', 'End', 'Water to', 'Aim'].map(t => h('th', {scope: 'col'}, t)))),
    h('tbody', null, st.map((s0, i) => h('tr', null, h('td', null, String(i + 1)), h('td', null, KINDS[s0.kind]), h('td', null, mmss(s0.at)), h('td', null, mmss(endOf(s0))),
      h('td', null, `${g1(cum[i])} g`), h('td', null, aim(st, i) != null ? `${g1(aim(st, i))} g/s` : '–')))));
}
return {tLabel, readoutFor, planChart, LANE, totalLabelAt, laneLayout, stepLane, planTable};
})();
// ---- editor.js
const __editor = (() => {
// The pour recipe editor: plan, step lane, step fields, basics with the linked
// calculator, coffee link, About, community preview, "What changed", undo and
// redo, and save through the panel's own routes (structure, then About).
const {h, swap} = __dom;
const {api, post, token} = __api;
const {KINDS, ADVANCE, METHODS, MAX_STEPS, DILUTE, isWater, cumulative, endOf, bypassOf, saveBody, validatePour, link, scaleAll, setBypass, insert, duplicate, remove, move, setEnd, setStart, setTo, overlaps, aim, diffPour, rebase} = __recipe;
const {walkAbout, canonical, aboutMessage, adjustRule, utf8Len, ENUMS, IF_WORDS, DO_WORDS, ABOUT_DATA, ABOUT_NULL_REV, LABEL} = __about;
const {openLink, nonceList, nonceIssue, nonceUse, envelope, linkFor, hostOk, HOST_KEY} = __handoff;
const {planChart, stepLane, planTable, readoutFor, tLabel} = __plan;

const g1 = x => x == null || !Number.isFinite(+x) ? '–' : (Math.round(x * 10) / 10).toLocaleString('en', {maximumFractionDigits: 1});
const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const LINK_BANNER = 'Opened from a link. Nothing is saved until you press Save.';
let carry = null; // a notice that survives the remount after a new recipe's first save

// ---- the About form: what the inputs hold, and the block it makes
function aboutForm(a) {
  a = a || {};
  return {notes: a.notes || '', flavour: [...(a.flavour || [])], coffee: {name: '', roaster: '', origin: '', process: '', variety: '', roast: '', ...(a.coffee || {})},
    water: {name: '', tds: '', gh: '', kh: '', ...(a.water || {})}, filter: a.filter || '', brewer: a.brewer || '',
    targetTds: a.targetTds ? [...a.targetTds] : ['', ''], targetEy: a.targetEy ? [...a.targetEy] : ['', ''], restDays: a.restDays ? [...a.restDays] : ['', ''],
    grinders: clone(a.grinders || []), adjust: clone(a.adjust || []), difficulty: a.difficulty || ''};
}
// The block the form makes (empty fields left out), or null for none.
function aboutBlock(f, kind = 'pour') {
  const o = {}, put = (k, v) => { if (v !== '' && v != null) o[k] = v };
  put('notes', f.notes);
  if (f.flavour.length) o.flavour = f.flavour;
  const sub = (src, keys) => { const x = {}; for (const k of keys) if (src[k] !== '' && src[k] != null) x[k] = src[k]; return Object.keys(x).length ? x : null };
  const c = sub(f.coffee, ['name', 'roaster', 'origin', 'process', 'variety', 'roast']); if (c) o.coffee = c;
  const w = sub(f.water, ['name', 'tds', 'gh', 'kh']); if (w) o.water = w;
  if (kind === 'pour') { put('filter', f.filter); put('brewer', f.brewer) }
  for (const k of ['targetTds', 'targetEy', 'restDays']) { const p = f[k]; if (p[0] !== '' || p[1] !== '') o[k] = p.map(v => v === '' ? null : v) }
  const gr = f.grinders.filter(x => x.name !== '' || x.setting !== '').map(x => { const y = {}; if (x.name !== '') y.name = x.name; if (x.setting !== '') y.setting = x.setting; return y });
  if (gr.length) o.grinders = gr;
  const ad = f.adjust.filter(x => x.if || x.do || x.note).map(x => { const y = {}; if (x.if) y.if = x.if; if (x.do) y.do = x.do; if (x.note) y.note = x.note; return y });
  if (ad.length) o.adjust = ad;
  put('difficulty', f.difficulty);
  return Object.keys(o).length ? o : null;
}
function aboutState(f, kind) {
  const b = aboutBlock(f, kind);
  if (!b) return {block: null, canon: 'null', errors: []};
  const r = walkAbout(b, kind, true);
  return {block: b, canon: r.value ? canonical(r.value) : null, errors: r.errors};
}
// A pour recipe from GET one, as the editor holds it.
const fromServer = d => ({name: d.name || '', author: d.author || '', method: d.method ?? 0, dose: d.dose, water: d.water, temperature: d.temperature, grind: d.grind,
  end: {mode: d.end?.mode ?? 0, target: d.end?.target || 0, min: d.end?.min || 0, max: d.end?.max || 0},
  grinder: {rpm: d.grinder?.rpm ?? null, feeder: d.grinder?.feeder ?? null, preset: d.grinder?.preset ?? null},
  coffee: d.coffee === undefined ? null : d.coffee,
  steps: (d.steps || []).map((s, i) => ({kind: s.kind, at: s.at, duration: s.duration, to: s.to, instruction: s.instruction || '', advance: s.advance || 0, src: i}))});
// A link's recipe (6.7 shape, no panel-local fields) as the editor holds it.
const fromLink = r => ({...fromServer({...r, coffee: null}), steps: r.steps.map(s => ({kind: s.kind, at: s.at, duration: s.duration, to: s.to, instruction: s.instruction || '', advance: s.advance || 0}))});
const fieldOf = sentence => {
  const m = /^Step (\d+): (start)?/.exec(sentence);
  if (m) return `steps[${m[1] - 1}].${m[2] ? 'at' : 'to'}`;
  for (const [re, f] of [[/^Name|name\.$/, 'name'], [/^Author/, 'author'], [/brewing method/, 'method'], [/^Temperature|Kettle temperature/, 'temperature'], [/^Grind/, 'grind'],
    [/^Bypass/, 'bypass'], [/^Window/, 'end'], [/^Burr/, 'grinder.rpm'], [/^Dose|dose between/, 'dose'], [/^Water/, 'water'], [/coffee/, 'coffee'], [/step/i, 'steps']]) if (re.test(sentence)) return f;
  return '';
};

function createEditor(el, {mode, route, site}) {
  const E = {el, mode, route, kind: 'pour', phase: 'loading', sel: 0, ripple: true, tab: 'plan', undo: [], redo: [], raw: {}, server: {}, notes: [], lk: null,
    beans: null, current: '', busy: '', dialog: null, readoutText: '', table: false, dead: false, dragging: false, request: token()};
  const root = h('div', {class: 'sqs'});
  el.replaceChildren(root);
  const live = h('div', {class: 'sr', 'aria-live': 'polite', role: 'status'});
  // ---- history
  let gestureKey = null;
  const snap = () => JSON.stringify({d: E.draft, a: E.about, sel: E.sel});
  E.gesture = key => { if (key !== gestureKey) { E.undo.push(snap()); if (E.undo.length > 100) E.undo.shift(); E.redo = []; gestureKey = key } };
  const restore = j => { const o = JSON.parse(j); E.draft = o.d; E.about = o.a; E.sel = Math.min(o.sel, E.draft.steps.length - 1); gestureKey = null; E.render() };
  E.undoIt = () => { if (E.undo.length) { E.redo.push(snap()); restore(E.undo.pop()); E.say('Undone') } };
  E.redoIt = () => { if (E.redo.length) { E.undo.push(snap()); restore(E.redo.pop()); E.say('Redone') } };
  E.say = t => { if (t === E.readoutText) return; E.readoutText = t; const o = root.querySelector('.sqro'); if (o) o.textContent = t };
  E.select = (i, quiet) => { E.sel = i; if (!quiet) E.render() };
  E.openStep = i => { E.sel = i; E.tab = 'plan'; E.render(); const f = root.querySelector('[data-k="st-kind"]'); if (f) f.focus() };
  // ---- derived
  const aboutNow = () => aboutState(E.about, E.kind);
  const recipeErrors = () => { const m = {}; for (const e of validatePour(E.draft)) if (!m[e.field]) m[e.field] = e.text; return m };
  E.isDirty = () => E.phase === 'ready' && (!E.id || !same(saveBody(E.draft), saveBody(E.base.recipe)) || aboutNow().canon !== E.base.aboutCanon);
  const changes = () => {
    const name = c => c == null ? 'Ask when brewing' : c === '' ? 'Without coffee' : (E.beans || []).find(b => b.id === c)?.name || 'a coffee';
    const out = E.base ? diffPour(E.base.recipe, E.draft, name) : [];
    const a = aboutNow();
    if (a.canon !== E.base?.aboutCanon) out.push(a.block ? 'About this recipe: changed' : 'About this recipe: removed');
    return out;
  };
  const markDirty = () => { if (E.isDirty()) el.setAttribute('data-dirty', '1'); else el.removeAttribute('data-dirty') };
  const beforeUnload = e => { if (E.isDirty()) { e.preventDefault(); e.returnValue = '' } };
  addEventListener('beforeunload', beforeUnload);
  const onKey = e => {
    if (E.dead || !el.isConnected) return;
    const mod = e.ctrlKey || e.metaKey, t = e.target, text = t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !['checkbox', 'radio', 'button'].includes(t.type)));
    if (!mod || text || !el.contains(t)) return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); E.undoIt() } else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); E.redoIt() }
  };
  document.addEventListener('keydown', onKey);
  let lastW = 0;
  const onResize = () => { if (E.dead || !el.isConnected) return; if (Math.abs(el.clientWidth - lastW) > 8) E.render(); else if (E.phase === 'ready') fit() };
  addEventListener('resize', onResize);
  E.unmount = () => { E.dead = true; removeEventListener('beforeunload', beforeUnload); document.removeEventListener('keydown', onKey); removeEventListener('resize', onResize); el.removeAttribute('data-dirty') };

  // ---- loading
  async function load() {
    const [path, q] = route.split('?'), qs = new URLSearchParams(q || ''), parts = path.split('/');
    if (site) return site.load(E, parts, qs);
    if (parts[0] === 'import') return importLink(qs.get('d') || '');
    if (parts[0] !== 'pour') return fail('This page of the studio does not exist.');
    const id = parts[1] && parts[1] !== 'new' ? parts[1] : '', from = parts[1] === 'new' ? qs.get('from') || '' : '';
    const r = await api('/api/recipes/one' + (id || from ? '?id=' + encodeURIComponent(id || from) : ''));
    if (!r.ok) return fail(r.status === 404 ? 'This recipe is not on the panel.' : r.error);
    const d = r.data, rec = fromServer(d), about = d.aboutV1 || null;
    if (id && !d.builtin) Object.assign(E, {id, base: {recipe: clone(rec), rev: d.rev, aboutRev: d.aboutRev || ABOUT_NULL_REV, aboutCanon: about ? canonical(about) : 'null', aboutInvalid: !!d.aboutInvalid}});
    else {
      // New: a plain starting point, or a copy of a recipe (6.7 from; a built-in is always edited as a copy).
      const src = id || from;
      if (src) { rec.name = (rec.name + ' copy').slice(0, 47); E.from = src }
      else { rec.name = ''; rec.author = '' }
      E.id = '';
      E.base = {recipe: clone(rec), rev: '', aboutRev: src ? d.aboutRev || ABOUT_NULL_REV : ABOUT_NULL_REV, aboutCanon: src && about ? canonical(about) : 'null'};
      if (src) E.notes.push({kind: 'info', text: d.builtin ? 'Built-in recipes stay as they are. Saving makes your own copy.' : 'Saving makes a new recipe, a copy of this one.'});
    }
    if (d.aboutInvalid) E.notes.push({kind: 'warn', text: 'The About notes stored with this recipe break the rules, so they are not shown. Saving new notes replaces them.'});
    E.draft = rec; E.about = aboutForm(about);
    await extras();
    ready();
  }
  async function extras() {
    if (site || E.dead) return;
    const b = await api('/api/beans');
    E.beans = b.ok ? b.data.items || [] : null;
    const s = await api('/api/state');
    if (s.ok) E.current = s.data.config?.currentBean || '';
  }
  async function importLink(d) {
    const got = openLink(d, {now: Math.floor(Date.now() / 1000), nonces: nonceList(), kinds: ['pour']});
    if (got.outcome === 'refuse') return fail(got.message, got.code);
    const rec = fromLink(got.recipe);
    E.link = got;
    E.notes.push({kind: 'info', link: 1, text: LINK_BANNER + (got.targetIgnored ? ' This link cannot change an existing recipe, so it opens as a new one.' : '')});
    if (got.aboutDropped) E.notes.push({kind: 'warn', text: `The About notes in this link were left out: ${aboutMessage(got.aboutDropped)}`});
    let about = got.aboutV1 ? JSON.parse(got.aboutV1) : null;
    if (got.outcome === 'edit') {
      const r = await api('/api/recipes/one?id=' + encodeURIComponent(got.id));
      if (!r.ok) return fail(r.status === 404 ? 'The recipe this link edits is no longer on the panel.' : r.error);
      const cur = fromServer(r.data);
      // The fields a link cannot carry stay the panel's: coffee, grinder preset, step sources.
      rec.coffee = cur.coffee; rec.grinder.preset = cur.grinder.preset;
      rec.steps.forEach((s, i) => { if (cur.steps[i] && cur.steps[i].kind === s.kind) s.src = i });
      E.id = got.id;
      E.base = {recipe: cur, rev: got.rev, aboutRev: got.aboutRev, aboutCanon: r.data.aboutV1 ? canonical(r.data.aboutV1) : 'null'};
      // A link without usable notes never removes the recipe's own: they stay, and the page says so.
      if (!about && r.data.aboutV1) { about = r.data.aboutV1; E.notes.push({kind: 'info', keep: 1, text: 'This link carries no usable About notes, so the recipe keeps its own.'}) }
    } else {
      E.id = '';
      E.base = {recipe: clone(rec), rev: '', aboutRev: ABOUT_NULL_REV, aboutCanon: 'null', fromLink: true};
    }
    E.draft = rec;
    E.about = aboutForm(about);
    await extras();
    ready();
  }
  function fail(text, code) { E.phase = 'error'; E.msg = text; E.code = code; E.render() }
  function ready() {
    E.phase = 'ready';
    if (carry) { if (carry.keepAbout) E.about = aboutForm(carry.keepAbout); E.notes.unshift(carry); carry = null }
    E.render();
  }
  E.fail = fail; E.ready = ready; E.extras = extras;

  // ---- actions
  const edit = (key, fn) => { E.gesture(key); const r = fn(); E.server = {}; E.render(); return r };
  E.edit = edit;
  E.paintPlan = () => {
    const box = root.querySelector('.plotwrap'), lane = root.querySelector('.lanewrap');
    if (box) box.replaceChildren(planChart(E, box.clientWidth || 600, phone()));
    if (lane) lane.replaceChildren(stepLane(E));
    const o = root.querySelector('.sqro'); if (o) o.textContent = E.readoutText;
    markDirty();
  };
  const phone = () => matchMedia('(max-width: 760px)').matches;

  async function save() {
    const errs = recipeErrors(), a = aboutNow();
    if (Object.keys(errs).length || a.errors.length) {
      E.notes = E.notes.filter(n => !n.check);
      E.notes.push({kind: 'bad', check: 1, text: `Fix ${Object.keys(errs).length + a.errors.length === 1 ? 'the field marked below' : 'the fields marked below'} before saving.`});
      E.tab = Object.keys(errs).length ? (Object.keys(errs)[0].startsWith('steps') ? 'plan' : 'basics') : 'about';
      E.render();
      const f = root.querySelector('[aria-invalid="true"]'); if (f) f.focus();
      return;
    }
    E.opener = 'save'; E.dialog = 'review'; E.render();
  }
  async function commit() {
    // A new attempt replaces the last attempt's outcome: never "Saved" beside "unknown".
    E.dialog = null; E.busy = 'save'; E.refocus = true; E.notes = E.notes.filter(n => !n.result && !n.uncertain); E.render();
    if (site) { await site.save(E); E.busy = ''; return E.render() }
    const wasNew = !E.id, body = saveBody(E.draft, {keepSrc: !!(E.id || E.from)});
    const structure = wasNew || !same(saveBody(E.draft), saveBody(E.base.recipe));
    let id = E.id, msg = null;
    if (structure) {
      const req = id ? {id, rev: E.base.rev, recipe: body} : Object.assign({request: E.request, recipe: body}, E.from ? {from: E.from} : {});
      const r = await post('/api/recipes/save', req);
      if (!r.ok) {
        E.busy = '';
        if (r.uncertain) E.notes.push({kind: 'warn', uncertain: 1, text: wasNew ? 'The panel did not answer. Your draft is kept; saving again will not add it twice.'
          : 'The panel did not answer, so whether this was saved is unknown. Your edits are kept. Save again: if the first save reached the panel, the studio reads the recipe again before changing anything.'});
        else if (r.reason === 'changed') await reread('This recipe changed on the panel. It was read again with your edits kept; check them and save again.');
        else if (r.reason === 'builtin') { E.from = E.id; E.id = ''; E.notes.push({kind: 'info', text: 'Built-in recipes stay as they are. Save again to make your own copy.'}) }
        else { const f = fieldOf(r.error); if (f) E.server[f] = r.error; E.notes.push({kind: 'bad', text: r.error}) }
        return E.render();
      }
      id = r.data.id;
    }
    // About (16.7): sent only when this editor changed it - for a new recipe, when it differs from the block the
    // copy inherited (16.2) - against the aboutRev it read. Notes changed elsewhere are never sent back unread.
    const a = aboutNow(), said = structure ? 'Saved. ' : '', canonOf = d => d.aboutV1 ? canonical(d.aboutV1) : 'null';
    const one = () => api('/api/recipes/one?id=' + encodeURIComponent(id));
    let now = await one(), aboutLost = false;
    const stored = now.ok ? canonOf(now.data) : null, mine = wasNew || a.canon !== E.base.aboutCanon;
    if (now.ok && mine && a.canon !== stored) {
      const rev = wasNew ? now.data.aboutRev : E.base.aboutRev;
      const r = await post('/api/recipes/about', {id, aboutRev: rev, aboutV1: a.block ? JSON.parse(a.canon) : null});
      now = await one();
      // A lost answer is settled by reading back: the notes are saved only when the panel holds them.
      if (!r.ok && !(r.uncertain && now.ok && canonOf(now.data) === a.canon)) {
        aboutLost = true;
        if (r.uncertain) msg = now.ok ? `${said}The notes were not saved: the panel did not answer, and it does not hold them. Your notes are kept; save again to keep them.`
          : `${said}The panel did not answer, so whether the notes were saved is unknown. Your notes are kept; open the recipe again to check.`;
        else if (r.reason === 'changed') msg = `${said}The notes were not saved: they changed on the panel. Your notes are kept; saving again replaces the notes changed there.`;
        else if (r.data.field) msg = `${said}The notes were not saved: ${aboutMessage({rule: r.data.rule, field: r.data.field})}`;
        else msg = `${said}The notes were not saved: ${r.error.replace(/\.$/, '')}.`;
        if (r.data.field) E.server[r.data.field] = aboutMessage({rule: r.data.rule, field: r.data.field});
      }
    } else if (!now.ok) msg = structure ? 'Saved, but the recipe could not be read back. Open it again to check.' : 'The recipe could not be read, so the notes were not saved. Try again.';
    else if (!mine && stored !== E.base.aboutCanon) E.notes.push({kind: 'info', keep: 1, text: 'The About notes changed on the panel meanwhile. The studio shows them as they are now.'});
    if (E.link?.nonce) nonceUse(E.link.nonce);
    E.busy = '';
    const note = {kind: msg ? 'warn' : 'good', result: 1, text: msg || (wasNew ? 'Recipe saved on the panel.' : 'Saved on the panel.')};
    // A new recipe, or an edit opened from a link: the studio reopens at the recipe's own address.
    if (wasNew || E.link) {
      carry = note;
      if (aboutLost) carry.keepAbout = aboutBlock(E.about);
      el.removeAttribute('data-dirty'); E.base = null; E.phase = 'saved';
      location.hash = '#/studio/pour/' + encodeURIComponent(id);
      return;
    }
    if (now.ok) {
      const keep = aboutLost ? clone(E.about) : null;
      E.base = {recipe: fromServer(now.data), rev: now.data.rev, aboutRev: now.data.aboutRev, aboutCanon: canonOf(now.data)};
      E.draft = fromServer(now.data); E.about = keep || aboutForm(now.data.aboutV1);
      E.undo = []; E.redo = []; gestureKey = null;
    }
    E.notes = E.notes.filter(n => n.kind !== 'bad' && !n.link && !n.uncertain && !(n.kind === 'good'));
    E.notes.push(note);
    E.render();
  }
  async function reread(text) {
    const r = await api('/api/recipes/one?id=' + encodeURIComponent(E.id));
    if (!r.ok) { E.notes.push({kind: 'bad', text: r.error}); return }
    const theirs = fromServer(r.data), aboutCanon = r.data.aboutV1 ? canonical(r.data.aboutV1) : 'null';
    E.draft = rebase(E.base.recipe, E.draft, theirs);
    if (E.draft.steps.length !== theirs.steps.length) E.draft.steps.forEach((s, i) => { if (!theirs.steps[s.src]) delete s.src });
    // The About is rebased too: unedited notes take the panel's; edited ones stay, and the owner is told.
    const edited = aboutNow().canon !== E.base.aboutCanon;
    if (aboutCanon !== E.base.aboutCanon) {
      if (!edited) E.about = aboutForm(r.data.aboutV1);
      else text += ' The About notes changed there too: saving replaces them with yours.';
    }
    E.base = {recipe: theirs, rev: r.data.rev, aboutRev: r.data.aboutRev, aboutCanon};
    E.notes.push({kind: 'warn', text});
  }
  async function brew() {
    if (E.isDirty() || !E.id) return;
    E.busy = 'brew'; E.render();
    const r = await post('/api/recipes/use', {id: E.id});
    E.busy = '';
    if (r.ok) { location.hash = '#/brew'; return }
    E.notes.push({kind: r.uncertain ? 'warn' : 'bad', text: r.uncertain ? 'The panel did not answer. Check Brew on the panel before trying again.' : r.error});
    E.render();
  }
  function discard() {
    if (E.link?.nonce) nonceUse(E.link.nonce);
    el.removeAttribute('data-dirty'); E.phase = 'saved';
    location.hash = E.id ? '#/recipes/pour/' + encodeURIComponent(E.id) : '#/recipes/pour';
  }
  // "Edit on sipquel.com": a link with this panel's nonce, so the site can send the edit back (STUDIO.md 6).
  function editOnSite() {
    const n = nonceIssue({kind: 'pour', id: E.id, rev: E.base.rev, aboutRev: E.base.aboutRev});
    const host = location.hostname;
    const env = envelope({recipe: saveBody(E.base.recipe), aboutV1: E.base.aboutCanon !== 'null' ? JSON.parse(E.base.aboutCanon) : undefined, target: n ? {id: E.id, nonce: n} : undefined, host: hostOk(host) ? host : undefined});
    location.href = linkFor(env, 'https://sipquel.com/studio/#/import?d=');
  }
  // "Add as a new coffee": pre-fills the companion's coffee form; the owner saves it there.
  async function addCoffee() {
    const c = aboutBlock(E.about)?.coffee;
    if (!c) return;
    let had = null;
    try { had = JSON.parse(sessionStorage.getItem('sq-bean-draft')) } catch (e) { had = null }
    if (had?.$new && had.name && !confirm('Replace the coffee you started adding?')) return;
    if (E.isDirty() && !confirm('Leave the studio without saving? Your changes will be lost.')) return;
    const draft = {name: c.name || '', roaster: c.roaster || '', origin: c.origin || '', process: c.process || '', variety: c.variety || '', roast: c.roast || '',
      roastDate: '', startWeight: '', price: '', currency: '', notes: aboutBlock(E.about)?.flavour?.join(', ') || '', decaf: false, $new: true, $from: 'studio', request: 'w' + token().slice(1, 20), $dirty: true};
    try { sessionStorage.setItem('sq-bean-draft', JSON.stringify(draft)) } catch (e) { E.notes.push({kind: 'bad', text: 'This browser would not keep the draft. Add the coffee on the Beans page.'}); return E.render() }
    el.removeAttribute('data-dirty'); E.phase = 'saved';
    location.hash = '#/beans/new';
  }

  // ---- fields
  const errId = k => 'sqe-' + k.replace(/[^a-z0-9]+/gi, '-');
  const errFor = (k, errs) => errs[k] || E.server[k] || '';
  function fieldBox(k, label, control, err, hint, extra) {
    return h('div', {class: ['fld', err && 'bad']}, h('label', {for: 'sq-' + errId(k)}, label, extra || null), control,
      err ? h('p', {class: 'err', id: errId(k)}, err) : hint ? h('p', {class: 'hint', id: errId(k)}, hint) : null);
  }
  function numInput(k, label, get, set, {err, hint, unit, step = 1, big = 10, min = -Infinity, max = Infinity, blank, stepper, dec = 1, empty} = {}) {
    const v = get(), raw = E.raw[k], shown = raw != null ? raw : v == null || (blank && v === 0) ? '' : String(dec ? Math.round(v * 10 ** dec) / 10 ** dec : v);
    const id = 'sq-' + errId(k);
    const apply = txt => {
      const t = txt.trim(), x = t === '' ? (blank ? (blank === 'null' ? null : 0) : NaN) : Number(t.replace(',', '.'));
      if (t !== '' && !Number.isFinite(x)) { E.raw[k] = txt; E.server[k] = 'Enter a number.'; E.render(); return }
      if (t === '' && !blank) { E.raw[k] = txt; E.server[k] = 'Enter a number.'; E.render(); return }
      E.raw[k] = txt; delete E.server[k];
      edit(k, () => set(x));
    };
    const input = h('input', {id, class: 'in', type: 'text', inputmode: 'decimal', autocomplete: 'off', 'data-k': k, value: shown, 'aria-invalid': err ? 'true' : null,
      'aria-describedby': err || hint ? errId(k) : null, placeholder: empty ?? (blank && blank !== 'null' ? 'None' : blank === 'null' ? 'Keep current' : null),
      on: {input: e => apply(e.target.value), blur: () => { if (E.raw[k] != null) { delete E.raw[k]; gestureKeyReset(); E.render() } },
        keydown: e => { const d = {ArrowUp: 1, ArrowDown: -1}[e.key]; if (d && Number.isFinite(+v)) { e.preventDefault(); delete E.raw[k]; edit(k, () => set(Math.min(max, Math.max(min, (+v || 0) + d * (e.shiftKey ? big : step))))) } }}});
    const ctl = stepper ? h('div', {class: 'stp'},
      h('button', {type: 'button', class: 'sb', 'data-k': k + '-dn', 'aria-label': `${label} down`, on: {click: () => { delete E.raw[k]; edit(k, () => set(Math.max(min, (+v || 0) - step))) }}}, '−'),
      input, unit ? h('span', {class: 'unit'}, unit) : null,
      h('button', {type: 'button', class: 'sb', 'data-k': k + '-up', 'aria-label': `${label} up`, on: {click: () => { delete E.raw[k]; edit(k, () => set(Math.min(max, (+v || 0) + step))) }}}, '+'))
      : h('div', {class: 'inu'}, input, unit ? h('span', {class: 'unit'}, unit) : null);
    return fieldBox(k, label, ctl, err, hint);
  }
  const gestureKeyReset = () => { gestureKey = null };
  function textInput(k, label, get, set, max, {err, hint, area, placeholder} = {}) {
    const v = get() || '', n = utf8Len(v.trim()), left = max - n;
    const id = 'sq-' + errId(k);
    const attrs = {id, class: 'in', 'data-k': k, value: v, 'aria-invalid': err || left < 0 ? 'true' : null, 'aria-describedby': (err || hint || left < 0 ? errId(k) + ' ' : '') + errId(k) + '-c', placeholder,
      on: {input: e => edit(k, () => set(e.target.value)), blur: () => { gestureKeyReset(); const t = v.trim(); if (t !== v) { set(t); E.render() } }}};
    const ctl = area ? h('textarea', {...attrs, rows: 3}) : h('input', {...attrs, type: 'text', autocomplete: 'off'});
    if (area) ctl.value = v;
    return fieldBox(k, label, ctl, err || (left < 0 ? `${label} can be ${max} bytes at most (${n} now).` : ''), hint,
      h('span', {class: ['cnt', left < 0 && 'over'], id: errId(k) + '-c', 'aria-live': left < 8 ? 'polite' : null}, left < 0 ? `${-left} over` : `${left} left`));
  }
  function select(k, label, value, opts, set, {err} = {}) {
    return fieldBox(k, label, h('select', {id: 'sq-' + errId(k), class: 'in', 'data-k': k, 'aria-invalid': err ? 'true' : null, 'aria-describedby': err ? errId(k) : null,
      on: {change: e => edit(k + Math.random(), () => set(e.target.value))}}, opts.map(([v, t]) => h('option', {value: v, selected: String(v) === String(value)}, t))), err);
  }
  function seg(label, value, opts, set, k) {
    return h('div', {class: 'seg', role: 'radiogroup', 'aria-label': label}, opts.map(([v, t], i) => h('button', {type: 'button', role: 'radio', 'aria-checked': String(v === value), 'data-k': `${k}-${i}`,
      tabindex: v === value || (value == null && !i) ? 0 : -1,
      on: {click: () => edit(`${k}${Math.random()}`, () => set(v)),
        keydown: e => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); const j = (i + d + opts.length) % opts.length; edit(`${k}${Math.random()}`, () => set(opts[j][0])); const b = root.querySelector(`[data-k="${k}-${j}"]`); if (b) b.focus() } }}}, t)));
  }
  const btn = (label, onclick, {cls = 's', dis, k, aria, busy} = {}) => h('button', {type: 'button', class: ['btn', cls], disabled: !!dis, 'data-k': k, 'aria-label': aria, 'aria-busy': busy ? 'true' : null, on: {click: onclick}}, label);

  // ---- views
  function header() {
    const dirty = E.isDirty(), n = E.phase === 'ready' ? changes().length : 0, title = E.draft?.name?.trim() || (E.id ? 'Recipe' : 'New recipe');
    const backTo = site ? '#/' : E.id ? '#/recipes/pour/' + encodeURIComponent(E.id) : '#/recipes/pour';
    return h('div', {class: 'hdr'},
      h('div', {class: 'ttl'}, h('a', {class: 'bk', href: backTo, 'data-k': 'back'}, '‹ ', site ? 'Drafts' : E.id ? 'Recipe' : 'Recipes'),
        h('h1', {class: 'h1', tabindex: -1, 'data-k': 'ttl'}, title), h('p', {class: 'sub'}, site ? 'Recipe studio · drafts in this browser' : `Recipe studio · ${E.id ? 'editing on the panel' : 'new recipe'}`)),
      h('div', {class: 'acts'},
        btn('Undo', E.undoIt, {cls: 'g sm', dis: !E.undo.length, k: 'undo', aria: 'Undo (Ctrl+Z)'}), btn('Redo', E.redoIt, {cls: 'g sm', dis: !E.redo.length, k: 'redo', aria: 'Redo (Ctrl+Shift+Z)'}),
        btn(`What changed${n ? ` (${n})` : ''}`, () => { E.opener = 'diff'; E.dialog = 'diff'; E.render() }, {cls: 'o sm', dis: !n, k: 'diff'}),
        phone() ? null : saveBtns(dirty)));
  }
  function saveBtns(dirty) {
    return [btn(site ? 'Save draft' : 'Save', save, {cls: 'p', dis: !!E.busy || (!dirty && E.id), k: 'save', busy: E.busy === 'save'}),
      site ? null : btn('Brew this', brew, {cls: 's', dis: !!E.busy || dirty || !E.id || E.mode === 'site', k: 'brew', busy: E.busy === 'brew', aria: dirty || !E.id ? 'Brew this (save first)' : 'Brew this'})];
  }
  function notices() {
    return E.notes.length ? h('div', {class: 'notes'}, E.notes.map((n, i) => h('div', {class: ['banner', n.kind], role: n.kind === 'bad' ? 'alert' : 'status'},
      h('span', {class: 'grow'}, n.text), n.kind === 'info' && !n.keep ? null : btn('Dismiss', () => { E.notes.splice(i, 1); E.render() }, {cls: 'g sm', k: 'nd' + i, aria: 'Dismiss this message'})))) : null;
  }
  function planCard(errs) {
    const r = E.draft, st = r.steps, i = Math.min(E.sel, st.length - 1), s0 = st[i], lap = overlaps(st);
    const w = (root.querySelector('.plotwrap')?.clientWidth) || Math.max(300, (el.clientWidth || 900) * (phone() ? 1 : innerWidth >= 1100 ? 0.6 : 1) - 48);
    const plot = h('div', {class: 'plotwrap'}, planChart(E, w, phone())), lane = h('div', {class: 'lanewrap'}, stepLane(E));
    return h('section', {class: 'card plan', 'aria-labelledby': 'sq-plan-h'},
      h('div', {class: 'ch'}, h('h2', {id: 'sq-plan-h'}, 'Plan'), h('span', {class: 'meta'}, 'water in grams'), h('span', {class: 'sp'}),
        h('label', {class: 'tog'}, h('input', {type: 'checkbox', checked: E.ripple, 'data-k': 'ripple', on: {change: e => { E.ripple = e.target.checked; E.render() }}}), ' Shift later steps'),
        btn(E.table ? 'Show as chart' : 'Show as table', () => { E.table = !E.table; E.render() }, {cls: 'g sm', k: 'tbl'})),
      E.table ? planTable(r) : [plot, lane],
      h('p', {class: 'sqro', 'aria-live': 'polite'}, E.readoutText || readoutFor(r, i)),
      h('p', {class: 'hint'}, phone() ? 'Drag a dot to change when a step ends and how much water it reaches. Or use the step fields below.'
        : 'Drag a dot: right for a longer step, up for more water. Drag a bar to reorder; drag its edges to change its start or end. Keyboard: Tab to a handle, arrows nudge (Shift for 5 s or 10 g), Enter edits the step.'),
      lap.length ? h('p', {class: 'warnline'}, `Steps ${lap.map(x => `${x + 1} and ${x + 2}`).join(', ')} overlap in time. The panel accepts it; drag the later one to tidy the plan.`) : null,
      errs.steps ? h('p', {class: 'err'}, errs.steps) : null,
      stepEditor(i, s0, errs));
  }
  function stepEditor(i, s0, errs) {
    const r = E.draft, st = r.steps, p = `steps[${i}].`, cum = cumulative(st), a = aim(st, i);
    const nav = h('div', {class: 'snav'},
      btn('‹', () => { E.sel = Math.max(0, i - 1); E.render() }, {cls: 'g sm icon', dis: !i, k: 'sprev', aria: 'Previous step'}),
      h('h3', {id: 'sq-step-h'}, `Step ${i + 1} of ${st.length} · ${KINDS[s0.kind]}`),
      btn('›', () => { E.sel = Math.min(st.length - 1, i + 1); E.render() }, {cls: 'g sm icon', dis: i === st.length - 1, k: 'snext', aria: 'Next step'}));
    const kinds = KINDS.map((k, j) => [j, k]);
    return h('div', {class: 'step', role: 'group', 'aria-labelledby': 'sq-step-h'}, nav,
      h('div', {class: 'grid3'},
        select('st-kind', 'Kind', s0.kind, kinds, v => { s0.kind = +v; if (isWater(s0.kind) && s0.to < (i ? cum[i - 1] : 0)) s0.to = i ? cum[i - 1] : 0 }, {err: errFor(p + 'kind', errs)}),
        isWater(s0.kind) ? numInput(p + 'to', s0.kind === DILUTE ? 'Water to (with bypass)' : 'Water to', () => s0.to, v => setTo(r, i, v), {err: errFor(p + 'to', errs), unit: 'g', stepper: true, big: 10, hint: a != null ? `Pours ${g1(s0.to - (i ? cum[i - 1] : 0))} g · aim ${g1(a)} g/s` : ''}) : h('div', {class: 'fld'}, h('span', {class: 'lbl'}, 'Water'), h('p', {class: 'hint'}, 'No water in this step.')),
        numInput(p + 'at', 'Start', () => s0.at, v => setStart(r, i, v), {err: errFor(p + 'at', errs), unit: 's', stepper: true, big: 5, min: 0, dec: 0, hint: tLabel(s0.at)}),
        numInput(p + 'duration', 'Duration', () => s0.duration, v => setEnd(r, i, s0.at + Math.max(0, v), E.ripple), {err: errFor(p + 'duration', errs), unit: 's', stepper: true, big: 5, min: 0, dec: 0, hint: `ends ${tLabel(endOf(s0))}`})),
      h('div', {class: 'fld'}, h('span', {class: 'lbl', id: 'sq-adv'}, 'Advance'), seg('Advance', s0.advance || 0, ADVANCE.map((t, j) => [j, t]), v => { s0.advance = v }, 'adv'),
        h('p', {class: 'hint'}, ['Moves on by itself when the step is done.', 'Moves on when its time is up.', 'Moves on when the panel sees the event (a lift, a press).', 'Waits for a tap on the panel.'][s0.advance || 0])),
      textInput(p + 'instruction', 'Instruction', () => s0.instruction, v => { s0.instruction = v }, 63, {err: errFor(p + 'instruction', errs)}),
      h('div', {class: 'row'},
        btn('Move earlier', () => edit('mv' + Math.random(), () => { move(r, i, i - 1); E.sel = i - 1 }), {cls: 'g sm', dis: !i, k: 'up'}),
        btn('Move later', () => edit('mv' + Math.random(), () => { move(r, i, i + 1); E.sel = i + 1 }), {cls: 'g sm', dis: i === st.length - 1, k: 'down'}),
        btn('Insert after', () => { const why = edit('ins' + Math.random(), () => insert(r, i, 0)); if (!why) E.sel = i + 1; else E.notes.push({kind: 'bad', text: why}); E.render() }, {cls: 'g sm', dis: st.length >= MAX_STEPS, k: 'ins'}),
        btn('Duplicate', () => { const why = edit('dup' + Math.random(), () => duplicate(r, i)); if (!why) E.sel = i + 1; E.render() }, {cls: 'g sm', dis: st.length >= MAX_STEPS, k: 'dupl'}),
        btn('Remove', () => { edit('rm' + Math.random(), () => remove(r, i)); E.sel = Math.max(0, Math.min(i, r.steps.length - 1)); E.render() }, {cls: 'g sm d', dis: st.length < 2, k: 'rm'})),
      h('p', {class: 'meta'}, `${st.length} of ${MAX_STEPS} steps`));
  }
  function basicsCard(errs) {
    const r = E.draft, bp = bypassOf(r.steps), ratio = r.dose > 0 ? r.water / r.dose : null;
    const lk = k => v => { E.lk = link(r, E.lk, k, v) };
    return h('section', {class: 'card', 'aria-labelledby': 'sq-basics-h'}, h('div', {class: 'ch'}, h('h2', {id: 'sq-basics-h'}, 'Basics')),
      textInput('name', 'Name', () => r.name, v => { r.name = v }, 47, {err: errFor('name', errs)}),
      h('div', {class: 'grid2'}, textInput('author', 'Author', () => r.author, v => { r.author = v }, 39, {err: errFor('author', errs)}),
        select('method', 'Brewer', r.method, METHODS.map((m, i) => [i, m]), v => { r.method = +v }, {err: errFor('method', errs)})),
      h('div', {class: 'calc', role: 'group', 'aria-label': 'Dose, water and ratio: the last two you change set the third'},
        numInput('dose', 'Dose', () => r.dose, lk('dose'), {err: errFor('dose', errs), unit: 'g', step: 0.5, big: 5}),
        numInput('water', 'Water', () => r.water, lk('water'), {err: errFor('water', errs), unit: 'g', step: 5, big: 50, dec: 1}),
        numInput('ratio', 'Ratio 1:', () => ratio, lk('ratio'), {unit: '', step: 0.1, big: 1, dec: 1})),
      h('p', {class: 'hint'}, `Two values set the third. ${bp > 0 ? `${g1(r.water - bp)} g goes through the coffee and ${g1(bp)} g is added after.` : 'Changing the water scales every pour.'}`),
      h('div', {class: 'row'}, h('span', {class: 'lbl'}, 'Scale'), [[0.5, '½×'], [1.5, '1½×'], [2, '2×']].map(([f, t]) => btn(t, () => edit('sc' + Math.random(), () => scaleAll(r, f)), {cls: 'g sm', k: 'sc' + f, aria: `${t}: scale the recipe by ${f}`}))),
      h('div', {class: 'grid2'},
        numInput('bypass', 'Bypass water', () => bp, v => { const why = setBypass(r, v || 0); if (why) E.server.bypass = why }, {err: errFor('bypass', errs), unit: 'g', blank: '0', step: 5, hint: 'Added after brewing by a Dilute step at the end.'}),
        numInput('temperature', 'Temperature', () => r.temperature, v => { r.temperature = v }, {err: errFor('temperature', errs), unit: '°C', step: 1, dec: 1})),
      h('h3', null, 'Grind'),
      h('div', {class: 'grid2'},
        numInput('grind', 'Grind', () => r.grind, v => { r.grind = v }, {err: errFor('grind', errs), unit: 'µm', step: 10, big: 50, dec: 0, hint: 'Collar or gap, set by hand.'}),
        numInput('grinder.rpm', 'Burr speed', () => r.grinder.rpm, v => { r.grinder.rpm = v }, {err: errFor('grinder.rpm', errs), unit: 'rpm', blank: 'null', step: 50, dec: 0}),
        numInput('grinder.feeder', 'Feeder speed', () => r.grinder.feeder, v => { r.grinder.feeder = v }, {err: errFor('grinder.feeder', errs), unit: 'rpm', blank: 'null', step: 5, dec: 0}),
        site ? null : select('grinder.preset', 'Grinder preset', r.grinder.preset ?? '', [['', 'Keep current'], ['-1', 'No preset'], ...Array.from({length: 10}, (_, j) => [j, `Slot ${j + 1}`])],
          v => { r.grinder.preset = v === '' ? null : +v }, {err: errFor('grinder.preset', errs)})),
      h('h3', null, 'Finish'),
      seg('Ends', r.end.mode, [[1, 'After the last step'], [0, 'On lift or removal']], v => { r.end.mode = v }, 'endm'),
      h('div', {class: 'grid3'},
        numInput('end.target', 'Target time', () => r.end.target, v => { r.end.target = v }, {err: errFor('end', errs), unit: 's', blank: '0', step: 5, dec: 0, hint: r.end.target ? tLabel(r.end.target) : 'None'}),
        numInput('end.min', 'Window start', () => r.end.min, v => { r.end.min = v }, {unit: 's', blank: '0', step: 5, dec: 0, hint: r.end.min ? tLabel(r.end.min) : 'None'}),
        numInput('end.max', 'Window end', () => r.end.max, v => { r.end.max = v }, {unit: 's', blank: '0', step: 5, dec: 0, hint: r.end.max ? tLabel(r.end.max) : 'None'})));
  }
  // Days off roast, as the panel counts it (sipquel_bag_age): the days a bag spent frozen do not count, those of
  // a past freeze (pausedDays) nor those of the current one (frozenOn).
  function fresh(b) {
    if (!b || !/^\d{4}-\d\d-\d\d$/.test(b.roastDate || '')) return null;
    const [y, m, d] = b.roastDate.split('-').map(Number), n = new Date(), roast = Date.UTC(y, m - 1, d) / 864e5, today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5;
    const end = b.state === 1 && b.frozenOn > 0 ? b.frozenOn : today, age = Math.round(end - roast) - (b.pausedDays > 0 ? b.pausedDays : 0);
    return {age, w: {dark: [3, 42, 70], medium: [5, 35, 56]}[b.roast] || [7, 28, 42]};
  }
  function coffeeCard() {
    const r = E.draft, beans = E.beans, rest = aboutBlock(E.about)?.restDays;
    const opts = [[null, 'Ask when brewing', 'The panel asks which coffee each time.'], ['', 'Without coffee', 'Brews without a bag; no stock is used.']]
      .concat((beans || []).filter(b => b.state === 0 || b.id === r.coffee).map(b => [b.id, b.name, [b.roaster, b.origin].filter(Boolean).join(' · ')]));
    if (r.coffee && beans && !beans.some(b => b.id === r.coffee)) opts.push([r.coffee, 'Coffee no longer on the shelf', 'Brews like Ask when brewing until you choose again.']);
    const bag = beans?.find(b => b.id === r.coffee), f = fresh(bag);
    let ageLine = null, strip = null;
    if (bag && f && f.age >= 0) {
      const [a, b] = rest || [], inR = rest ? f.age >= a && f.age <= b : null;
      ageLine = h('p', {class: 'meta'}, `${bag.name} is ${f.age} ${f.age === 1 ? 'day' : 'days'} off roast${bag.state === 1 ? ' (frozen)' : ''}. `,
        rest ? `The recipe suggests ${a}–${b} days${inR ? ', so it is in the window.' : f.age < a ? ', so it is still resting.' : ', so it is past the window.'}` : `Rest ${f.w[0]} days, best to day ${f.w[1]} for a ${bag.roast || 'light'} roast.`);
      const max = Math.max(f.w[2], f.age + 3, rest ? rest[1] + 3 : 0), pc = v => `${Math.min(100, v / max * 100).toFixed(1)}%`;
      strip = h('div', {class: 'fresh', role: 'img', 'aria-label': `Day ${f.age} of the bag's life: rest to day ${f.w[0]}, best to day ${f.w[1]}${rest ? `, recipe ${rest[0]} to ${rest[1]}` : ''}`},
        h('div', {class: 'ft'}, h('i', {class: 'f0', style: `width:${pc(f.w[0])}`}), h('i', {class: 'f1', style: `width:${pc(f.w[1] - f.w[0])}`}), h('i', {class: 'f2', style: `width:${pc(max - f.w[1])}`}),
          h('b', {style: `left:${pc(f.age)}`})),
        rest ? h('div', {class: 'rw'}, h('span', {style: `left:${pc(rest[0])};width:${pc(rest[1] - rest[0])}`})) : null,
        h('div', {class: 'fl'}, h('span', null, 'Rest'), h('span', null, 'Best'), h('span', null, 'Past')));
    } else if (bag && !f) ageLine = h('p', {class: 'meta'}, `${bag.name} has no roast date, so its age is unknown.`);
    const cur = E.current && beans?.find(b => b.id === E.current);
    const hop = r.coffee && E.current && r.coffee !== E.current && bag ? h('p', {class: 'meta'}, `The panel's coffee in use is ${cur?.name || 'another coffee'}. Brewing this recipe uses ${bag.name}.`) : null;
    return h('section', {class: 'card', 'aria-labelledby': 'sq-coffee-h'}, h('div', {class: 'ch'}, h('h2', {id: 'sq-coffee-h'}, 'Coffee')),
      site ? h('p', {class: 'meta'}, 'A recipe links to a bag on your panel. Choose it there after you open this recipe on the panel; describe the coffee it was written for under About.')
        : beans === null ? h('p', {class: 'meta'}, 'The panel’s coffees could not be read. The link stays as it is.')
          : h('div', {class: 'radios', role: 'radiogroup', 'aria-label': 'Coffee for this recipe'}, opts.map(([v, t, sub], j) => h('label', {class: ['opt', same(v, r.coffee) && 'on']},
            h('input', {type: 'radio', name: 'sq-coffee', 'data-k': 'cof' + j, checked: same(v, r.coffee), on: {change: () => edit('cof' + Math.random(), () => { r.coffee = v })}}),
            h('span', null, h('span', {class: 't'}, t), sub ? h('span', {class: 's'}, sub) : null)))),
      ageLine, strip, hop);
  }
  function aboutCard() {
    const f = E.about, st = aboutNow(), errs = {}, kind = E.kind;
    for (const e of st.errors) errs[e.field] ||= aboutMessage(e);
    for (const [k, v] of Object.entries(E.server)) if (k.startsWith('aboutV1')) errs[k] ||= v;
    const n = st.canon && st.canon !== 'null' ? utf8Len(st.canon) : st.block ? utf8Len(JSON.stringify(st.block)) : 0;
    const P = k => 'aboutV1.' + k;
    const t = (k, label, get, set, max, o = {}) => textInput(P(k), label, get, set, max, {err: errs[P(k)], ...o});
    const nInt = (k, label, get, set, unit) => numInput(P(k), label, () => get() === '' ? null : get(), v => set(v == null || v === 0 && E.raw[P(k)]?.trim() === '' ? '' : v), {err: errs[P(k)], unit, blank: 'null', dec: 0, empty: 'Not given'});
    const pair = (k, label, scale, unit, dec) => {
      const p = f[k], show = v => v === '' || v == null ? null : typeof v === 'number' ? v / scale : v;
      const setI = j => v => { p[j] = v == null ? '' : Number.isFinite(v) ? Math.round(v * scale) : v };
      return h('div', {class: 'pair', role: 'group', 'aria-label': label},
        numInput(P(k) + '[0]', `${label} from`, () => show(p[0]), setI(0), {err: errs[P(k) + '[0]'] || errs[P(k)], unit, blank: 'null', dec, step: 1 / scale, empty: 'Not given'}),
        numInput(P(k) + '[1]', 'to', () => show(p[1]), setI(1), {err: errs[P(k) + '[1]'], unit, blank: 'null', dec, step: 1 / scale, empty: 'Not given'}));
    };
    const fl = h('div', {class: 'fld'}, h('span', {class: 'lbl', id: 'sq-flav'}, 'Flavour', h('span', {class: 'cnt'}, `${f.flavour.length} of 6`)),
      h('div', {class: 'chips', role: 'list', 'aria-labelledby': 'sq-flav'}, f.flavour.map((x, i) => h('span', {class: ['chip', errs[P(`flavour[${i}]`)] && 'bad'], role: 'listitem'}, x,
        h('button', {type: 'button', class: 'x', 'data-k': 'flx' + i, 'aria-label': `Remove ${x}`, on: {click: () => edit('fl' + Math.random(), () => f.flavour.splice(i, 1))}}, '×')))),
      f.flavour.length < 6 ? h('div', {class: 'inu'}, h('input', {class: 'in', id: 'sq-flin', 'data-k': 'flin', type: 'text', placeholder: 'Add a note, then Enter', 'aria-label': 'Add a flavour note',
        on: {keydown: e => { if (e.key === 'Enter') { e.preventDefault(); const v = e.target.value.trim(); if (v) { edit('fl' + Math.random(), () => f.flavour.push(v)); const i = root.querySelector('[data-k="flin"]'); if (i) { i.value = ''; i.focus() } } } }}}),
      btn('Add', () => { const i = root.querySelector('[data-k="flin"]'), v = i?.value.trim(); if (v) edit('fl' + Math.random(), () => f.flavour.push(v)) }, {cls: 'g sm', k: 'fladd'})) : null,
      Object.entries(errs).filter(([k]) => k.startsWith(P('flavour'))).map(([, m]) => h('p', {class: 'err'}, m)).slice(0, 1));
    const coffeeDesc = h('fieldset', {class: 'fs'}, h('legend', null, 'Coffee it was written for'),
      h('div', {class: 'grid2'}, t('coffee.name', 'Name', () => f.coffee.name, v => { f.coffee.name = v }, 39), t('coffee.roaster', 'Roaster', () => f.coffee.roaster, v => { f.coffee.roaster = v }, 27),
        t('coffee.origin', 'Origin', () => f.coffee.origin, v => { f.coffee.origin = v }, 27), t('coffee.process', 'Process', () => f.coffee.process, v => { f.coffee.process = v }, 63),
        t('coffee.variety', 'Variety', () => f.coffee.variety, v => { f.coffee.variety = v }, 63),
        select(P('coffee.roast'), 'Roast', f.coffee.roast, [['', 'Not given'], ...ENUMS.roast.map(x => [x, x[0].toUpperCase() + x.slice(1)])], v => { f.coffee.roast = v }, {err: errs[P('coffee.roast')]})),
      h('p', {class: 'hint'}, 'Describes the coffee only. It never changes a bag on the panel.'),
      !site && aboutBlock(f)?.coffee?.name ? btn('Add as a new coffee', addCoffee, {cls: 's sm', k: 'addcof'}) : null);
    const water = h('fieldset', {class: 'fs'}, h('legend', null, 'Water'),
      h('div', {class: 'grid2'}, t('water.name', 'Name', () => f.water.name, v => { f.water.name = v }, 23, {placeholder: 'e.g. Third Wave light'}),
        nInt('water.tds', 'TDS', () => f.water.tds, v => { f.water.tds = v }, 'mg/L'), nInt('water.gh', 'GH', () => f.water.gh, v => { f.water.gh = v }, 'mg/L'), nInt('water.kh', 'KH', () => f.water.kh, v => { f.water.kh = v }, 'mg/L')));
    const grinders = h('fieldset', {class: 'fs'}, h('legend', null, 'Other grinders'), f.grinders.map((g, i) => h('div', {class: 'rowf'},
      t(`grinders[${i}].name`, 'Grinder', () => g.name, v => { g.name = v }, 23), t(`grinders[${i}].setting`, 'Setting', () => g.setting, v => { g.setting = v }, 15),
      btn('Remove', () => edit('gr' + Math.random(), () => f.grinders.splice(i, 1)), {cls: 'g sm', k: 'grx' + i, aria: `Remove grinder ${i + 1}`}))),
    f.grinders.length < 3 ? btn('Add a grinder', () => edit('gr' + Math.random(), () => f.grinders.push({name: '', setting: ''})), {cls: 'g sm', k: 'gradd'}) : null,
    h('p', {class: 'hint'}, 'Shown as text. Settings are never converted or sent to a grinder.'), errs[P('grinders')] ? h('p', {class: 'err'}, errs[P('grinders')]) : null);
    const adjust = h('fieldset', {class: 'fs'}, h('legend', null, 'When to adjust'), f.adjust.map((a, i) => h('div', {class: 'adj'},
      h('div', {class: 'rowf'},
        select(P(`adjust[${i}].if`), 'If', a.if || '', [['', 'Choose'], ...ENUMS.if.map(x => [x, IF_WORDS[x]])], v => { a.if = v }, {err: errs[P(`adjust[${i}].if`)] || errs[P(`adjust[${i}]`)]}),
        select(P(`adjust[${i}].do`), 'Then', a.do || '', [['', 'Choose'], ...ENUMS.do.map(x => [x, DO_WORDS[x]])], v => { a.do = v }, {err: errs[P(`adjust[${i}].do`)]}),
        btn('Remove', () => edit('ad' + Math.random(), () => f.adjust.splice(i, 1)), {cls: 'g sm', k: 'adx' + i, aria: `Remove rule ${i + 1}`})),
      t(`adjust[${i}].note`, 'Note from the author', () => a.note || '', v => { a.note = v }, 63),
      a.if && a.do ? h('p', {class: 'say'}, adjustRule(a)) : null)),
    f.adjust.length < 6 ? btn('Add a rule', () => edit('ad' + Math.random(), () => f.adjust.push({if: '', do: '', note: ''})), {cls: 'g sm', k: 'adadd'}) : null,
    h('p', {class: 'hint'}, 'The panel writes the advice from these choices; it never invents amounts.'));
    return h('section', {class: 'card', 'aria-labelledby': 'sq-about-h'}, h('div', {class: 'ch'}, h('h2', {id: 'sq-about-h'}, 'About this recipe'), h('span', {class: 'sp'}),
      h('span', {class: ['meta', n > ABOUT_DATA.limits.aboutMax && 'over'], 'aria-live': 'polite'}, `About: ${n.toLocaleString('en')} of ${ABOUT_DATA.limits.aboutMax.toLocaleString('en')} B`)),
      errs.aboutV1 ? h('p', {class: 'err', role: 'alert'}, errs.aboutV1) : null,
      t('notes', 'Notes', () => f.notes, v => { f.notes = v }, 200, {area: true}),
      fl,
      kind === 'pour' ? h('div', {class: 'grid2'}, t('filter', 'Filter', () => f.filter, v => { f.filter = v }, 23), t('brewer', 'Brewer model', () => f.brewer, v => { f.brewer = v }, 23, {placeholder: 'e.g. V60 02 plastic'})) : null,
      pair('targetTds', 'Target TDS', 100, '%', 2), pair('targetEy', 'Target extraction', 10, '%', 1), pair('restDays', 'Rest', 1, 'days', 0),
      h('div', {class: 'fld'}, h('span', {class: 'lbl'}, 'Difficulty'), seg('Difficulty', f.difficulty === '' ? '' : f.difficulty, [['', 'Not given'], [1, '1'], [2, '2'], [3, '3']], v => { f.difficulty = v }, 'dif')),
      coffeeDesc, water, grinders, adjust);
  }
  // How the recipe reads in the community library (the community card's fields).
  function previewCard() {
    const r = E.draft, a = aboutBlock(E.about), aboutBad = aboutNow().errors.length > 0, bp = bypassOf(r.steps), host = (() => { try { return localStorage.getItem(HOST_KEY) || 'sipquel.local' } catch (e) { return 'sipquel.local' } })();
    const card = h('div', {class: 'cmc'}, h('div', {class: 't'}, r.name.trim() || 'Untitled recipe'), h('div', {class: 's'}, [METHODS[r.method], r.author.trim() && (/^after /i.test(r.author.trim()) ? '' : 'by ') + r.author.trim()].filter(Boolean).join(' · ')),
      h('div', {class: 'nums'}, `${g1(r.dose)} g → ${g1(r.water - bp)} g${bp ? ` + ${g1(bp)} g bypass` : ''} · 1:${g1(r.dose > 0 ? r.water / r.dose : null)} · ${g1(r.temperature)} °C · ${r.steps.length} steps`),
      a?.notes ? h('p', {class: 'd'}, a.notes) : null, a?.flavour ? h('div', {class: 'chips'}, a.flavour.map(x => h('span', {class: 'chip'}, x))) : null,
      a?.adjust ? h('ul', {class: 'say'}, a.adjust.filter(x => x.if && x.do).map(x => h('li', null, adjustRule(x), x.note ? h('span', {class: 'by'}, ` From the author: ${x.note}`) : null))) : null);
    const acts = [];
    if (site) {
      acts.push(h('div', {class: 'fld'}, h('label', {for: 'sq-host'}, 'Panel address'), h('input', {class: 'in', id: 'sq-host', 'data-k': 'host', value: host, autocomplete: 'off', spellcheck: 'false',
        'aria-describedby': 'sq-host-h', on: {input: e => { try { localStorage.setItem(HOST_KEY, e.target.value.trim().toLowerCase()) } catch (x) { /* kept for this page */ } E.hostTyped = e.target.value.trim().toLowerCase(); E.render() }}}),
      h('p', {class: hostOk(E.hostTyped ?? host) ? 'hint' : 'err', id: 'sq-host-h'}, hostOk(E.hostTyped ?? host) ? 'If the browser warns that the panel is not secure, choose Continue: the panel serves http on your home network.' : 'Use a name ending in .local or the panel’s home-network address, such as 192.168.1.20.')),
      btn('Open on my panel', () => site.toPanel(E, E.hostTyped ?? host), {cls: 'p', dis: !hostOk(E.hostTyped ?? host) || !!validatePour(E.draft).length || aboutBad, k: 'topanel'}),
      btn('Copy link', () => site.copyLink(E, E.hostTyped ?? host), {cls: 's sm', dis: !hostOk(E.hostTyped ?? host) || aboutBad, k: 'copy'}),
      aboutBad ? h('p', {class: 'err'}, 'Fix the About notes first: a link carries only notes the panel accepts.') : null,
      h('p', {class: 'hint'}, 'Anyone with this link can read the recipe. Opening it on the panel only fills in a draft; nothing is saved until you press Save there.'));
    } else if (E.id && E.mode === 'panel') acts.push(btn('Edit on sipquel.com', editOnSite, {cls: 's sm', dis: E.isDirty(), k: 'onsite', aria: E.isDirty() ? 'Edit on sipquel.com (save first)' : null}),
      h('p', {class: 'hint'}, 'Opens this recipe on sipquel.com with a link back that can change only this recipe, from this browser, for 7 days.'));
    return h('section', {class: 'card', 'aria-labelledby': 'sq-prev-h'}, h('div', {class: 'ch'}, h('h2', {id: 'sq-prev-h'}, site ? 'Preview and send' : 'Community preview')),
      h('p', {class: 'meta'}, 'How the recipe reads in the community library. Sharing sends the recipe; the About notes join shared recipes in a later release.'), card, acts);
  }
  function dialog() {
    if (!E.dialog) return null;
    const list = changes(), isNew = !E.id;
    const d = h('dialog', {class: 'dlg', 'aria-labelledby': 'sq-dlg-h', on: {cancel: e => { e.preventDefault(); closeDialog() }}},
      h('h2', {id: 'sq-dlg-h'}, E.dialog === 'review' ? (isNew ? 'Save this new recipe?' : 'Save these changes?') : 'What changed'),
      h('p', {class: 'meta'}, site ? (E.id ? 'Compared with the draft as last saved.' : E.base?.start === 'link' ? 'Compared with the recipe as it came from the panel.'
        : E.base?.start === 'copy' ? 'Compared with the recipe it was copied from.' : 'Compared with the blank starting recipe.')
        : isNew && !E.base?.fromLink && !E.from ? 'Compared with the panel’s starting point for a new recipe.' : 'Compared with the recipe as read from the panel.'),
      list.length ? h('ul', {class: 'diff'}, list.map(x => h('li', null, x))) : h('p', null, 'Nothing has changed.'),
      h('div', {class: 'acts'}, btn(E.dialog === 'review' ? 'Keep editing' : 'Close', closeDialog, {cls: 's', k: 'dlgx'}),
        E.dialog === 'review' ? btn(site ? 'Save draft' : isNew ? 'Save recipe' : 'Save', commit, {cls: 'p', k: 'dlgok'}) : null));
    queueMicrotask(() => { if (d.isConnected && !d.open) { try { d.showModal() } catch (e) { d.setAttribute('open', '') } const b = d.querySelector('[data-k="dlgok"]') || d.querySelector('[data-k="dlgx"]'); if (b) b.focus() } });
    return d;
  }
  // Closing a dialog puts focus back on the button that opened it (or on the title when that is gone).
  function closeDialog() {
    E.dialog = null; E.render();
    const b = root.querySelector(`[data-k="${E.opener}"]:not([disabled])`) || root.querySelector('[data-k="ttl"]');
    if (b) b.focus();
  }
  E.render = () => {
    if (E.dead || !el.isConnected) return;
    lastW = el.clientWidth;
    if (E.phase === 'loading') return swap(root, [h('div', {class: 'card skel', 'aria-busy': 'true'}, h('p', {class: 'meta'}, 'Reading the recipe…')), live]);
    if (E.phase === 'error') return swap(root, [h('div', {class: 'hdr'}, h('div', {class: 'ttl'}, h('a', {class: 'bk', href: site ? '#/' : '#/recipes/pour'}, site ? '‹ Drafts' : '‹ Recipes'), h('h1', {class: 'h1', tabindex: -1}, E.code ? 'This link cannot be opened' : 'Recipe studio'))),
      h('div', {class: 'banner bad', role: 'alert'}, h('span', {class: 'grow'}, E.msg)), live]);
    if (E.phase !== 'ready') return;
    const errs = recipeErrors(), ph = phone();
    for (const k of Object.keys(E.server)) if (!k.startsWith('aboutV1')) errs[k] ||= E.server[k];
    const sections = {plan: () => planCard(errs), basics: () => basicsCard(errs), coffee: () => coffeeCard(), about: () => [aboutCard(), previewCard()]};
    const tabs = ph ? h('div', {class: 'tabs', role: 'tablist', 'aria-label': 'Studio sections'}, [['plan', 'Plan'], ['basics', 'Basics'], ['coffee', 'Coffee'], ['about', 'About']].map(([k, t]) =>
      h('button', {type: 'button', role: 'tab', id: 'sq-tab-' + k, 'data-k': 'tab-' + k, 'aria-selected': String(E.tab === k), 'aria-controls': 'sq-panel', tabindex: E.tab === k ? 0 : -1,
        class: errTab(k, errs) ? 'bad' : null, on: {click: () => { E.tab = k; E.render() }, keydown: e => tabKey(e, k)}}, t, errTab(k, errs) ? h('span', {class: 'sr'}, ' (has a problem)') : null))) : null;
    const body = ph ? h('div', {id: 'sq-panel', role: 'tabpanel', 'aria-labelledby': 'sq-tab-' + E.tab}, sections[E.tab]())
      : h('div', {class: 'cols'}, h('div', {class: 'col'}, planCard(errs)), h('div', {class: 'col'}, basicsCard(errs), coffeeCard(), aboutCard(), previewCard()));
    const dirty = E.isDirty();
    const foot = ph ? h('div', {class: 'foot'}, h('span', {class: 'sum'}, `${g1(E.draft.dose)} g · ${g1(E.draft.water)} g · 1:${g1(E.draft.dose > 0 ? E.draft.water / E.draft.dose : null)}`), saveBtns(dirty)) : null;
    swap(root, [header(), notices(), tabs, body, foot, dialog(), live].filter(Boolean));
    fit();
    // After a save the focus that was in the review dialog returns to Save (or the title when Save is off).
    if (E.refocus && !E.busy && !E.dialog) {
      E.refocus = false;
      const a = document.activeElement;
      if (!a || a === document.body || !root.contains(a)) (root.querySelector('[data-k="save"]:not([disabled])') || root.querySelector('[data-k="ttl"]'))?.focus();
    }
    markDirty();
    // The plan is drawn for the width it really got.
    const box = root.querySelector('.plotwrap'), svg = box?.firstChild;
    if (box && svg && Math.abs(box.clientWidth - +svg.getAttribute('viewBox').split(' ')[2]) > 6 && box.clientWidth > 280) E.paintPlan();
  };
  // Sticky parts never hide behind the page's own sticky header or under the window's edge.
  function fit() {
    const col = root.querySelector('.cols > .col');
    if (col) col.classList.toggle('stick', col.offsetHeight + 120 <= innerHeight);
    const top = [...document.querySelectorAll('header')].find(x => !el.contains(x) && /sticky|fixed/.test(getComputedStyle(x).position));
    root.style.setProperty('--sq-top', (top ? top.offsetHeight : 0) + 'px');
  }
  const errTab = (k, errs) => {
    const keys = Object.keys(errs);
    if (k === 'plan') return keys.some(x => x.startsWith('steps'));
    if (k === 'basics') return keys.some(x => !x.startsWith('steps') && x !== 'coffee');
    if (k === 'about') return aboutNow().errors.length > 0;
    return false;
  };
  function tabKey(e, k) {
    const order = ['plan', 'basics', 'coffee', 'about'], i = order.indexOf(k), d = {ArrowRight: 1, ArrowLeft: -1}[e.key];
    if (!d) return;
    e.preventDefault(); E.tab = order[(i + d + 4) % 4]; E.render();
    const b = root.querySelector(`[data-k="tab-${E.tab}"]`); if (b) b.focus();
  }
  E.render();
  load().catch(e => { console.error(e); fail('The studio could not open this recipe.') });
  return E;
}
return {aboutForm, aboutBlock, fromServer, createEditor};
})();
// ---- site.js
const __site = (() => {
// Site mode (https://sipquel.com/studio/): no panel. Drafts live in this
// browser (localStorage sq.studio.drafts, at most 20); starting points are a
// plain template or a recipe from the site's own community library (same
// origin, read only); "Open on my panel" hands a draft to a panel by link.
const {h, swap} = __dom;
const {saveBody, validatePour, KINDS, METHODS, bypassOf} = __recipe;
const {openLink, envelope, linkFor} = __handoff;
const {canonical, walkAbout} = __about;
const {createEditor, aboutBlock, aboutForm} = __editor;

const KEY = 'sq.studio.drafts', MAX = 20;
const list = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.n && x.recipe) : [] } catch (e) { return [] } };
const put = a => { try { localStorage.setItem(KEY, JSON.stringify(a.slice(0, MAX))); return true } catch (e) { return false } };
const TEMPLATE = () => ({name: '', author: '', method: 0, dose: 15, water: 250, temperature: 94, grind: 650, end: {mode: 0, target: 180, min: 165, max: 195},
  grinder: {rpm: null, feeder: null, preset: null}, coffee: null,
  steps: [{kind: 1, at: 0, duration: 10, to: 45, instruction: 'Wet all the grounds', advance: 0}, {kind: 0, at: 45, duration: 30, to: 150, instruction: '', advance: 0},
    {kind: 0, at: 90, duration: 30, to: 250, instruction: '', advance: 0}]});
// A community library recipe (format v1) as a panel recipe, as the panel's decode reads it.
const BREWERS = ['v60', 'chemex', 'kalita', 'origami', 'april', 'stagg', 'melitta', 'aeropress', 'french', 'clever'];
const KEYS = ['pour', 'bloom', 'wait', 'swirl', 'stir', 'steep', 'press', 'remove', 'bypass', 'plunger_in', 'cap', 'skim', 'settle', 'flip', 'cool'];
// As the site's gallery (docs/.vitepress/theme/community/credit.mjs): the project's own recipes follow
// named people's published methods and are credited "after" them, never "by".
function credit(c) {
  const a = (c && c.author || '').trim();
  if (!a) return '';
  if (a === 'Sipquel') return 'A Sipquel recipe';
  if (/^after /i.test(a)) return a;
  return c.submittedById === 0 ? 'after ' + a : 'by ' + a;
}
// A draft's Author: a community member's own name stays; a named person's method reads "after" them
// (left empty when that does not fit the panel's 39 bytes).
const draftAuthor = c => { const a = credit(c).replace(/^by /, '').replace(/^A Sipquel recipe$/, 'Sipquel'); return new TextEncoder().encode(a).length <= 39 ? a : '' };
function fromCommunity(c) {
  const method = BREWERS.findIndex(b => c.brewer === b || (c.brewer || '').startsWith(b + '-'));
  const bypass = c.bypass || 0, water = c.water + bypass, e = c.end || {}, target = e.target || e.at || 0;
  let min = e.min ?? target, max = e.max ?? target;
  if (target && e.min == null && e.max == null) { const sp = target > 240 ? 15 : 10; min = Math.max(0, target - sp); max = target + sp }
  let prev = 0, prevAt = 0;
  const steps = (c.steps || []).map(s => {
    let kind = KEYS.indexOf(s.k);
    if (kind === 0 && s.bloom) kind = 1;
    const at = s.at ?? prevAt, dur = s.dur || 0;
    prevAt = at + dur;
    const to = kind === 8 ? water : kind === 0 || kind === 1 ? s.to : prev;
    if (kind === 0 || kind === 1 || kind === 8) prev = to;
    return {kind, at, duration: dur, to, instruction: s.text || '', advance: Math.max(0, ['auto', 'on_time', 'on_event', 'manual'].indexOf(s.advance || 'auto'))};
  });
  const motto = c.grind?.grinder === 'motto80';
  return {name: c.name, author: draftAuthor(c), method: Math.max(0, method), dose: c.dose, water, temperature: c.temp, grind: c.grind?.um ?? 620,
    end: {mode: e.mode === 'after_last_step' ? 1 : 0, target, min, max}, grinder: {rpm: motto ? c.grind.rpm ?? null : null, feeder: motto ? c.grind.feedingRpm ?? null : null, preset: null}, coffee: null, steps};
}

// The site's community library (same origin, read only), every page of each category; a page
// that cannot be read ends that category. Only recipes the panel's validator takes are listed.
const CATS = ['pour-over', 'immersion'], PAGES = 50;
async function readCommunity(get) {
  const out = [];
  for (const cat of CATS) {
    for (let p = 1, pages = 1; p <= pages && p <= PAGES; p++) {
      let page;
      try { page = await get(`/community/v1/${cat}/${p}.json`) } catch (e) { break }   // the library is optional here
      pages = Number.isInteger(page?.pages) ? page.pages : 1;
      for (const it of page?.items || []) if (it?.recipe && !validatePour(fromCommunity(it.recipe)).length) out.push({cat, recipe: it.recipe});
    }
  }
  return out;
}
async function readCommunityOne(get, cat, cid) {
  if (!CATS.includes(cat) || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(cid || '')) return null;
  try {
    const one = await get(`/community/v1/r/${cid}.json`);
    return one?.category === cat && one.recipe?.id === cid && !validatePour(fromCommunity(one.recipe)).length ? {cat, recipe: one.recipe} : null;
  } catch (e) { return null }
}

function siteMode(el) {
  let ed = null, community = null;
  const root = h('div', {class: 'sqs'});
  const go = () => {
    if (ed) { ed.unmount(); ed = null }
    const route = location.hash.replace(/^#\/?/, '');
    if (!route || route === 'drafts') return home();
    ed = createEditor(el, {mode: 'site', route, site: adapter});
  };
  const onHash = () => { if (ed?.isDirty() && !confirm('Leave this draft without saving? Your changes will be lost.')) return; go() };
  addEventListener('hashchange', onHash);
  const adapter = {
    async load(E, parts, qs) {
      E.kind = 'pour';
      if (parts[0] === 'import') {
        const d = qs.get('d') || '', got = openLink(d, {now: Math.floor(Date.now() / 1000), nonces: [], kinds: ['pour']});
        if (got.outcome === 'refuse') return E.fail(got.message, got.code);
        let env = {};
        try { env = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(d.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - d.length % 4) % 4)), x => x.charCodeAt(0)))) } catch (e) { env = {} }
        E.link = {target: env.target, host: env.host};
        E.notes.push({kind: 'info', text: 'Opened from your panel. Edit here, save the draft, then press Open on my panel to send it back. Nothing changes on the panel until you save it there.'});
        if (got.aboutDropped) E.notes.push({kind: 'warn', text: 'The About notes in this link were left out.'});
        if (env.host) try { localStorage.setItem('sq.studio.host', env.host) } catch (e) { /* kept for this page */ }
        return start(E, {...got.recipe, coffee: null, steps: got.recipe.steps.map(s => ({...s}))}, got.aboutV1 ? JSON.parse(got.aboutV1) : null, false, 'link');
      }
      if (parts[0] === 'd') {
        const x = list().find(y => y.n === parts[1]);
        if (!x) return E.fail('This draft is not in this browser any more.');
        E.id = x.n; E.link = x.target ? {target: x.target, host: x.host} : null;
        return start(E, x.recipe, x.about, true);
      }
      if (parts[0] === 'new' && qs.get('c')) {
        const [cat, cid] = qs.get('c').split('/'), item = await communityOne(cat, cid);
        if (!item) return E.fail('This community recipe could not be read.');
        const r = fromCommunity(item.recipe);
        r.name = (r.name + ' copy').slice(0, 47);
        E.notes.push({kind: 'info', text: `A copy of “${item.recipe.name}” from the community library, as a draft in this browser.`});
        return start(E, r, item.recipe.description ? {notes: item.recipe.description} : null, false, 'copy');
      }
      return start(E, TEMPLATE(), null, false, 'template');
    },
    async save(E) {
      const a = list(), n = E.id || 'd' + Date.now().toString(36), about = aboutBlock(E.about);
      const r = walkAbout(about || {}, 'pour', true);
      const x = {n, t: Math.floor(Date.now() / 1000), recipe: JSON.parse(JSON.stringify(E.draft)), about: about && r.value ? JSON.parse(canonical(r.value)) : null};
      if (E.link?.target) Object.assign(x, {target: E.link.target, host: E.link.host});
      const rest = a.filter(y => y.n !== n);
      if (!E.id && rest.length >= MAX) { E.notes.push({kind: 'bad', text: `This browser keeps ${MAX} drafts. Delete one to save another.`}); return }
      if (!put([x, ...rest])) { E.notes.push({kind: 'bad', text: 'This browser would not keep the draft (private browsing or full storage).'}); return }
      E.id = n;
      E.base = {recipe: JSON.parse(JSON.stringify(E.draft)), aboutCanon: x.about ? canonical(x.about) : 'null'};
      E.notes = E.notes.filter(m => m.kind !== 'bad');
      E.notes.push({kind: 'good', text: 'Draft saved in this browser.'});
      history.replaceState(null, '', '#/d/' + n);
    },
    url(E, host) {
      const about = aboutBlock(E.about), r = about ? walkAbout(about, 'pour', true) : {value: null};
      const env = envelope({recipe: saveBody(E.draft), aboutV1: r.value ? JSON.parse(canonical(r.value)) : undefined, target: E.link?.target});
      return linkFor(env, `http://${host}/#/studio/import?d=`);
    },
    toPanel(E, host) {
      if (validatePour(E.draft).length) return;
      try { localStorage.setItem('sq.studio.host', host) } catch (e) { /* the field keeps it */ }
      location.href = adapter.url(E, host);
    },
    async copyLink(E, host) {
      try { await navigator.clipboard.writeText(adapter.url(E, host)); E.notes.push({kind: 'good', text: 'Link copied. Anyone with this link can read the recipe.'}) }
      catch (e) { E.notes.push({kind: 'bad', text: 'This browser would not copy. Use Open on my panel on the phone that reaches the panel.'}) }
      E.render();
    },
  };
  // The baseline "What changed" compares with: the saved draft, or what an unsaved one started from (its About too,
  // in the canonical form the editor makes, so an untouched copy shows no change).
  function start(E, recipe, about, saved, from) {
    E.draft = JSON.parse(JSON.stringify(recipe));
    E.about = aboutForm(about);
    const b = aboutBlock(E.about), w = b ? walkAbout(b, 'pour', true) : null, aboutCanon = w?.value ? canonical(w.value) : 'null';
    E.base = saved ? {recipe: JSON.parse(JSON.stringify(recipe)), aboutCanon} : {recipe: JSON.parse(JSON.stringify(recipe)), aboutCanon, fromLink: true, start: from};
    E.ready();
  }
  const getJson = async u => { const r = await fetch(u, {credentials: 'omit'}); if (!r.ok) throw new Error(String(r.status)); return r.json() };
  async function communityList() {
    if (community) return community;
    return community = await readCommunity(getJson);
  }
  // One recipe, as a sipquel.com card's "Open in Studio" link names it: from the list when it is
  // already read, otherwise from its own file (/community/v1/r/<id>.json).
  async function communityOne(cat, cid) {
    return (community || []).find(y => y.cat === cat && y.recipe.id === cid) || await readCommunityOne(getJson, cat, cid);
  }
  async function home() {
    const drafts = list();
    const del = n => { if (confirm('Delete this draft?')) { put(list().filter(x => x.n !== n)); home() } };
    const draw = lib => swap(root, [
      h('div', {class: 'hdr'}, h('div', {class: 'ttl'}, h('h1', {class: 'h1', tabindex: -1}, 'Recipe studio'),
        h('p', {class: 'sub'}, 'Write a pour-over or immersion recipe here, then open it on your panel. Drafts stay in this browser.')),
      h('div', {class: 'acts'}, h('a', {class: 'btn p', href: '#/new'}, 'New recipe'))),
      h('section', {class: 'card'}, h('div', {class: 'ch'}, h('h2', null, 'Your drafts'), h('span', {class: 'meta'}, `${drafts.length} of ${MAX}`)),
        drafts.length ? h('ul', {class: 'dl'}, drafts.map(x => h('li', null, h('a', {href: '#/d/' + x.n}, x.recipe.name || 'Untitled recipe'),
          h('span', {class: 'meta'}, `${METHODS[x.recipe.method] || ''} · ${x.recipe.dose} g → ${x.recipe.water - bypassOf(x.recipe.steps)} g · saved ${new Date(x.t * 1000).toLocaleDateString()}`),
          h('button', {type: 'button', class: 'btn g sm', 'aria-label': `Delete ${x.recipe.name || 'untitled'} draft`, on: {click: () => del(x.n)}}, 'Delete'))))
          : h('p', {class: 'meta'}, 'No drafts yet. Start a new recipe, or copy one from the community library.')),
      h('section', {class: 'card'}, h('div', {class: 'ch'}, h('h2', null, 'Start from a community recipe')),
        lib == null ? h('p', {class: 'meta', 'aria-busy': 'true'}, 'Reading the library…') : lib.length ? h('ul', {class: 'dl'}, lib.map(it => h('li', null,
          h('a', {href: `#/new?c=${it.cat}/${it.recipe.id}`}, it.recipe.name), h('span', {class: 'meta'}, `${METHODS[fromCommunity(it.recipe).method]} · ${credit(it.recipe)} · ${it.recipe.steps.length} steps · ${fromCommunity(it.recipe).steps.slice(0, 3).map(s => KINDS[Math.max(0, s.kind)]).join(', ')}`)))) : h('p', {class: 'meta'}, 'The community library could not be read.'))]);
    el.replaceChildren(root);
    draw(community);
    if (!community) draw(await communityList());
  }
  go();
  return {unmount() { if (ed) ed.unmount(); removeEventListener('hashchange', onHash) }};
}
return {credit, fromCommunity, readCommunity, readCommunityOne, siteMode};
})();
// ---- main.js
{
// Entry: claims the mount the companion (or the site page) rendered, before
// any await (docs/web/STUDIO.md section 4): the loader inserts this module
// once per page; later mounts arrive as the sq-studio-mount event.
const {createEditor} = __editor;
const {siteMode} = __site;
const CSS = __css;

let current = null, styled = false;
function style() {
  if (styled) return;
  styled = true;
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  } catch (e) {
    const el = document.createElement('style');
    el.textContent = CSS;
    document.head.append(el);
  }
}
function unmount() {
  if (current) { try { current.unmount() } catch (e) { console.error(e) } current = null }
}
function mount(el) {
  unmount();
  style();
  const mode = el.dataset.mode || 'panel';
  current = mode === 'site' ? siteMode(el) : createEditor(el, {mode, route: el.dataset.route || ''});
}
const claim = () => {
  const el = document.querySelector('[data-studio="loading"]');
  if (el && el.dataset.api === '1') { el.dataset.studio = 'ready'; mount(el) }
};
// (Without a document, as in Node for the site's vector tests, nothing mounts.)
if (typeof document !== 'undefined') {
  claim();
  document.addEventListener('sq-studio-mount', claim);
  document.addEventListener('sq-studio-unmount', unmount);
}
}
export const checks = {checkBody: __about.checkBody, openLink: __handoff.openLink, validatePour: __recipe.validatePour, saveBody: __recipe.saveBody};
