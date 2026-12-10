// SIPQUEL Recipe Studio. Built by studio/build.mjs from studio/src; do not edit.
// One self-contained module, loaded by hash (docs/web/STUDIO.md).
const __css = ".sqs{--k-water:var(--acci);--k-bloom:color-mix(in srgb,#8fa9ee 62%,var(--ink));--k-dilute:color-mix(in srgb,#3157c8 84%,var(--ink));--k-move:color-mix(in srgb,#14a0ba 80%,var(--ink));--k-wait:color-mix(in srgb,#8a92a3 72%,var(--ink));--k-event:color-mix(in srgb,#7489cf 78%,var(--ink));--p1:var(--s1);--p2:color-mix(in srgb,var(--s1) 55%,var(--bg));--p3:var(--s2);--p4:var(--s3);--fld:var(--bg);--hl:var(--ink);--onhl:var(--s1);--glow:color-mix(in srgb,var(--acci) 40%,transparent);--hatchc:color-mix(in srgb,var(--acci) 40%,transparent);--colon:color-mix(in srgb,var(--acci) 9%,transparent);--colf:color-mix(in srgb,var(--ink) 2.5%,transparent);--l1:var(--line);--l2:var(--line2);--l3:color-mix(in srgb,var(--ink) 24%,transparent);--rr:var(--r-m,14px);--shadow2:0 1px 2px rgba(0,0,0,.05),0 8px 24px rgba(0,0,0,.06);display:block;color:var(--ink);font-family:var(--f,system-ui,sans-serif);font-size:14px;line-height:1.45;-webkit-font-smoothing:antialiased}.sqs.night{--bg:#0b0c0f;--s1:#121317;--s2:#1d1f25;--s3:#25282f;--line:rgba(255,255,255,.075);--line2:rgba(255,255,255,.13);--grid:rgba(255,255,255,.045);--ink:#eceef2;--ink2:#b0b4bd;--ink3:#8d919b;--off:#5a5e67;--acc:#3e6ae1;--acch:#4d78ec;--onacc:#fff;--acci:#78a0f8;--accs:rgba(120,160,248,.14);--live:#78a0f8;--good:#6fd3a3;--goods:rgba(111,211,163,.12);--warn:#f0c060;--warns:rgba(240,192,96,.12);--crit:#f4837c;--crits:rgba(244,131,124,.12);--p1:#121317;--p2:#17181d;--p3:#1d1f25;--p4:#25282f;--fld:#0e0f13;--hl:#fff;--onhl:#0b0c0f;--glow:rgba(120,160,248,.55);--hatchc:rgba(120,160,248,.42);--colon:rgba(120,160,248,.075);--colf:rgba(255,255,255,.018);--l3:rgba(255,255,255,.22);--k-water:#78a0f8;--k-bloom:#b8ccfd;--k-dilute:#5a80ea;--k-move:#4fc4d9;--k-wait:#8a92a3;--k-event:#93a4d8;--shadow2:0 1px 0 rgba(255,255,255,.03) inset,0 20px 50px rgba(0,0,0,.35);--f:'Hanken Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;color-scheme:dark;color:var(--ink);font-family:var(--f)}.sqs *{box-sizing:border-box}.sqs [hidden]{display:none!important}.sqs a{color:var(--acci)}.sqs button,.sqs input,.sqs select,.sqs textarea{font:inherit;color:inherit}.sqs button{cursor:pointer;border:0;background:none;padding:0}.sqs h1,.sqs h2,.sqs h3{margin:0;letter-spacing:-.01em}.sqs p{margin:0}.sqs svg.i{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.sqs .sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0}.sqs :focus-visible{outline:2px solid var(--acci);outline-offset:2px}.sqs .grow{flex:1;min-width:0}.sqs .sp{flex:1}.sqs .meta{color:var(--ink3);font-size:12.5px}.sqs .hint{color:var(--ink3);font-size:12px;line-height:1.4}.sqs .err{color:var(--crit);font-size:12px;font-weight:600;line-height:1.4}.sqs .f-water{--c:var(--k-water)}.sqs .f-bloom{--c:var(--k-bloom)}.sqs .f-dilute{--c:var(--k-dilute)}.sqs .f-move{--c:var(--k-move)}.sqs .f-wait{--c:var(--k-wait)}.sqs .f-event{--c:var(--k-event)}.sqs .hdr.bar{height:auto;position:static}.sqs .crumb{width:auto;height:auto;min-height:0;margin-right:0;background:none;box-shadow:none}.sqs .btn,.sqs .in,.sqs .seg button,.sqs summary,.sqs .chip{min-height:0;min-width:0}.sqs .seg{width:auto;max-width:none;overflow:visible;align-items:stretch}.sqs .seg button[aria-pressed=true]{box-shadow:none}.sqs .sb{justify-content:center}.sqs .badge{position:static}.sqs .mt{margin-top:0}.sqs .tile{display:block;box-shadow:none;gap:0;transform:none}.sqs .tv{font-size:inherit;line-height:normal;min-height:0}.sqs .n{letter-spacing:0}.sqs .chip{box-shadow:none;color:var(--ink);justify-content:flex-start;white-space:normal}.sqs .mon .tt{display:block;color:var(--ink)}.sqs .mon .cap{text-transform:none;letter-spacing:0;line-height:normal}.sqs .idrow .nm{font-size:inherit;font-weight:inherit;letter-spacing:0;line-height:inherit}.sqs .stv{font-size:inherit;line-height:normal}.sqs .ttl .sub{display:block}.sqs .dlg .acts{flex-direction:row}.sqs .dlg .acts .btn{width:auto}.sqs .fresh{display:block}.sqs .btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:36px;padding:0 14px;border-radius:10px;font-weight:600;font-size:13.5px;white-space:nowrap;text-decoration:none;transition:background .15s,border-color .15s;color:var(--ink)}.sqs .btn.p{background:var(--acc);color:var(--onacc);box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 6px 18px color-mix(in srgb,var(--acc) 30%,transparent)}.sqs .btn.p:hover{background:var(--acch)}.sqs .btn.s{background:var(--p3);border:1px solid var(--l2)}.sqs .btn.s:hover{border-color:var(--l3)}.sqs .btn.g{color:var(--ink2)}.sqs .btn.g:hover{background:var(--p3);color:var(--ink)}.sqs .btn.sm{height:30px;padding:0 10px;font-size:12.5px;border-radius:8px}.sqs .btn.lg{height:44px;padding:0 20px;font-size:14.5px;border-radius:12px}.sqs .btn[disabled]{opacity:.45;cursor:default;box-shadow:none}.sqs .ib{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:9px;color:var(--ink2);flex:none}.sqs .ib:hover{background:var(--p3);color:var(--ink)}.sqs .ib[disabled]{opacity:.4;cursor:default;background:none}.sqs .badge{display:inline-grid;place-items:center;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--acc);color:var(--onacc);font-size:11px;font-weight:700;font-variant-numeric:tabular-nums}.sqs kbd{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:5px;background:var(--p3);border:1px solid var(--l2);border-bottom-width:2px;font:600 10.5px/1 var(--f,inherit);color:var(--ink2)}.sqs .play{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--hl);color:var(--onhl);flex:none;box-shadow:0 4px 16px color-mix(in srgb,var(--hl) 14%,transparent)}.sqs .play svg.i{fill:currentColor;stroke:none;width:15px;height:15px}.sqs .play.on svg.i{fill:none;stroke:currentColor;stroke-width:3}.sqs .tc{display:inline-flex;gap:5px;align-items:baseline;font-size:13px;color:var(--ink3);font-variant-numeric:tabular-nums;white-space:nowrap}.sqs .tc b{color:var(--ink);font-size:15px;font-weight:600}.sqs .panel{background:var(--p1);border:1px solid var(--l1);border-radius:var(--rr);min-width:0}.sqs .panel h2{font-size:14px;font-weight:700}.sqs .seg{display:flex;padding:3px;gap:2px;background:var(--fld);border:1px solid var(--l2);border-radius:10px;min-width:0}.sqs .seg button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 9px;border-radius:7px;color:var(--ink2);font-size:12.5px;font-weight:600;white-space:nowrap}.sqs .seg button:hover{color:var(--ink)}.sqs .seg button[aria-pressed=true],.sqs .seg button[aria-checked=true]{background:var(--p4);color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.06)}.sqs:not(.night) .seg button[aria-pressed=true],.sqs:not(.night) .seg button[aria-checked=true]{background:var(--s1);box-shadow:0 1px 2px rgba(0,0,0,.12),0 0 0 1px var(--l2)}.sqs .seg svg.i{width:14px;height:14px}.sqs .fld{display:flex;flex-direction:column;gap:6px;min-width:0}.sqs .fld>label,.sqs .lbl{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--ink2)}.sqs .cnt{margin-left:auto;font-weight:500;color:var(--ink3);font-size:11.5px;font-variant-numeric:tabular-nums}.sqs .cnt.over{color:var(--crit);font-weight:700}.sqs .in{height:38px;width:100%;min-width:0;padding:0 11px;background:var(--fld);border:1px solid var(--l2);border-radius:9px;outline:none;transition:border-color .15s,box-shadow .15s;font-size:13.5px}.sqs .in:hover{border-color:var(--l3)}.sqs .in:focus{border-color:var(--acci);box-shadow:0 0 0 3px var(--accs)}.sqs .in::placeholder{color:var(--ink3)}.sqs textarea.in{height:auto;min-height:70px;padding:9px 11px;resize:vertical;line-height:1.45;font-weight:400}.sqs select.in{appearance:none;padding-right:28px;background-image:linear-gradient(45deg,transparent 50%,var(--ink3) 50%),linear-gradient(135deg,var(--ink3) 50%,transparent 50%);background-position:calc(100% - 15px) 50%,calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat}.sqs .fld.bad .in,.sqs .in[aria-invalid=true]{border-color:var(--crit)}.sqs .inu{display:flex;align-items:center;gap:6px;position:relative}.sqs .inu .unit{position:absolute;right:11px;color:var(--ink3);font-size:12px;pointer-events:none}.sqs .inu .unit~.in,.sqs .inu .in:has(+.unit){padding-right:44px}.sqs .stp{display:grid;grid-template-columns:34px minmax(0,1fr) 34px;height:38px;border:1px solid var(--l2);border-radius:9px;background:var(--fld);overflow:hidden}.sqs .stp:focus-within{border-color:var(--acci);box-shadow:0 0 0 3px var(--accs)}.sqs .fld.bad .stp{border-color:var(--crit)}.sqs .stp .sb{display:grid;place-items:center;color:var(--ink2);font-size:16px}.sqs .stp .sb:hover{background:var(--p3);color:var(--ink)}.sqs .stv{display:flex;align-items:center;justify-content:center;gap:3px;min-width:0}.sqs .stv .in{border:0;background:none;box-shadow:none;height:36px;padding:0 2px;text-align:center;font-weight:600;font-size:14.5px;font-variant-numeric:tabular-nums;width:100%}.sqs .stv .unit{color:var(--ink3);font-size:12px;margin-right:4px}.sqs .toggle{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;color:var(--ink2);font-weight:600;cursor:pointer;white-space:nowrap;position:relative}.sqs .toggle input{position:absolute;left:0;top:50%;transform:translateY(-50%);opacity:0;width:30px;height:18px;margin:0;cursor:pointer;z-index:1}.sqs .toggle i{position:relative;width:30px;height:18px;border-radius:9px;background:var(--p4);transition:background .15s;flex:none}.sqs .toggle i::after{content:'';position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--ink2);transition:transform .15s,background .15s}.sqs .toggle input:checked+i{background:var(--acc)}.sqs .toggle input:checked+i::after{transform:translateX(12px);background:#fff}.sqs .toggle input:focus-visible+i{outline:2px solid var(--acci);outline-offset:2px}.sqs .chips{display:flex;flex-wrap:wrap;gap:6px}.sqs .chip{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:999px;background:var(--p3);border:1px solid var(--l2);font-size:12.5px;font-weight:500}.sqs .chip.bad{border-color:var(--crit)}.sqs .chip .x{color:var(--ink3);font-size:15px;line-height:1;width:18px;height:18px;border-radius:50%}.sqs .chip .x:hover{background:var(--p4);color:var(--ink)}.sqs .g2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}.sqs .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sqs .pair{display:grid;grid-template-columns:minmax(0,1fr) 12px minmax(0,1fr);align-items:center;gap:6px}.sqs .pair>span{text-align:center;color:var(--ink3)}.sqs .rowf{display:flex;gap:8px;align-items:flex-end}.sqs .rowf>.fld{flex:1}.sqs .wbar{position:relative;display:block;height:8px;border-radius:4px;background:var(--p4);overflow:hidden}.sqs .wbar i{position:absolute;top:0;bottom:0;border-radius:4px}.sqs .wbar i.a{left:0;background:color-mix(in srgb,var(--k-water) 35%,transparent)}.sqs .wbar i.b{background:var(--k-water)}.sqs .notes{display:flex;flex-direction:column;gap:6px;padding:10px 12px 0}.sqs .banner{display:flex;align-items:center;gap:10px;padding:8px 10px 8px 13px;border-radius:11px;background:var(--accs);color:var(--ink);font-size:13px;line-height:1.4;border:1px solid color-mix(in srgb,var(--acci) 22%,transparent)}.sqs .banner>svg.i{color:var(--acci)}.sqs .banner.good{background:var(--goods);border-color:color-mix(in srgb,var(--good) 30%,transparent)}.sqs .banner.good>svg.i{color:var(--good)}.sqs .banner.warn{background:var(--warns);border-color:color-mix(in srgb,var(--warn) 35%,transparent)}.sqs .banner.warn>svg.i{color:var(--warn)}.sqs .banner.bad{background:var(--crits);border-color:color-mix(in srgb,var(--crit) 35%,transparent)}.sqs .banner.bad>svg.i{color:var(--crit)}.sqs .note{display:flex;gap:10px;padding:10px 12px;border-radius:11px;background:var(--accs);color:var(--ink2);font-size:12.5px;line-height:1.45}.sqs .note svg.i{color:var(--acci);margin-top:1px}.sqs .skel{padding:40px;text-align:center}.sqs .ed{container:ed/inline-size;display:flex;flex-direction:column;min-width:0}.sqs.night .ed{background:radial-gradient(1100px 460px at 28% -8%,rgba(62,106,225,.11),transparent 62%),var(--bg)}.sqs.phone .ed{padding-bottom:72px}.sqs .hdr.bar{display:flex;align-items:center;gap:14px;min-height:64px;padding:8px 16px;border:1px solid var(--l1);background:var(--p1);border-radius:var(--rr)}.sqs.night .hdr.bar{background:rgba(14,15,19,.75);border-radius:0;border-width:0 0 1px}.sqs .crumb{display:inline-flex;align-items:center;gap:4px;color:var(--ink2);font-weight:600;font-size:13px;padding:6px 8px 6px 4px;border-radius:8px;text-decoration:none;flex:none}.sqs .crumb:hover{color:var(--ink);background:var(--p3)}.sqs .ttl{min-width:0;flex:0 1 auto;max-width:540px;border-left:1px solid var(--l2);padding-left:14px}.sqs .ttl .h1{font-size:18px;font-weight:700;line-height:1.25;cursor:text;overflow-wrap:anywhere}.sqs .ttl .h1:focus{outline:none}.sqs .ttl .sub{font-size:12px;color:var(--ink3);line-height:1.35;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .hdr .lbs{display:none}.sqs .transport{margin:0 auto;display:flex;align-items:center;gap:5px;padding:5px 8px;background:var(--p2);border:1px solid var(--l1);border-radius:12px;flex:none}.sqs .transport .ib svg.i{fill:currentColor;stroke:none;width:13px;height:13px}.sqs .transport .tc{min-width:92px;padding:0 6px}.sqs .speed{height:26px;min-width:34px;padding:0 7px;border-radius:7px;background:var(--p3);color:var(--ink2);font-size:12px;font-weight:700;font-variant-numeric:tabular-nums}.sqs .hdr .acts{display:flex;align-items:center;gap:6px;flex:none}.sqs .vr{width:1px;height:24px;background:var(--l2);margin:0 4px}.sqs .diffb .badge{margin-left:2px}.sqs .ws{display:grid;grid-template-columns:minmax(0,1fr) 372px;gap:12px;padding:12px 0;min-width:0;align-items:start}.sqs.night .ws{padding:12px}.sqs .main{display:flex;flex-direction:column;gap:12px;min-width:0}.sqs .upper{order:-1;display:grid;grid-template-columns:330px minmax(0,1fr);gap:12px;min-width:0}.sqs.fill .ed{height:calc(100vh - var(--sq-top,0px));min-height:870px}.sqs.fill .mon .big{font-size:72px}.sqs.fill .notes .banner{padding-top:5px;padding-bottom:5px}.sqs.fill .ws{flex:1;min-height:0;align-items:stretch}.sqs.fill .main{min-height:0}.sqs.fill .tlp{flex:1;min-height:0}.sqs.fill .tlwrap{flex:1;min-height:0}.sqs.fill .plotbox{height:100%}.sqs.fill .insp{min-height:0;max-height:100%}.sqs:not(.fill) .insp{position:static;max-height:none}.sqs:not(.fill) .ipane{overflow:visible}.sqs .monp{position:relative;display:flex;flex-direction:column;overflow:hidden}.sqs .monwrap{flex:1;display:flex;min-height:0}.sqs .mon{position:relative;flex:1;display:flex;flex-direction:column;padding:15px 17px 12px;min-width:0;font-variant-numeric:tabular-nums}.sqs.night .monp .mon{background:linear-gradient(180deg,#15171c,#111216)}.sqs .mon .mh{display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px}.sqs .mon .dot{width:8px;height:8px;border-radius:50%;background:var(--c,var(--acci));box-shadow:0 0 10px var(--c,var(--acci))}.sqs .mon .clock{margin-left:auto;font-size:22px;font-weight:500;letter-spacing:-.01em}.sqs .mon .clock small{font-size:12.5px;color:var(--ink3);font-weight:500;margin-left:4px}.sqs .mon .big{display:flex;align-items:baseline;gap:6px;font-size:80px;font-weight:400;letter-spacing:-.045em;line-height:1;margin-top:6px}.sqs .mon .big small{font-size:22px;letter-spacing:0;color:var(--ink2)}.sqs .mon .togo{color:var(--ink2);font-size:15px;margin-top:3px}.sqs .mon .pbar{position:relative;height:6px;border-radius:3px;background:var(--p4);margin:12px 0 10px}.sqs .mon .pbar i{position:absolute;inset:0 auto 0 0;border-radius:3px;background:linear-gradient(90deg,var(--acc),var(--acci))}.sqs .mon .pbar b{position:absolute;top:-3px;width:2px;height:12px;margin-left:-1px;background:var(--ink3);border-radius:1px}.sqs .mon .mcard{display:grid;grid-template-columns:26px minmax(0,1fr) auto;column-gap:11px;row-gap:1px;align-items:center;padding:10px 11px;border-radius:11px;background:var(--p3);border:1px solid var(--l1)}.sqs .mon .mcard.mcn{background:var(--p2);border-style:dashed;border-color:var(--l2)}.sqs .mon .mcard.mcn .n{background:none;color:var(--ink);border:1.5px solid var(--l3)}.sqs .mon .mcard .mt{display:contents}.sqs .mon .mcard>.n{grid-row:1/3;align-self:start}.sqs .mon .mcard .tt{grid-column:2;grid-row:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .mon .mcard>.rt{grid-column:3;grid-row:1}.sqs .mon .mcard .ss{grid-column:2/4;grid-row:2}.sqs .ed .mon .mcard .ss{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;min-height:2.7em}.sqs .mon .dot.idle{box-shadow:none;opacity:.55}.sqs .mon .mcard .n{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--hl);color:var(--onhl);font-weight:700;font-size:13px;flex:none}.sqs .mon .mcard .mt{min-width:0;flex:1}.sqs .mon .mcard .tt{font-weight:600;font-size:15px;line-height:1.3}.sqs .mon .mcard .ss{color:var(--ink2);font-size:12.5px;line-height:1.35}.sqs .mon .rt{margin-left:auto;color:var(--ink2);font-size:12.5px;white-space:nowrap;text-align:right}.sqs .mon .next{display:flex;align-items:center;gap:10px;color:var(--ink2);font-size:13px;margin-top:7px;padding:0 4px}.sqs .mon .next .n{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;border:1.5px solid var(--l3);font-size:11px;font-weight:700;flex:none}.sqs .mon .next.more{padding-left:36px;color:var(--ink3);font-size:12px}.sqs .mon .cap{margin-top:auto;padding-top:10px;font-size:11.5px;color:var(--ink3);display:flex;gap:6px;align-items:center}.sqs .mon.compact{padding:10px 14px 10px}.sqs .mon.compact .crow{display:flex;align-items:center;gap:14px}.sqs .mon.compact .big{font-size:44px;margin:0}.sqs .mon.compact .cst{min-width:0}.sqs .mon.compact .tt{font-weight:600;font-size:14px}.sqs .mon.compact .togo{font-size:13px;margin:0}.sqs .mon.compact .pbar{margin:8px 44px 2px 0}.sqs .monx{position:absolute;right:8px;top:9px;z-index:2}.sqs .monp:has(.monx) .mh{padding-right:104px}.sqs .monp:has(.monx) .mh .clock{font-size:19px}.sqs .monp.hov .mon .clock{color:var(--acci)}.sqs .sqro{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sqs .rec{padding:12px 14px;display:flex;flex-direction:column;gap:9px}.sqs .ph-h{display:flex;align-items:center;gap:10px}.sqs .bph{display:none;flex:none;border-radius:6px;background-repeat:no-repeat;background-color:#fff}.sqs .idrow{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(172px,.8fr);gap:8px 14px;align-items:end;margin-bottom:6px}.sqs .idrow:has(.fld>.err){margin-bottom:22px}.sqs .idrow .ph-h{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sqs .idrow select.in{min-width:136px}.sqs .idrow .ph-h{padding-right:4px}.sqs .idrow .nm{column-gap:0}.sqs .idrow .fld{display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:'l' 'i' 'e';row-gap:4px}.sqs .idrow .fld>label{grid-area:l;display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--ink3);min-height:18px}.sqs .idrow .fld>label .cnt{margin-left:0}.sqs .idrow .fld>label .cnt::before{content:'·';margin-right:8px;color:var(--l3)}.sqs .idrow .fld>.in{grid-area:i}.sqs .idrow .fld>.err,.sqs .idrow .fld>.hint{grid-area:e;position:absolute;top:100%;left:2px;margin-top:2px;font-size:11px;line-height:1.2;white-space:nowrap}.sqs .idrow .fld>label .cnt{display:none}.sqs .idrow .fld:focus-within>label .cnt,.sqs .idrow .fld>label .cnt.over{display:inline}.sqs .idrow .fld{position:relative}.sqs .idrow .in{height:34px;font-size:13px}.sqs .idrow .nm .in{font-weight:600}.sqs .calc{display:grid;grid-template-columns:minmax(0,1fr) 18px minmax(0,1fr) 18px minmax(0,1fr) auto;align-items:stretch}.sqs .tile{position:relative;padding:9px 11px 9px 13px;background:var(--p2);border:1px solid var(--l1);border-radius:12px;min-width:0;transition:border-color .15s}.sqs .tile:hover{border-color:var(--l2)}.sqs .tile.isset{border-color:color-mix(in srgb,var(--acci) 34%,var(--l1))}.sqs .tile:focus-within{border-color:var(--acci);box-shadow:0 0 0 3px var(--accs)}.sqs .tile.derived{background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ink) 5%,transparent) 0 2px,transparent 2px 8px),var(--p2)}.sqs .tile.bad{border-color:var(--crit)}.sqs .tl-l{display:flex;align-items:center;gap:3px 6px;font-size:11.5px;font-weight:600;color:var(--ink2);white-space:nowrap}.sqs .tl-l svg.i{width:13px;height:13px;color:var(--ink3)}.sqs .tag{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:1px 6px;border-radius:5px;color:var(--acci);background:var(--accs)}.sqs:not(.night) .tag{color:var(--acc)}.sqs .tile.derived .tag{color:var(--ink2);background:var(--p4)}.sqs .tv{display:flex;align-items:baseline;gap:3px;margin-top:2px;min-width:0}.sqs .tv .tin{width:100%;min-width:0;background:none;border:0;outline:none;font-size:30px;font-weight:500;letter-spacing:-.03em;padding:0;line-height:1.15;font-variant-numeric:tabular-nums}.sqs .tile.derived .tv .tin{color:var(--ink2)}.sqs .tv em{font-style:normal;color:var(--ink3);font-size:13px;font-weight:500;flex:none}.sqs .tv em.pre{font-size:30px;letter-spacing:-.03em;font-weight:400;line-height:1.15}.sqs .nud{position:absolute;right:7px;top:7px;display:flex;gap:2px;opacity:0;transition:opacity .15s}.sqs .tile:hover .nud,.sqs .tile:focus-within .nud{opacity:1}.sqs .nud .sb{width:22px;height:22px;border-radius:6px;background:var(--p4);color:var(--ink2);font-size:14px;line-height:1}.sqs .lk{align-self:center;justify-self:center;width:18px;height:2px;background:repeating-linear-gradient(90deg,var(--l3) 0 3px,transparent 3px 6px)}.sqs .scale{margin-left:12px;padding-left:12px;border-left:1px solid var(--l1);display:flex;flex-direction:column;justify-content:center;gap:7px}.sqs .scale .seg button{padding:0 8px}.sqs .calch{margin-top:-3px}.sqs .rec{container:rec/inline-size}.sqs .minis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}.sqs .minis:has(>.sel){grid-template-columns:repeat(6,minmax(0,1fr))}.sqs .calc .tl-l{flex-wrap:wrap}.sqs .upper .rec .minis{flex:1}.sqs .minis .mt .hint,.sqs .minis .mt .err{margin-top:auto;padding-top:3px}.sqs .minis .mt{container-type:inline-size;display:flex;flex-direction:column;gap:0;padding:7px 10px;background:var(--p2);border:1px solid var(--l1);border-radius:11px;min-width:0}.sqs .minis .mt:focus-within{border-color:var(--acci)}.sqs .minis .mt.bad{border-color:var(--crit)}.sqs .minis .mt .tv .tin{font-size:20px;letter-spacing:-.02em}.sqs .minis .mt .tv em{font-size:12px}.sqs .minis .mt .tv .tin::placeholder{font-size:12.5px;letter-spacing:0;font-weight:500;color:var(--ink3)}.sqs .tv .tin:placeholder-shown+em{display:none}.sqs .minis .mt .hint,.sqs .minis .mt .err{font-size:11px;line-height:1.3}.sqs .minis .mt.sel>label{font-size:11.5px}.sqs .minis .mt.sel .in{height:30px;font-size:13px;margin-top:3px;padding-left:8px;padding-right:20px}@container (max-width:112px){.sqs .minis .tl-l svg.i{display:none}}@container rec (max-width:640px){.sqs .minis:has(>.sel){grid-template-columns:repeat(3,minmax(0,1fr))}}@container rec (max-width:480px){.sqs .minis,.sqs .minis:has(>.sel){grid-template-columns:repeat(6,minmax(0,1fr))}.sqs .minis>*{grid-column:span 2}.sqs .minis>:nth-child(4):nth-last-child(2),.sqs .minis>:nth-child(5):last-child{grid-column:span 3}}.sqs .tlp{display:flex;flex-direction:column;overflow:hidden;container:tlp/inline-size}@container tlp (max-width:1000px){.sqs .tlbar .add{order:5;flex:1 0 100%;margin-left:0;justify-content:flex-start}}.sqs .tlbar{display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid var(--l1);flex-wrap:wrap}.sqs .tlbar .meta{white-space:nowrap}.sqs .tlh{display:flex;flex-direction:column;gap:1px;line-height:1.15}.sqs .tlh .meta{font-size:11.5px}.sqs .add{display:flex;align-items:center;gap:1px;margin-left:6px;padding:3px;border-radius:10px;background:var(--fld);border:1px solid var(--l1)}.sqs .add .al{font-size:10.5px;font-weight:700;color:var(--ink3);padding:0 6px;letter-spacing:.06em;text-transform:uppercase}.sqs .add .ak{display:grid;place-items:center;width:30px;height:28px;border-radius:7px;color:var(--c);flex:none}.sqs .add .ak:hover{background:color-mix(in srgb,var(--c) 16%,transparent)}.sqs .add .ak[disabled]{opacity:.35}.sqs .more{position:relative}.sqs .more summary{list-style:none;display:grid;place-items:center;width:28px;height:28px;border-radius:7px;color:var(--ink2);cursor:pointer;font-weight:700;letter-spacing:.05em}.sqs .more summary::-webkit-details-marker{display:none}.sqs .more[open] summary{background:var(--p3)}.sqs .more .menu{position:absolute;right:0;top:34px;z-index:20;min-width:170px;padding:5px;background:var(--p2);border:1px solid var(--l2);border-radius:11px;box-shadow:0 18px 40px rgba(0,0,0,.3);display:flex;flex-direction:column}.sqs .more .menu button{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:7px;font-size:13px;font-weight:600;text-align:left}.sqs .more .menu button svg.i{color:var(--c)}.sqs .more .menu button:hover{background:var(--p3)}.sqs .tlwrap{position:relative;min-height:0;min-width:0}.sqs .tlwrap.v-tbl,.sqs .tlwrap.v-rail{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--l3) transparent}.sqs .lanes{position:absolute;left:0;top:0;width:48px;pointer-events:none;z-index:2;background:linear-gradient(90deg,var(--p1) 62%,transparent)}.sqs .lanes .ln{position:absolute;left:8px;font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);line-height:1.1}.sqs .lanes .ln small{display:block;font-size:9px;letter-spacing:0;text-transform:none;font-weight:600}.sqs .lanes .ya{position:absolute;right:10px;font-size:10px;color:var(--ink3);font-variant-numeric:tabular-nums}.sqs .mmap{position:relative;height:46px;margin:8px 10px 0;border-radius:9px;border:1px solid var(--l1);background:var(--p2);overflow:hidden;cursor:pointer;touch-action:none}.sqs .mmap svg.mini{height:100%}.sqs .mmap .mmw{position:absolute;top:0;bottom:0;border:1.5px solid var(--hl);border-radius:8px;background:color-mix(in srgb,var(--hl) 8%,transparent);pointer-events:none}.sqs .plotbox{width:100%;min-width:0;overflow:hidden}.sqs .zoomwrap{position:relative}.sqs .tlscroll{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 26px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 26px),transparent)}.sqs .offv{position:absolute;inset:0;pointer-events:none;z-index:3}.sqs .offc{position:absolute;display:inline-flex;align-items:center;gap:3px;height:24px;padding:0 6px 0 9px;border-radius:999px;border:1px solid var(--l2);background:color-mix(in srgb,var(--p2) 92%,transparent);backdrop-filter:blur(6px);color:var(--ink2);font-size:11px;font-weight:600;white-space:nowrap;pointer-events:auto;font-variant-numeric:tabular-nums;box-shadow:0 4px 14px rgba(0,0,0,.18)}.sqs .offc.r{right:8px}.sqs .offc.l{left:52px;padding:0 9px 0 6px}.sqs .offc svg.i{width:12px;height:12px;color:var(--ink3)}.sqs .tlscroll::-webkit-scrollbar{display:none}.sqs .tlscroll .plotbox{width:auto;overflow:visible}.sqs .ctr{position:absolute;left:50%;top:0;bottom:0;width:0;pointer-events:none;z-index:3}.sqs .ctr::before{content:'';position:absolute;top:20px;bottom:0;left:-1px;width:2px;background:var(--hl);box-shadow:0 0 12px var(--glow)}.sqs .ctr .knob{position:absolute;left:0;top:2px;transform:translateX(-50%);background:var(--hl);color:var(--onhl);font-size:11px;font-weight:700;padding:1px 7px;border-radius:6px;font-variant-numeric:tabular-nums}.sqs .tlfoot{display:flex;align-items:center;gap:12px;padding:8px 12px;border-top:1px solid var(--l1);font-size:12px;color:var(--ink3);flex-wrap:wrap}.sqs .tlfoot .ok{display:inline-flex;align-items:center;gap:6px;color:var(--good);font-weight:600}.sqs:not(.night) .tlfoot .ok{color:var(--goodi,var(--good))}.sqs .tlfoot .ok.bad{color:var(--crit)}.sqs .tlfoot .ok.todo{color:var(--ink2)}.sqs .tlfoot .ok svg.i{width:14px;height:14px}.sqs .warnline{color:var(--warn);font-weight:600}.sqs .keys{display:flex;align-items:center;gap:3px;white-space:nowrap;flex-wrap:wrap}.sqs .keys .dim{margin:0 6px 0 2px}.sqs .vw button{height:28px;flex:none}.sqs svg.tl{display:block;user-select:none;-webkit-user-select:none;touch-action:pan-y;font-family:var(--f,inherit);font-variant-numeric:tabular-nums;overflow:visible}.sqs svg.tl text{fill:var(--ink3);font-size:11px}.sqs svg.tl .sep{stroke:var(--l1)}.sqs svg.tl .lab{font-size:10px;font-weight:700;letter-spacing:.08em;fill:var(--ink3)}.sqs svg.tl .col{fill:var(--colf)}.sqs svg.tl .col.on{fill:var(--colon)}.sqs svg.tl .cole{stroke:color-mix(in srgb,var(--acci) 45%,transparent);stroke-dasharray:3 3}.sqs svg.tl .tk{stroke:var(--l2)}.sqs svg.tl .tk.mj{stroke:var(--l3)}.sqs svg.tl .g{stroke:var(--grid,var(--l1))}.sqs svg.tl .g.mj{stroke:var(--l1)}.sqs svg.tl .rl{font-size:11px;fill:var(--ink3)}.sqs svg.tl .rl.mn{fill:var(--ink2);font-weight:600}.sqs svg.tl .gh{stroke:var(--grid,var(--l1));stroke-dasharray:2 4}.sqs svg.tl .gh.z{stroke:var(--l2);stroke-dasharray:none}.sqs svg.tl .yax{font-size:10.5px}.sqs svg.tl .tgt{stroke:color-mix(in srgb,var(--acci) 55%,transparent);stroke-dasharray:4 4}.sqs svg.tl .gdl{stroke:var(--l3);stroke-dasharray:4 4}.sqs svg.tl .gdl.tl{stroke:color-mix(in srgb,var(--acci) 45%,transparent)}.sqs svg.tl .gdt{font-size:11px;fill:var(--ink3)}.sqs svg.tl .yax{paint-order:stroke;stroke:var(--p1);stroke-width:4px;stroke-linejoin:round}.sqs svg.tl .lbg{fill:var(--p1);opacity:.94;pointer-events:none}.sqs svg.tl .rl.hid{opacity:0}.sqs svg.tl .lab .lu{font-size:9.5px;font-weight:600;letter-spacing:0}.sqs svg.tl .ga0{stop-color:var(--acci);stop-opacity:.38}.sqs svg.tl .ga1{stop-color:var(--acci);stop-opacity:.03}.sqs svg.tl .gb0{stop-color:var(--acci);stop-opacity:.22}.sqs svg.tl .gb1{stop-color:var(--acci);stop-opacity:.02}.sqs svg.tl .hatch{fill:var(--hatchc)}.sqs svg.tl path.plan{fill:none;stroke:var(--k-water);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}.sqs svg.tl path.plan.dim{stroke:color-mix(in srgb,var(--k-water) 58%,transparent);stroke-width:2}.sqs svg.tl path.bypass{fill:none;stroke:var(--k-dilute);stroke-width:2.6;stroke-dasharray:5 4}.sqs svg.tl .mk rect{fill:var(--p1);stroke:var(--l3);stroke-width:1.5}.sqs svg.tl .mk text{font-size:10.5px;font-weight:700;fill:var(--ink2)}.sqs svg.tl .mk.on rect{fill:var(--hl);stroke:var(--hl)}.sqs svg.tl .mk.on text{fill:var(--onhl)}.sqs svg.tl .mkl{fill:none;stroke:var(--l2);stroke-dasharray:2 3}.sqs svg.tl .hd{cursor:grab;outline:none}.sqs svg.tl .hd .hit{fill:transparent}.sqs svg.tl .hd .dot{fill:var(--p1);stroke:var(--k-water);stroke-width:2.5}.sqs svg.tl .hd.bp .dot{stroke:var(--k-dilute)}.sqs svg.tl .hd:hover .dot,.sqs svg.tl .hd.on .dot{fill:var(--k-water)}.sqs svg.tl .hd.on .dot{filter:drop-shadow(0 0 6px var(--glow))}.sqs svg.tl .hd:focus-visible .dot{stroke:var(--hl);stroke-width:3}.sqs svg.tl .hdv{fill:var(--p1);stroke:var(--k-water);stroke-width:2}.sqs svg.tl .call rect{fill:var(--p2);stroke:var(--l2)}.sqs svg.tl .call .c1{font-size:12.5px;font-weight:700;fill:var(--ink)}.sqs svg.tl .call .c2{font-size:11px;fill:var(--ink2)}.sqs svg.tl rect.rate{fill:color-mix(in srgb,var(--c) 34%,transparent)}.sqs svg.tl rect.rate.on{fill:var(--c)}.sqs svg.tl .rtl{font-size:10px;font-weight:600;fill:var(--ink3)}.sqs svg.tl .gap line{stroke:var(--l3);stroke-dasharray:3 3}.sqs svg.tl .gap text{font-size:10.5px;fill:var(--ink3);font-weight:600}.sqs svg.tl rect.dd{fill:color-mix(in srgb,var(--acci) 6%,transparent);stroke:color-mix(in srgb,var(--acci) 30%,transparent);stroke-dasharray:4 3}.sqs svg.tl .ddt{font-size:11px;font-weight:600;fill:var(--ink3)}.sqs svg.tl .bar{cursor:grab;outline:none}.sqs svg.tl .bar .hit{fill:transparent}.sqs svg.tl .bar .body{fill:color-mix(in srgb,var(--c) 20%,var(--p1));stroke:color-mix(in srgb,var(--c) 55%,transparent);stroke-width:1}.sqs svg.tl .bar.f-wait .body{fill:color-mix(in srgb,var(--c) 14%,var(--p1));stroke-dasharray:3 2}.sqs svg.tl .bar:hover .body{fill:color-mix(in srgb,var(--c) 30%,var(--p1))}.sqs svg.tl .bar.on .body{fill:color-mix(in srgb,var(--c) 34%,var(--p1));stroke:var(--c);stroke-width:1.8;filter:drop-shadow(0 6px 14px color-mix(in srgb,var(--c) 35%,transparent))}.sqs svg.tl .bar.lap .body{stroke:var(--warn);stroke-width:1.8}.sqs svg.tl .bar:focus-visible .body{stroke:var(--hl);stroke-width:2.2}.sqs svg.tl .bar .stripe{fill:var(--c)}.sqs svg.tl .bar .ki path{fill:none;stroke:var(--c);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.sqs:not(.night) svg.tl .bar .ki path{stroke:color-mix(in srgb,var(--c) 70%,var(--ink))}.sqs svg.tl .ctx{pointer-events:none}.sqs svg.tl .bar .cl{font-size:12px;font-weight:600;fill:var(--ink)}.sqs svg.tl .bar .cs{font-size:10.5px;fill:var(--ink2)}.sqs svg.tl .bar .cn{font-size:10px;font-weight:700;fill:var(--ink2)}.sqs svg.tl .nb rect{fill:var(--p3);stroke:var(--l3);stroke-width:1}.sqs svg.tl .nb text{font-size:9px;font-weight:700;fill:var(--ink2)}.sqs svg.tl .ctx.on .nb rect{fill:var(--hl);stroke:var(--hl)}.sqs svg.tl .ctx.on .nb text{fill:var(--onhl)}.sqs svg.tl .call{transition:opacity .2s}.sqs svg.tl .call.thru{opacity:.16}.sqs svg.tl .edge{cursor:ew-resize;outline:none}.sqs svg.tl .edge .hit{fill:transparent}.sqs svg.tl .edge .grip{fill:var(--hl);stroke:var(--p1);stroke-width:1.5}.sqs svg.tl .edge:focus-visible .grip{fill:var(--acci)}.sqs svg.tl .sdl{font-size:11.5px;font-weight:600;fill:var(--ink2)}.sqs svg.tl .sdl tspan[data-i]{cursor:pointer}.sqs svg.tl .sdl tspan[data-i]:hover{fill:var(--ink)}.sqs svg.tl .fwin{fill:color-mix(in srgb,var(--acci) 12%,transparent);stroke:color-mix(in srgb,var(--acci) 45%,transparent);stroke-width:1}.sqs svg.tl .fwh{opacity:.5;pointer-events:none}.sqs svg.tl .flab{font-size:11.5px;fill:var(--ink3)}.sqs svg.tl .flab .fh{fill:var(--acci);font-weight:600}.sqs:not(.night) svg.tl .flab .fh{fill:var(--acc)}.sqs svg.tl .fk{cursor:ew-resize;outline:none}.sqs svg.tl .fk .hit{fill:transparent}.sqs svg.tl .fk .grip{fill:var(--acci)}.sqs svg.tl .fk .tgrip{fill:var(--hl);stroke:var(--acci);stroke-width:2}.sqs svg.tl .fk:hover .grip,.sqs svg.tl .fk:focus-visible .grip{fill:var(--hl)}.sqs svg.tl .fk:focus-visible .tgrip{stroke:var(--hl);fill:var(--acci)}.sqs svg.tl .hov{stroke:var(--l3);pointer-events:none}.sqs svg.tl .ph{pointer-events:none}.sqs svg.tl .ph line{stroke:var(--hl);stroke-width:2;filter:drop-shadow(0 0 5px var(--glow))}.sqs svg.tl .phg{pointer-events:none}.sqs svg.tl .phg .phk{fill:var(--hl)}.sqs svg.tl .phg .pht{fill:var(--onhl);font-size:11px;font-weight:700}.sqs:not(.night) svg.tl .phg .phk,.sqs:not(.night) svg.tl .ph .phd{fill:var(--acc)}.sqs:not(.night) svg.tl .phg .pht{fill:var(--onacc)}.sqs:not(.night) svg.tl .ph line{stroke:var(--acc);filter:none}.sqs svg.tl .ph .phd{fill:var(--hl);stroke:color-mix(in srgb,var(--acci) 35%,transparent);stroke-width:6;filter:drop-shadow(0 0 7px var(--glow))}.sqs .tblwrap{overflow-x:auto;padding-bottom:12px}.sqs .tbl thead th{position:sticky;top:0;z-index:1;background:var(--p1)}.sqs .rail{list-style:none;margin:0 auto;padding:10px 14px 14px;display:flex;flex-direction:column;max-width:980px}.sqs .rstep{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:start;position:relative}.sqs .rstep::before{content:'';position:absolute;left:62px;top:0;bottom:0;width:2px;background:var(--l2)}.sqs .rstep:first-child::before{top:18px}.sqs .rt0{font-size:12px;font-weight:600;color:var(--ink3);text-align:right;padding-top:10px;font-variant-numeric:tabular-nums}.sqs .rbody{display:grid;grid-template-columns:30px minmax(0,1fr) minmax(180px,36%);align-items:center;gap:14px;padding:7px 14px 7px 0;border-radius:11px;text-align:left;min-width:0;width:100%;position:relative}.sqs .rw{display:flex;flex-direction:column;gap:6px;min-width:0}.sqs .rwn{display:flex;align-items:baseline;gap:4px;font-size:12px;color:var(--ink3);font-variant-numeric:tabular-nums;white-space:nowrap}.sqs .rwn b{font-size:13.5px;color:var(--ink)}.sqs .rwn .rwt{margin-left:auto}.sqs .rwn.none{color:var(--ink3)}.sqs .rw .wbar{height:6px}.sqs button.rbody:hover .rtx b{color:var(--acci)}.sqs .rk{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:color-mix(in srgb,var(--c,var(--acci)) 18%,var(--p1));color:var(--c,var(--acci));flex:none;border:1.5px solid color-mix(in srgb,var(--c,var(--acci)) 50%,transparent)}.sqs .rk svg.i{width:15px;height:15px}.sqs .rstep.on .rk{background:var(--c);color:var(--p1)}.sqs .rstep.on .rbody{background:var(--colon)}.sqs .rtx{display:flex;flex-direction:column;gap:1px;min-width:0;padding-top:2px}.sqs .rtx b{font-size:13.5px;font-weight:650}.sqs .rsub{font-size:12px;color:var(--ink2);font-variant-numeric:tabular-nums}.sqs .rins{font-size:12px;color:var(--ink3);font-style:italic}.sqs .rgap{display:flex;align-items:center;gap:10px;min-height:30px;padding-left:76px;font-size:11.5px;color:var(--ink3);position:relative}.sqs .rgap::before{content:'';position:absolute;left:62px;top:0;bottom:0;width:2px;background:repeating-linear-gradient(var(--l2) 0 3px,transparent 3px 6px)}.sqs .radd{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:600;color:var(--acci);opacity:0;transition:opacity .15s;padding:2px 6px;border-radius:6px}.sqs .rgap:hover .radd,.sqs .radd:focus-visible{opacity:1}.sqs .radd svg.i{width:12px;height:12px}.sqs .rfin .rk{--c:var(--acci)}.sqs .rfin::before{bottom:auto;height:18px}.sqs .tbl{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}.sqs .tbl th{text-align:left;font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink3);padding:9px 12px;border-bottom:1px solid var(--l1);white-space:nowrap}.sqs .tbl td{padding:7px 12px;border-bottom:1px solid var(--l1);vertical-align:middle}.sqs .tbl .wtc{white-space:nowrap}.sqs .tbl .wtc .wbar{display:inline-block;vertical-align:middle;width:64px;height:5px;margin-left:10px}.sqs .tbl .ins.none{color:var(--ink3)}.sqs .tbl .finrow td{border-bottom:0;color:var(--ink2)}.sqs .tbl .finrow .kname{color:var(--acci)}.sqs:not(.night) .tbl .finrow .kname{color:var(--acc)}.sqs .fdot{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--accs);color:var(--acci)}.sqs .fdot svg.i{width:12px;height:12px}.sqs .tbl tr.on td{background:var(--accs)}.sqs .tbl .gaprow td{padding:2px 12px 2px 52px;font-size:11px;color:var(--ink3);border-bottom-style:dashed}.sqs .tbl .ins{color:var(--ink2);max-width:260px}.sqs .kname{display:inline-flex;align-items:center;gap:8px;font-weight:600;padding:4px 8px 4px 4px;border-radius:8px;line-height:1.2;vertical-align:middle}.sqs .kname svg.i{color:var(--c)}.sqs .kname:hover{background:var(--p3)}.sqs .insp{display:flex;flex-direction:column;overflow:hidden;position:relative}.sqs .insp .shade{position:absolute;left:1px;right:8px;bottom:1px;height:48px;border-radius:0 0 var(--rr) var(--rr);background:linear-gradient(transparent,var(--p1));pointer-events:none;opacity:0;transition:opacity .2s}.sqs .insp.more .shade{opacity:1}.sqs .tabs{display:flex;gap:2px;padding:6px 8px 0;border-bottom:1px solid var(--l1);background:var(--p1);border-radius:var(--rr) var(--rr) 0 0}.sqs .tabs button{flex:1;height:40px;font-weight:600;font-size:13px;color:var(--ink3);border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap;padding:0 4px}.sqs .tabs button:hover{color:var(--ink2)}.sqs .tabs button[aria-selected=true]{color:var(--ink);border-color:var(--acci)}.sqs .tabs button.bad::after{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--crit);margin-left:5px;vertical-align:2px}.sqs .ipane{flex:1;min-height:0;overflow:auto;padding:14px 15px 16px;scrollbar-width:thin;scrollbar-color:var(--l3) transparent}.sqs .pane{display:flex;flex-direction:column;gap:14px}.sqs .ph2{font-size:15px}.sqs .sh{display:flex;align-items:center;gap:12px}.sqs .kbadge{display:grid;place-items:center;width:40px;height:40px;border-radius:11px;background:color-mix(in srgb,var(--c) 16%,transparent);color:var(--c);flex:none}.sqs .kbadge svg.i{width:20px;height:20px}.sqs .sht{min-width:0;flex:1}.sqs .sh .sno{font-size:11.5px;color:var(--ink3);font-weight:600;font-variant-numeric:tabular-nums}.sqs .sh .sttl{font-size:18px;font-weight:700}.sqs .navs{display:flex;gap:2px}.sqs .kgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px}.sqs .kgrid button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 2px 6px;border-radius:9px;font-size:10.5px;font-weight:600;color:var(--ink2);border:1px solid transparent;line-height:1.2;text-align:center}.sqs .kgrid button svg.i{color:var(--c);width:17px;height:17px}.sqs .kgrid button:hover{background:var(--p2);color:var(--ink)}.sqs .kgrid button[aria-checked=true]{background:color-mix(in srgb,var(--c) 14%,transparent);border-color:color-mix(in srgb,var(--c) 55%,transparent);color:var(--ink)}.sqs .wto{display:flex;flex-direction:column;gap:8px}.sqs .nowater{padding:10px 12px;border-radius:10px;background:var(--p2)}.sqs .acts5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.sqs .acts5 button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:9px 2px;border-radius:10px;background:var(--p2);border:1px solid var(--l1);font-size:11px;font-weight:600;color:var(--ink2)}.sqs .acts5 button:hover{background:var(--p3);color:var(--ink)}.sqs .acts5 button.d{color:var(--crit)}.sqs .acts5 button[disabled]{opacity:.4;cursor:default}.sqs .finvis{position:relative;padding:12px 12px 10px;border-radius:12px;background:var(--p2);border:1px solid var(--l1)}.sqs .fmini{position:relative;height:84px;margin:0 9px}.sqs .fmini svg.mini{display:block;width:100%;height:100%}.sqs .fzb{position:absolute;top:0;bottom:0;border:1.5px solid var(--acci);border-radius:6px;background:color-mix(in srgb,var(--acci) 12%,transparent)}.sqs .ffun{display:block;height:14px;margin:0 9px;background:linear-gradient(color-mix(in srgb,var(--acci) 20%,transparent),color-mix(in srgb,var(--acci) 3%,transparent))}.sqs .ftrack .ftm{position:absolute;top:27px;width:1px;height:5px;margin-left:-.5px;background:var(--l3)}.sqs .ftrack .fends{position:absolute;left:0;right:0;top:41px;height:14px;font-size:10.5px;color:var(--ink3);font-variant-numeric:tabular-nums}.sqs .ftrack .fend{position:absolute;top:0}.sqs .ftrack .fend.l{left:0}.sqs .ftrack .fend.r{right:0}.sqs .ftrack{position:relative;height:44px;margin:24px 9px 22px;touch-action:none}.sqs .ftrack .fbase{position:absolute;left:0;right:0;top:20px;height:4px;border-radius:2px;background:var(--p4)}.sqs .ftrack .fpre{position:absolute;left:0;top:20px;height:4px;border-radius:2px;background:color-mix(in srgb,var(--k-water) 60%,transparent)}.sqs .ftrack .flast{position:absolute;top:11px;width:2px;height:22px;margin-left:-1px;border-radius:1px;background:var(--ink3)}.sqs .ftrack .fw{position:absolute;top:10px;height:24px;border-radius:7px;border:1px solid color-mix(in srgb,var(--acci) 55%,transparent);background:repeating-linear-gradient(135deg,var(--hatchc) 0 2px,transparent 2px 7px),color-mix(in srgb,var(--acci) 12%,transparent)}.sqs .fg{position:absolute;top:0;width:28px;height:44px;margin-left:-14px;display:grid;place-items:center;cursor:ew-resize;touch-action:none;outline:none}.sqs .fg .bar2{width:5px;height:26px;border-radius:3px;background:var(--acci);box-shadow:0 0 0 3px var(--p2)}.sqs .fg .dia{width:13px;height:13px;transform:rotate(45deg);background:var(--hl);border:2px solid var(--acci);border-radius:2px}.sqs .fg:focus-visible .bar2,.sqs .fg:focus-visible .dia{outline:2px solid var(--hl);outline-offset:2px}.sqs .fg .fgl{position:absolute;top:43px;font-size:11px;font-weight:700;color:var(--ink2);white-space:nowrap;font-variant-numeric:tabular-nums}.sqs .fg-min .fgl{right:calc(50% + 2px)}.sqs .fg-max .fgl{left:calc(50% + 2px)}.sqs .fg-target .fgl{color:var(--ink);top:-16px;left:50%;transform:translateX(-50%)}.sqs .flegend{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0 9px;font-size:11px;color:var(--ink3)}.sqs .flegend span{display:inline-flex;align-items:center;gap:6px}.sqs .flegend i{display:inline-block;width:12px;height:4px;border-radius:2px}.sqs .flegend .lg-pre{background:color-mix(in srgb,var(--k-water) 60%,transparent)}.sqs .flegend .lg-last{width:2px;height:11px;background:var(--ink3)}.sqs .flegend .lg-win{width:14px;height:9px;border:1px solid var(--acci);background:color-mix(in srgb,var(--acci) 14%,transparent)}.sqs .flegend .lg-tgt{width:8px;height:8px;transform:rotate(45deg);background:var(--hl);border:1.5px solid var(--acci);border-radius:1px}.sqs .ffacts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.sqs .ffacts div{padding:8px 10px;border-radius:10px;background:var(--p2);border:1px solid var(--l1)}.sqs .ffacts dt{font-size:11px;color:var(--ink3);font-weight:600}.sqs .ffacts dd{margin:0;font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}.sqs .ffacts dd small{display:block;font-size:11px;font-weight:500;color:var(--ink3);line-height:1.3;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .rule{display:flex;gap:8px;padding:10px 12px;border-radius:10px;background:var(--accs);font-size:12.5px;color:var(--ink);line-height:1.45}.sqs .rule svg.i{color:var(--acci);margin-top:1px}.sqs details.fs{border:1px solid var(--l1);border-radius:11px;background:var(--p2);min-width:0}.sqs details.fs>summary{list-style:none;display:flex;align-items:center;gap:8px;padding:10px 12px;font-weight:600;font-size:13px;cursor:pointer;border-radius:11px}.sqs details.fs>summary::-webkit-details-marker{display:none}.sqs details.fs>summary:hover{background:var(--p3)}.sqs details.fs>summary .stt{white-space:nowrap}.sqs details.fs>summary .meta{margin-left:auto;text-align:right;font-weight:500;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sqs details.fs>summary svg.i{width:14px;height:14px;color:var(--acci);transition:transform .15s}.sqs:not(.night) details.fs>summary svg.i{color:var(--acc)}.sqs details.fs>summary .ich{display:none}.sqs details.fs:is([open],.filled)>summary .ich{display:block}.sqs details.fs:is([open],.filled)>summary .ipl{display:none}.sqs details.fs[open]>summary .ich{transform:rotate(90deg)}.sqs details.fs[open]>summary{color:var(--ink)}.sqs details.fs:not([open]):not(.filled){border-style:dashed;background:none}.sqs details.fs:not(.filled)>summary .meta{display:none}.sqs .fsb{padding:2px 12px 12px;display:flex;flex-direction:column;gap:10px}.sqs .tiles{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-auto-flow:row dense;gap:6px}.sqs .tiles details[open]{grid-column:1/-1}.sqs .about>details.fs+details.fs{margin-top:-6px}.sqs .adj{display:flex;flex-direction:column;gap:6px;padding-bottom:8px;border-bottom:1px dashed var(--l1)}.sqs .say{color:var(--ink2);font-size:12.5px}.sqs .bytes{display:grid;gap:8px}.sqs .bytes .meta{line-height:1.4}.sqs .bytes .meta.over{color:var(--crit);font-weight:700}.sqs .bytes .wbar{width:100%;height:6px}.sqs .radios{display:flex;flex-direction:column;gap:5px}.sqs .opt{display:flex;gap:10px;align-items:flex-start;padding:9px 11px;border-radius:10px;border:1px solid var(--l1);background:var(--p2);cursor:pointer}.sqs .opt.on{border-color:var(--acci);background:var(--accs)}.sqs .opt input{margin-top:3px;accent-color:var(--acc)}.sqs .opt .t{display:block;font-weight:600;font-size:13px}.sqs .opt .s{display:block;color:var(--ink3);font-size:12px}.sqs .fresh .ft{position:relative;display:flex;height:10px;border-radius:5px;overflow:visible}.sqs .fresh .ft i{display:block;height:10px}.sqs .fresh .ft .f0{background:var(--p4);border-radius:5px 0 0 5px}.sqs .fresh .ft .f1{background:var(--acci)}.sqs .fresh .ft .f2{background:color-mix(in srgb,var(--ink3) 35%,transparent);border-radius:0 5px 5px 0}.sqs .fresh .ft b{position:absolute;top:-4px;width:3px;height:18px;margin-left:-1.5px;background:var(--hl);border-radius:2px}.sqs .fresh .rw{position:relative;height:6px;margin-top:4px}.sqs .fresh .rw span{position:absolute;top:0;height:4px;border-radius:2px;background:var(--acc)}.sqs .fresh .fl{display:flex;justify-content:space-between;font-size:11px;color:var(--ink3);margin-top:2px}.sqs .ccard{border-radius:14px;border:1px solid var(--l2);background:var(--p2);overflow:hidden}.sqs .ccard .cv{height:100px;background:var(--p1);border-bottom:1px solid var(--l1)}.sqs .ccard .cb{padding:11px 13px 13px;display:flex;flex-direction:column;gap:5px}.sqs .ccard .t{font-weight:700;font-size:15px}.sqs .ccard .s,.sqs .ccard .nums{font-size:12.5px;color:var(--ink2)}.sqs .ccard .d{margin:4px 0 0;padding-top:8px;border-top:1px solid var(--l1);font-size:12.5px;font-weight:400;line-height:1.5;color:var(--ink3)}.sqs .ccard .t{font-size:16px}.sqs .ccard ul.say{margin:0;padding-left:18px}.sqs .ccard .by{color:var(--ink3)}.sqs .big-send{height:48px;font-size:15px;border-radius:12px;width:100%}.sqs .send>.btn.s{align-self:flex-start}.sqs svg.mini{display:block;width:100%;height:100%}.sqs svg.mini .mg{stroke:var(--grid,var(--l1))}.sqs svg.mini .mw{fill:color-mix(in srgb,var(--acci) 12%,transparent)}.sqs svg.mini .mt{stroke:color-mix(in srgb,var(--acci) 50%,transparent);stroke-dasharray:2 2}.sqs svg.mini .gs0{stop-color:var(--acci);stop-opacity:.34}.sqs svg.mini .gs1{stop-color:var(--acci);stop-opacity:.02}.sqs svg.mini .ml{fill:none;stroke:var(--k-water);stroke-width:1.8;vector-effect:non-scaling-stroke}.sqs svg.mini .mb{fill:var(--c)}.sqs .dlg{color:var(--ink);background:var(--p2);border:1px solid var(--l2);padding:20px;box-shadow:0 30px 80px rgba(0,0,0,.4);font-family:var(--f,inherit)}.sqs .dlg::backdrop{background:rgba(5,6,8,.5)}.sqs .dlg.drawer{position:fixed;inset:0 0 0 auto;margin:0;width:min(460px,100vw);height:100%;max-height:none;border-radius:20px 0 0 20px;border-width:0 0 0 1px;padding:24px 22px;flex-direction:column;gap:10px}.sqs .dlg.drawer .acts{margin-top:auto;border-top:1px solid var(--l1)}.sqs .dlg .none{color:var(--ink2);padding:12px 0 4px}.sqs .dlg.drawer[open]{display:flex}.sqs .dlg .dh{display:flex;align-items:center;gap:10px}.sqs .dlg h2{font-size:19px}.sqs .diff{list-style:none;padding:0;margin:6px 0 0;display:flex;flex-direction:column;gap:6px;font-size:13px;overflow:auto;min-height:0;font-variant-numeric:tabular-nums}.sqs .diff li{padding:9px 11px;background:var(--p1);border-radius:10px;border:1px solid var(--l1);line-height:1.45}.sqs .diff li .w{display:inline-block;min-width:112px;color:var(--ink2);font-size:12.5px;font-weight:600}.sqs .diff li .cl{font-size:0}.sqs .diff li s{color:var(--ink3)}.sqs .diff li .ar{color:var(--ink3)}.sqs .diff li b{color:var(--acci);font-weight:600}.sqs:not(.night) .diff li b{color:var(--acc)}.sqs .dlg .acts{display:flex;justify-content:flex-end;gap:8px;padding-top:12px}.sqs .toast{position:fixed;left:50%;bottom:28px;z-index:60;transform:translateX(-50%);display:flex;align-items:center;gap:9px;padding:11px 16px;border-radius:12px;background:var(--hl);color:var(--onhl);font-weight:600;font-size:13.5px;box-shadow:0 18px 40px rgba(0,0,0,.35);font-family:var(--f,inherit);transition:opacity .35s,transform .35s}.sqs .toast svg.i{color:var(--acc)}.sqs .toast.out{opacity:0;transform:translate(-50%,8px)}.sqs .toast.bad{background:var(--p3);color:var(--ink);border:1px solid var(--crit)}.sqs .toast.bad svg.i{color:var(--crit)}.sqs.phone .toast{bottom:84px}.sqs:not(.phone) .toast{left:auto;right:24px;bottom:calc(24px + var(--dock,0px));transform:none;max-width:340px}.sqs:not(.phone) .toast.out{transform:translateY(8px)}.sqs .mbar{display:flex;align-items:center;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:30;padding:9px 12px calc(9px + env(safe-area-inset-bottom));background:color-mix(in srgb,var(--p1) 94%,transparent);backdrop-filter:blur(14px);border-top:1px solid var(--l2);color:var(--ink);font-family:var(--f,inherit)}[data-mode=panel] .sqs .mbar{bottom:calc(var(--tabs,0px) + env(safe-area-inset-bottom,0px));padding-bottom:9px}.sqs .monp.wplay{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center}.sqs .monp.wplay>.play{width:42px;height:42px;margin-left:12px}.sqs .monp.wplay .mon{padding-left:12px}.sqs .mbar .mtc{font-size:12.5px;color:var(--ink3);font-variant-numeric:tabular-nums;white-space:nowrap}.sqs .mbar .mtc b{color:var(--ink);font-size:15px}.sqs .mbar .sum{flex:1;min-width:0;font-size:12px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}.sqs .mbar .badge{margin-left:2px}@container ed (max-width:1400px){.sqs .upper{grid-template-columns:300px minmax(0,1fr)}}@container ed (max-width:1240px){.sqs .ws{grid-template-columns:minmax(0,1fr) 340px}.sqs .keys{display:none}.sqs .hdr .lbt{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sqs .hdr .lbs{display:inline}.sqs .hdr .btn:has(.lbt){padding:0 10px}.sqs .ttl .sub .sa{display:none}.sqs .ttl{max-width:none;flex:1 1 auto}.sqs .transport{margin:0}.sqs .transport .tc{min-width:0}}@container ed (max-width:1100px){.sqs .upper{grid-template-columns:minmax(0,1fr)}.sqs:not(.fill) .upper{order:1}}@container ed (max-width:1000px){.sqs .ws{grid-template-columns:minmax(0,1fr)}.sqs .ipane{overflow:visible}.sqs .calc{grid-template-columns:minmax(0,1fr) 12px minmax(0,1fr) 12px minmax(0,1fr)}.sqs .calc .scale{grid-column:1/-1;flex-direction:row;align-items:center;margin:8px 0 0;padding:0;border:0}.sqs .hdr.bar{flex-wrap:wrap}}@container ed (max-width:760px){.sqs .hdr.bar{gap:6px 8px;padding:8px 10px;min-height:0;border-radius:0;border-width:0 0 1px}.sqs .crumb span{display:none}.sqs .ttl{flex:1;border:0;padding-left:0;max-width:none}.sqs .ttl .h1{font-size:16.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .ttl .sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .ttl .sub .scp{display:none}.sqs .transport,.sqs .vr,.sqs .tbsend,.sqs .diffb{display:none}.sqs .hdr .acts{gap:2px}.sqs .hdr .acts .btn.p{height:34px;padding:0 12px}.sqs .notes{padding:8px 10px 0}.sqs .ws,.sqs.night .ws{padding:10px;gap:10px}.sqs .main{gap:10px}.sqs .upper{display:contents}.sqs .monp{order:-2}.sqs .tlp{order:-1}.sqs .monp .mon{display:flex}.sqs .monp .mon>.mcard{align-self:stretch}.sqs .mon .big{font-size:64px}.sqs .idrow{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.sqs .idrow .ph-h,.sqs .idrow .nm{grid-column:1/-1}.sqs .idrow .fld{grid-template-columns:minmax(0,1fr);grid-template-areas:'l' 'i' 'e'}.sqs .idrow .fld>.err,.sqs .idrow .fld>.hint{position:static;white-space:normal}.sqs .calc .scale{justify-content:flex-start}.sqs .calc .scale .seg{flex:1}.sqs .tile{padding:8px 9px}.sqs .tv .tin,.sqs .tv em.pre{font-size:23px}.sqs .tl-l{font-size:11px}.sqs .nud{display:none}.sqs .tlbar{padding:9px 10px;gap:8px}.sqs .tlbar .add{order:5;margin:0;width:100%;overflow-x:auto;justify-content:space-between;scrollbar-width:none}.sqs .add .ak{width:24px}.sqs .add .al{padding:0 2px 0 4px;font-size:9.5px}.sqs.hosted .hdr.bar{flex-wrap:wrap}.sqs.hosted .ttl{flex:1 1 calc(100% - 44px)}.sqs.hosted .hdr .acts{flex:1 0 100%;justify-content:flex-end}.sqs.hosted .hdr .diffb{display:inline-flex;height:34px;padding:0 10px}.sqs .tlfoot{padding:8px 10px}.sqs .insp{overflow:visible}.sqs .tabs{position:sticky;top:var(--sq-top,0px);z-index:5;overflow-x:auto;scrollbar-width:none}.sqs .ipane{padding:12px}.sqs .tiles{grid-template-columns:minmax(0,1fr)}.sqs .g3{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.sqs .acts5 button{font-size:10.5px}}@media (max-width:760px){.sqs .dlg.drawer{inset:auto 0 0 0;width:100%;height:auto;max-height:85vh;border-radius:18px 18px 0 0}}.sqs.home{padding:0 0 24px}.sqs .lib-c{container-type:inline-size}.sqs .lib-page{--lp:clamp(32px,4.5vw,64px);display:flex;flex-direction:column;gap:40px;max-width:calc(1216px + 2 * var(--lp));margin:0 auto;padding:0 var(--lp)}.sqs .hero{display:flex;align-items:flex-end;gap:24px;padding-top:44px}.sqs .hero .h1{font-size:64px;font-weight:600;letter-spacing:-.035em;line-height:1.02}.sqs .hero .h1:focus{outline:none}.sqs .lede{margin-top:14px;max-width:640px;color:var(--ink2);font-size:16px;line-height:1.5}.sqs .hero .acts{display:flex;gap:8px;flex:none}.sqs .stage{display:grid;grid-template-columns:340px minmax(0,1fr);border:1px solid var(--l2);border-radius:20px;background:var(--p1);overflow:hidden;box-shadow:var(--shadow2);min-height:520px;margin-top:-12px}.sqs.night .stage{background:radial-gradient(900px 400px at 70% -20%,rgba(62,106,225,.14),transparent 60%),#101115}.sqs .stage.empty{place-items:center;grid-template-columns:1fr}.sqs .stage .sl{border-right:1px solid var(--l1);display:flex;min-width:0}.sqs .stage .sl .monwrap{display:flex;flex:1}.sqs .stage .sl .mon{padding:22px 22px 16px}.sqs .stage .sl .mon .big{font-size:104px;margin-top:10px}.sqs .stage .sl .mon .togo{margin-bottom:6px}.sqs .stage .sl .mon .mcard{margin-top:6px}.sqs .stage .sl .mon .next{margin-top:0;padding:9px 4px;border-bottom:1px solid var(--l1)}.sqs .stage .sl .mon .next:last-of-type{border-bottom:0}.sqs .stage .sl .mon .next.fin{color:var(--ink3)}.sqs .stage .srt{display:flex;flex-direction:column;gap:14px;padding:18px 20px 0;min-width:0}.sqs .chipsrow{display:flex;gap:6px;flex-wrap:wrap}.sqs .pick{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:999px;border:1px solid var(--l2);background:var(--p2);font-size:12.5px;font-weight:600;color:var(--ink2);white-space:nowrap}.sqs .pick:hover{color:var(--ink);border-color:var(--l3)}.sqs .pick[aria-pressed=true],.sqs .pick.on{color:var(--ink);border-color:var(--acci);background:var(--accs)}.sqs .pick .bph{border-radius:50%;margin-left:-8px}.sqs .sh2{display:flex;align-items:center;gap:14px}.sqs .sh2 h2{font-size:30px;font-weight:600;letter-spacing:-.02em}.sqs .kick{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink3);margin-bottom:2px}.sqs .minis .mth{font-size:11px;font-weight:700;padding:2px 7px;border-radius:6px;background:var(--p3);color:var(--ink2)}.sqs .stage .kick .mth{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px 0 3px;border-radius:999px;border:1px solid var(--l2);background:var(--p2);font-size:11.5px;font-weight:700;color:var(--ink);overflow:hidden}.sqs .stage .kick .mth .bph{border-radius:50%}.sqs .by{color:var(--ink3);font-size:13px}.sqs .trp{display:flex;align-items:center;gap:10px;padding:4px 12px 4px 4px;border:1px solid var(--l1);border-radius:999px;background:var(--p2)}.sqs .trp .play{width:32px;height:32px}.sqs .facts{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));margin:0;border:1px solid var(--l1);border-radius:12px;overflow:hidden}.sqs .facts div{padding:8px 12px;border-left:1px solid var(--l1);min-width:0}.sqs .facts div:first-child{border-left:0}.sqs .facts dt{font-size:11px;color:var(--ink3);font-weight:600}.sqs .facts dd{margin:0;font-size:17px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .facts dd small{font-size:11.5px;color:var(--ink3);font-weight:500}.sqs .stl{flex:1;min-width:0;margin:0 -20px;border-top:1px solid var(--l1)}.sqs .lsec{display:flex;flex-direction:column;gap:14px}.sqs .lh{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.sqs .lh h2{font-size:21px;font-weight:600}.sqs .meter{display:inline-flex;align-items:center;gap:10px}.sqs .meter i{display:block;width:90px;height:5px;border-radius:3px;background:var(--p4);overflow:hidden}.sqs .meter b{display:block;height:100%;background:var(--acci)}.sqs .dgrid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:12px}.sqs .dcard{display:flex;align-items:center;gap:12px;padding:10px;border-radius:14px;border:1px solid var(--l1);background:var(--p1);min-width:0}.sqs .dcard:hover{border-color:var(--l2)}.sqs .dcard .dv{width:96px;height:52px;flex:none;border-radius:8px;overflow:hidden;background:var(--p2)}.sqs .dcard .dt{display:flex;flex-direction:column;min-width:0;flex:1}.sqs .dcard .dt a{display:block;color:var(--ink);font-weight:700;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .dcard .dt .meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .dcard .dt a:hover{color:var(--acci)}.sqs .dcard.new{border-style:dashed;justify-content:center;min-height:74px;background:none}.sqs .dcard.new a{display:inline-flex;align-items:center;gap:8px;font-weight:600;color:var(--ink2);text-decoration:none}.sqs .dcard.new:hover a{color:var(--ink)}.sqs .seg.cats button{flex:none;padding:0 11px}.sqs .seg.cats button span{display:inline-grid;place-items:center;min-width:20px;height:18px;padding:0 5px;border-radius:9px;background:var(--p3);color:var(--ink3);font-size:11px;font-weight:600;margin-left:3px}.sqs .seg.cats button[aria-pressed=true] span{background:var(--accs);color:var(--acci)}.sqs .dempty{display:flex;align-items:center;gap:14px;padding:14px 16px;border:1px solid var(--l1);border-radius:14px;background:var(--p1)}.sqs .dempty .ti{display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--accs);color:var(--acci);flex:none}.sqs .dempty p{flex:1;min-width:0;color:var(--ink2);font-size:13.5px}.sqs .dempty p b{color:var(--ink);font-weight:600}.sqs .srch{display:flex;align-items:center;gap:8px;height:38px;padding:0 12px;border:1px solid var(--l2);border-radius:10px;background:var(--fld);color:var(--ink3);min-width:240px}.sqs .srch:focus-within{border-color:var(--acci)}.sqs .srch input{flex:1;min-width:0;border:0;background:none;outline:none;color:var(--ink)}.sqs .srch input::placeholder{color:var(--ink3)}.sqs .bchips{display:flex;gap:6px;flex-wrap:wrap;margin-top:-4px}.sqs .bchips button{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 11px;border-radius:999px;border:1px solid var(--l1);background:var(--p1);font-size:12.5px;font-weight:600;color:var(--ink2);white-space:nowrap}.sqs .bchips button span{color:var(--ink3);font-weight:500}.sqs .bchips button:hover{border-color:var(--l3);color:var(--ink)}.sqs .bchips button[aria-pressed=true]{border-color:var(--acci);background:var(--accs);color:var(--ink)}.sqs .bchips .bph{border-radius:50%;margin-left:-7px}.sqs .gh3{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);margin-top:6px}.sqs .gh3 span{font-weight:600;letter-spacing:0}.sqs .gh3::after{content:'';flex:1;height:1px;background:var(--l1)}.sqs .cgrid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.sqs .card{position:relative;display:flex;flex-direction:column;border-radius:15px;border:1px solid var(--l1);background:var(--p1);overflow:hidden;cursor:pointer;transition:border-color .15s,transform .15s,box-shadow .15s;min-width:0}.sqs .card:hover{border-color:var(--l3);transform:translateY(-2px);box-shadow:var(--shadow2)}.sqs .card.on{border-color:var(--acci);box-shadow:0 0 0 1px var(--acci),0 10px 30px color-mix(in srgb,var(--acc) 22%,transparent)}.sqs .card .cv{position:relative;height:104px;background:var(--p2);border-bottom:1px solid var(--l1);flex:none}.sqs.night .card .cv{background:linear-gradient(180deg,#16181d,#111216)}.sqs .card .cv svg.mini{position:absolute;left:0;right:0;bottom:0;top:22px;width:100%;height:auto}.sqs .card .cb2{position:absolute;left:8px;top:8px;z-index:1;display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 8px;border-radius:7px;background:color-mix(in srgb,var(--p1) 88%,transparent);border:1px solid var(--l1);font-size:11px;font-weight:700;color:var(--ink2);overflow:hidden}.sqs .card .cb2 .bph{margin-left:-8px;border-radius:6px 0 0 6px}.sqs .card .ct{position:absolute;right:9px;top:10px;font-size:11.5px;font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums}.sqs .card .sweep{position:absolute;top:22px;bottom:0;left:0;width:2px;background:var(--hl);opacity:0;box-shadow:0 0 10px var(--glow);pointer-events:none}.sqs .card:hover .sweep{opacity:.9;animation:sqsweep 3.2s linear infinite}@keyframes sqsweep{from{left:0}to{left:100%}}@media (prefers-reduced-motion:reduce){.sqs .card:hover .sweep{animation:none;opacity:0}.sqs .card:hover{transform:none}}.sqs .cbody{display:flex;flex-direction:column;gap:2px;padding:11px 12px;flex:1;min-width:0}.sqs .cbody .cn{color:var(--ink);font-weight:700;font-size:15px;text-decoration:none;line-height:1.3}.sqs .cbody .cn:hover{color:var(--acci)}.sqs .cbody .cc{font-size:12px;color:var(--ink3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqs .cbody .pm{display:none}.sqs .fig{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;gap:6px;margin:10px 0 8px}.sqs .fig dt{font-size:9.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--ink3)}.sqs .fig dd{margin:0;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.sqs .fig dd small{font-size:10.5px;color:var(--ink3);font-weight:500;margin-left:1px}.sqs .ck{display:flex;align-items:center;gap:4px;margin-top:auto;padding-top:8px;border-top:1px solid var(--l1)}.sqs .kd{display:grid;place-items:center;width:22px;height:22px;border-radius:6px;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c);flex:none}.sqs .kd svg.i{width:13px;height:13px}.sqs .ck .meta{margin-left:3px;font-size:11.5px;white-space:nowrap}.sqs .ck .go{margin-left:auto;display:inline-flex;align-items:center;gap:2px;font-size:11.5px;font-weight:700;color:var(--acci);opacity:0;transition:opacity .15s;white-space:nowrap}.sqs .ck .go svg.i{width:12px;height:12px}.sqs .card:hover .go,.sqs .card.on .go{opacity:1}.sqs .card.tile{cursor:default;padding:16px;gap:8px;background:none;border-style:dashed;justify-content:flex-start}.sqs .card.tile:hover{transform:none;box-shadow:none;border-color:var(--l2)}.sqs .card.tile .ti{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:var(--accs);color:var(--acci)}.sqs .card.tile b{font-size:15px}.sqs .card.tile p{font-size:12.5px;color:var(--ink2);line-height:1.5}.sqs .card.tile a{margin-top:auto;font-size:13px;font-weight:600}.sqs .card.tile a.btn{align-self:flex-start;font-size:12.5px;color:var(--ink)}.sqs .card.tile a.btn svg.i{width:13px;height:13px;color:var(--ink3)}.sqs .credit a{font-weight:600}@container (max-width:1180px){.sqs .cgrid{grid-template-columns:repeat(4,minmax(0,1fr))}.sqs .stage{grid-template-columns:300px minmax(0,1fr)}.sqs .facts{grid-template-columns:repeat(3,minmax(0,1fr))}.sqs .facts div:nth-child(4){border-left:0}.sqs .facts div:nth-child(n+4){border-top:1px solid var(--l1)}}@container (max-width:900px){.sqs .cgrid{grid-template-columns:repeat(3,minmax(0,1fr))}.sqs .stage{grid-template-columns:minmax(0,1fr)}.sqs .stage .sl{border-right:0;border-bottom:1px solid var(--l1)}.sqs .stage .sl .mon .big{font-size:64px}.sqs .hero{flex-direction:column;align-items:flex-start}}@container (max-width:760px){.sqs .lib-page{padding:0 14px;gap:30px}.sqs .hero{padding-top:24px;gap:16px}.sqs .hero .h1{font-size:42px}.sqs .lede{font-size:14.5px;margin-top:8px}.sqs .stage{border-radius:16px;min-height:0;margin-top:0}.sqs .stage .sl .mon{padding:14px 14px 10px}.sqs .stage .sl .mon .cap{display:none}.sqs .stage .srt{padding:12px 12px 0;gap:10px}.sqs .stl{margin:0 -12px}.sqs .sh2{flex-wrap:wrap;gap:10px}.sqs .sh2 .grow{flex:1 0 100%}.sqs .sh2 h2{font-size:24px}.sqs .chipsrow{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:0 12px;-webkit-mask-image:linear-gradient(90deg,#000 82%,transparent);mask-image:linear-gradient(90deg,#000 82%,transparent)}.sqs .pick{flex:none}.sqs .dgrid{display:flex;overflow-x:auto;scrollbar-width:none;margin:0 -14px;padding:0 14px 4px;scroll-snap-type:x mandatory}.sqs .dcard{flex:0 0 82%;scroll-snap-align:start}.sqs .dempty{flex-wrap:wrap;gap:10px 12px}.sqs .dempty p{flex:1 0 calc(100% - 50px)}.sqs .hero .acts{flex-wrap:wrap}.sqs .lh .sp{display:none}.sqs .srch{min-width:0;flex:1 0 100%}.sqs .seg.cats{flex:1 0 100%}.sqs .bchips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:-4px -14px 0;padding:0 14px;-webkit-mask-image:linear-gradient(90deg,#000 82%,transparent);mask-image:linear-gradient(90deg,#000 82%,transparent)}.sqs .bchips button{flex:none}.sqs .cgrid{grid-template-columns:minmax(0,1fr);gap:8px}.sqs .card{flex-direction:row;border-radius:13px}.sqs .card:hover{transform:none}.sqs .card .cv{width:96px;height:auto;min-height:0;border-bottom:0;border-right:1px solid var(--l1)}.sqs .card .cb2{left:7px;top:7px;width:26px;height:26px;padding:0;border-radius:50%;font-size:0;gap:0;justify-content:center}.sqs .card .cb2 .bph{margin:0;border-radius:50%}.sqs .card .ct{display:none}.sqs .card .cv svg.mini{top:40px;bottom:8px;height:calc(100% - 48px)}.sqs .card .ck{padding-top:7px;margin-top:6px}.sqs .card .kd{width:20px;height:20px}.sqs .card .ck .go{display:none}.sqs .cbody{padding:9px 11px 8px}.sqs .cbody .cn{font-size:14px}.sqs .cbody .pm{display:inline}.sqs .fig{margin:5px 0 0;gap:4px}.sqs .fig dt{font-size:8.5px}.sqs .fig dd{font-size:12.5px}.sqs .card.tile{flex-direction:column}}";
const __vectors = {"schema":"sipquel-recipe-about-vectors/1","contract":"docs/web/API_CONTRACT.md section 16 (aboutV1 and its routes)","howToRun":"For each case take the request body (text, or hex when it is not UTF-8), run the about-route check for `kind`, and compare with `expect`: status, reason, and for 400 the rule and field; for 200 the canonical aboutV1 text and aboutRev. A store, built-in, rev, editor or room outcome is never in a vector.","limits":{"bodyMax":1536,"aboutMax":1024,"depthMax":6,"idMax":{"pour":31,"espresso":13}},"glyphs":{"ranges":[[32,63],[65,126],[160,172],[174,382]],"singles":[8211,8217,8220,8221,8230,8250,8594,8722,916],"note":"Code points the panel fonts draw (tools/gen_fonts.py TEXT range), as sipquel_community.cpp glyph(). U+0040 @ is outside the set and has its own rule, at. U+00AD (a soft hyphen, which the fonts draw as a visible hyphen) and U+017F (long s, which the fonts do not have) are outside the set."},"enums":{"if":["sour","bitter","weak","strong","fast","slow","astringent"],"do":["finer","coarser","hotter","cooler","moreDose","lessDose","longerRatio","shorterRatio"],"roast":["light","medium","dark"]},"sentences":{"if":{"sour":"it tastes sour","bitter":"it tastes bitter","weak":"it tastes weak","strong":"it tastes strong","fast":"it runs fast","slow":"it runs slow","astringent":"it tastes dry or astringent"},"do":{"finer":"grind finer","coarser":"grind coarser","hotter":"use hotter water","cooler":"use cooler water","moreDose":"use more coffee","lessDose":"use less coffee","longerRatio":"use a longer ratio","shorterRatio":"use a shorter ratio"},"rule":"If {if}, {do}.","review":"The recipe says: if {if}, {do}.","authorNote":"From the author: {note}","examples":{"sour+finer":"If it tastes sour, grind finer.","fast+finer review":"The recipe says: if it runs fast, grind finer."}},"schemaTable":[{"key":"notes","type":"text","max":200},{"key":"flavour","type":"list","max":6,"item":{"type":"text","max":23},"unique":"value"},{"key":"coffee","type":"object","fields":[{"key":"name","type":"text","max":39},{"key":"roaster","type":"text","max":27},{"key":"origin","type":"text","max":27},{"key":"process","type":"text","max":63},{"key":"variety","type":"text","max":63},{"key":"roast","type":"enum","values":["light","medium","dark"]}]},{"key":"water","type":"object","fields":[{"key":"name","type":"text","max":23},{"key":"tds","type":"int","min":0,"max":1000},{"key":"gh","type":"int","min":0,"max":500},{"key":"kh","type":"int","min":0,"max":500}]},{"key":"filter","type":"text","max":23,"kinds":["pour"]},{"key":"brewer","type":"text","max":23,"kinds":["pour"]},{"key":"targetTds","type":"pair","min":1,"max":2500},{"key":"targetEy","type":"pair","min":1,"max":300},{"key":"restDays","type":"pair","min":0,"max":120},{"key":"grinders","type":"list","max":3,"unique":"name","item":{"type":"object","fields":[{"key":"name","type":"text","max":23,"required":true},{"key":"setting","type":"text","max":15,"required":true}]}},{"key":"adjust","type":"list","max":6,"unique":"if+do","item":{"type":"object","fields":[{"key":"if","type":"enum","values":["sour","bitter","weak","strong","fast","slow","astringent"],"required":true},{"key":"do","type":"enum","values":["finer","coarser","hotter","cooler","moreDose","lessDose","longerRatio","shorterRatio"],"required":true},{"key":"note","type":"text","max":63}]}},{"key":"difficulty","type":"int","min":1,"max":3}],"rules":["utf8","json","depth","key_escape","duplicate_key","type","required","unknown_key","empty","too_long","padding","at","glyph","link","range","whole","order","count","enum","duplicate","not_for_kind","format"],"aboutRevOfNull":"77074ba4"};
// ---- about.js
const __about = (() => {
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
function bypassOf(steps) {
let prev = 0, added = 0;
for (const s of steps) if (isWater(s.kind)) { if (s.kind === DILUTE) added += s.to - prev; prev = s.to }
return r1(added);
}
function cumulative(steps) {
let prev = 0;
return steps.map(s => (isWater(s.kind) ? prev = s.to : prev));
}
const endOf = s => (s.at || 0) + (s.duration || 0);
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
const clampN = (x, a, b) => Math.min(b, Math.max(a, x));
function rescale(r, from, to) {
const [w0, b0] = from, [w, bp] = to, c0 = w0 - b0;
if (!(c0 > 0 && w > bp && bp >= 0)) return false;
let last = -1;
r.steps.forEach((s, i) => { if (isWater(s.kind)) { if (s.kind === DILUTE) s.to = w; else { s.to = r1(s.to * (w - bp) / c0); last = i } } });
if (last >= 0) r.steps[last].to = w - bp;
r.water = w;
return true;
}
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
function scaleAll(r, f) {
r.dose = r1(r.dose * f); r.water = Math.round(r.water * f);
const last = r.steps.length - 1;
r.steps.forEach(s => { if (isWater(s.kind)) s.to = r1(s.to * f) });
const lw = [...r.steps].reverse().find(s => isWater(s.kind));
if (lw) lw.to = r.water;
return last;
}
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
function incs(st) { let p = 0; return st.map(s => { if (!isWater(s.kind)) return 0; const d = s.to - p; p = s.to; return d }) }
function fromIncs(st, d) { let p = 0; st.forEach((s, i) => { if (isWater(s.kind)) { p = r1(p + d[i]); s.to = p } }) }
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
function setStart(r, i, at) {
const st = r.steps, s = st[i], prev = st[i - 1], end = endOf(s);
const lo = prev ? Math.min(endOf(prev), s.at) : 0;
at = clampN(Math.round(at), lo, end);
s.duration = end - at; s.at = at;
return at;
}
function shift(r, i, d, ripple) {
const st = r.steps, s = st[i], prev = st[i - 1], next = st[i + 1];
let at = s.at + d;
at = Math.max(at, prev ? Math.min(endOf(prev), s.at) : 0);
if (!ripple && next) at = Math.min(at, Math.max(s.at, next.at - s.duration));
const dd = at - s.at;
s.at = at;
if (ripple && dd) for (let j = i + 1; j < st.length; j++) st[j].at = clampN(st[j].at + dd, 0, 65535);
}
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
const overlaps = st => st.map((s, i) => i < st.length - 1 && endOf(s) > st[i + 1].at ? i : -1).filter(i => i >= 0);
const aim = (st, i) => { const c = cumulative(st), d = st[i].duration; return isWater(st[i].kind) && d > 0 ? (st[i].to - (i ? c[i - 1] : 0)) / d : null };
const finishTime = r => r.end.target || (r.end.max ? Math.round((r.end.min + r.end.max) / 2) : endOf(r.steps[r.steps.length - 1] || {at: 0, duration: 0}));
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
function pourShape(r) {
for (const k of ['name', 'author', 'method', 'dose', 'water', 'temperature', 'grind', 'end', 'grinder', 'steps']) if (!(k in r)) return `${k} is missing`;
if (!isObj(r.end) || !isObj(r.grinder) || !Array.isArray(r.steps)) return 'Enter a complete number';
for (const s of r.steps) {
if (!isObj(s)) return 'Each step must be an object';
for (const k of Object.keys(s)) if (!['kind', 'at', 'duration', 'to', 'instruction', 'advance'].includes(k)) return `${k} is not a recipe field`;
}
return null;
}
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
const {h, s} = __dom;
const {KINDS, ADVANCE, isWater, cumulative, endOf, bypassOf, setEnd, setStart, setTo, shift, move, aim, overlaps, DILUTE} = __recipe;
const mmss = t => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') };
const g1 = x => (Math.round(x * 10) / 10).toLocaleString('en', {maximumFractionDigits: 1});
const tLabel = mmss;
const gapS = g => g < 100 ? `${g} s` : `${Math.floor(g / 60)} min${g % 60 ? ` ${g % 60} s` : ''}`;
const fam = k => k === 1 ? 'bloom' : k === DILUTE ? 'dilute' : k === 0 ? 'water' : [3, 4, 11, 13].includes(k) ? 'move' : [2, 5, 12, 14].includes(k) ? 'wait' : 'event';
const ICON = {
0: 'M12 3.5c3 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.5-6 5.5-10z',
1: 'M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6zM12 3.5v2.8M12 17.7v2.8M3.5 12h2.8M17.7 12h2.8M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2',
2: 'M7 3.5h10M7 20.5h10M8 3.5v2.5l4 6-4 6v2.5M16 3.5v2.5l-4 6 4 6v2.5',
3: 'M12 12a1.6 1.6 0 1 1 1.6 1.6A3.8 3.8 0 1 1 9.8 9.8 6 6 0 1 1 6 16',
4: 'M5 19.5l8.5-8.5M13.2 5.6c1.8-1.8 4.4-1.6 5.6-.4s1.4 3.8-.4 5.6-4 1.6-5 .6-2-4-.2-5.8z',
5: 'M12 7.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM12 11v3.2l2.2 1.6M10 3.5h4',
6: 'M5 4h14M12 4v11M8 11l4 4 4-4M5 20h14',
7: 'M12 19V6M7.5 10.5L12 6l4.5 4.5M5 20.5h14',
8: 'M10 4c2.6 3.6 4.6 6 4.6 8.6a4.6 4.6 0 0 1-9.2 0C5.4 10 7.4 7.6 10 4zM18.5 13.5v6M15.5 16.5h6',
9: 'M6 4h12M12 4v8.5M7 12.5h10M7.5 16h9M8.5 19.5h7',
10: 'M5 9.5h14M7 9.5v3.5a5 5 0 0 0 10 0V9.5M10 5.5h4',
11: 'M4 8.5c2-2 4 2 6 0s4 2 6 0 2.6-1 4 0M6 13.5h12l-2 5.5H8z',
12: 'M5 7.5h14M7 11.5h10M9 15.5h6M11 19.5h2',
13: 'M7 7.5h10l-3-3M17 16.5H7l3 3M17 7.5V11M7 16.5V13',
14: 'M12 3.5v17M4.6 7.8l14.8 8.4M4.6 16.2l14.8-8.4M9.5 4.5L12 6.5l2.5-2M9.5 19.5l2.5-2 2.5 2',
play: 'M7 4.8v14.4L19 12z', pause: 'M7.5 5v14M16.5 5v14', back: 'M6 5v14M19 5L9 12l10 7z', fwd: 'M18 5v14M5 5l10 7-10 7z',
undo: 'M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11', redo: 'M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13',
panel: 'M3.5 5.5h17v11h-17zM9 20h6M12 16.5V20', copy: 'M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4',
up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', plus: 'M12 5v14M5 12h14', dup: 'M8 8h12v12H8zM4 16V4h12', trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
chev: 'M9 6l6 6-6 6', chevl: 'M15 6l-6 6 6 6', table: 'M4 5h16v14H4zM4 10h16M4 15h16M10 5v14', wave: 'M3 17c3 0 4-10 7-10s4 7 6 7 3-3 5-3',
search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', therm: 'M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 10v6',
grind: 'M12 3l7 4v10l-7 4-7-4V7zM12 8v8M8.5 10l7 4M15.5 10l-7 4', check: 'M5 12.5l4.5 4.5L19 7', x: 'M6 6l12 12M18 6L6 18', info: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 11v5M12 8h.01',
list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
zoom: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M8 11h6M11 8v6', fit: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
};
const icon = (k, cls) => s('svg', {class: ['i', cls], viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false'}, s('path', {d: ICON[k]}));
const lastEnd = r => Math.max(0, ...r.steps.map(endOf));
const finishAt = r => r.end.target || r.end.max || lastEnd(r);
function span(r) {
const e = Math.max(lastEnd(r), r.end.max || 0, r.end.target || 0, 30), v = e * 1.03 + 6;
return v <= 600 ? Math.ceil(v / 15) * 15 : Math.ceil(v / 30) * 30;
}
function waterAt(r, t) {
let prev = 0;
for (const s0 of r.steps) {
if (!isWater(s0.kind)) continue;
if (t < s0.at) return prev;
if (t < endOf(s0) && s0.duration > 0) return prev + (s0.to - prev) * (t - s0.at) / s0.duration;
prev = s0.to;
}
return prev;
}
const niceMax = v => { const st = v <= 150 ? 25 : v <= 320 ? 50 : 100; return Math.max(st, Math.ceil(v / st) * st) };
const stepTitle = s0 => isWater(s0.kind) ? `${KINDS[s0.kind]} to ${g1(s0.to)} g` : KINDS[s0.kind];
const sideName = s0 => isWater(s0.kind) ? `${KINDS[s0.kind]} ${g1(s0.to)} g` : KINDS[s0.kind];
const stepName = (st, i) => `Step ${i + 1} ${KINDS[st[i].kind]}`;
function readoutFor(r, i) {
const st = r.steps, s0 = st[i];
if (!s0) return '';
const c = cumulative(st)[i], a = aim(st, i);
return `${mmss(s0.at)}–${mmss(endOf(s0))} · ${stepName(st, i)} · ${g1(c)} g${a != null ? ` · aim ${g1(a)} g/s` : ''}${s0.kind === DILUTE ? ' · bypass, into the server' : ''}`;
}
function readoutAt(r, t) {
const st = r.steps, cum = cumulative(st);
let cur = 0;
for (let i = 0; i < st.length; i++) if (st[i].at <= t) cur = i;
const s0 = st[cur] || {kind: 0, at: 0, duration: 0, to: 0}, g = waterAt(r, t);
const active = t < endOf(s0) || (s0.duration === 0 && t - s0.at < 3);
const nextW = st.findIndex(x => isWater(x.kind) && endOf(x) > t), tgt = nextW >= 0 ? st[nextW].to : r.water;
const next = !active && st[cur + 1] && st[cur + 1].at > t ? cur + 1 : -1, c = next >= 0 ? next : cur, sc = st[c] || s0;
return {i: cur, s: s0, active, next, c, sc, g, tgt, togo: Math.max(0, tgt - g), left: Math.max(0, endOf(s0) - t), pours: isWater(sc.kind) ? sc.to - (c ? cum[c - 1] : 0) : 0,
finish: finishAt(r), total: Math.max(finishAt(r), lastEnd(r))};
}
const ADV_HINT = ['Moves on by itself when the step is done.', 'Moves on when its time is up.', 'Moves on when the panel sees the event (a lift, a press).', 'Waits for a tap on the panel.'];
const advHint = i => ADV_HINT[i || 0];
function monitor(r, t, {more = 2, cap = true, compact = false, moreLine = true, fin = false} = {}) {
const o = readoutAt(r, t), s0 = o.sc, c = o.c, f = fam(s0.kind), st = r.steps, total = r.water || 1, n = st[c + 1], waiting = o.next >= 0;
const sub = s0.instruction || (isWater(s0.kind) && s0.duration ? `Aim ${g1(o.pours / s0.duration)} g/s` : advHint(s0.advance));
const rt = waiting ? `in ${mmss(s0.at - t)}` : !o.active ? 'done' : isWater(s0.kind) ? `+${g1(o.pours)} g · ${mmss(o.left)} left` : s0.duration ? `${mmss(o.left)} left` : 'now';
const head = h('div', {class: 'mh'}, h('span', {class: ['dot', 'f-' + f, !o.active && 'idle']}), o.active ? KINDS[o.s.kind] : waiting ? 'Waiting' : 'Draining',
h('span', {class: 'clock'}, mmss(t), h('small', null, 'of ', mmss(o.total))));
const forOther = o.togo > 0.5 && !(isWater(s0.kind) && Math.abs(s0.to - o.tgt) < 0.01);
const big = h('div', {class: 'big'}, String(Math.round(o.g)), h('small', null, 'g')), togo = h('div', {class: 'togo'}, waiting && total - o.g > 0.5 ? `${Math.round(total - o.g)} g left of ${g1(total)} g` : o.togo > 0.5 ? `${Math.round(o.togo)} g to go${forOther ? `, to ${g1(o.tgt)} g` : ''}` : `${g1(total)} g poured`);
const bar = h('div', {class: 'pbar'}, h('i', {style: `width:${Math.min(100, o.g / total * 100).toFixed(2)}%`}),
st.filter(x => isWater(x.kind)).map(x => h('b', {style: `left:${Math.min(100, x.to / total * 100).toFixed(2)}%`})));
if (compact) return h('div', {class: 'mon compact'}, head, h('div', {class: 'crow'}, big, h('div', {class: 'cst'}, h('div', {class: 'tt'}, `${waiting ? 'Next: ' : ''}${c + 1} · ${stepTitle(s0)}`), togo)), bar);
const endRow = () => h('div', {class: 'next fin'}, h('span', {class: 'n'}, '✓'), h('span', {class: 'nt'}, r.end.mode ? 'Ends after the last step' : 'Ends on lift or removal'), h('span', {class: 'rt'}, 'aim ' + mmss(o.finish)));
return h('div', {class: 'mon'}, head, big, togo, bar,
h('div', {class: ['mcard', waiting && 'mcn']}, h('span', {class: 'n'}, String(c + 1)), h('div', {class: 'mt'}, h('div', {class: 'tt'}, (waiting ? 'Next: ' : '') + stepTitle(s0)), h('div', {class: 'ss'}, sub)), h('span', {class: 'rt'}, rt)),
n ? [st.slice(c + 1, c + 1 + more).map((x, k) => h('div', {class: 'next'}, h('span', {class: 'n'}, String(c + 2 + k)), h('span', {class: 'nt'}, stepTitle(x)), h('span', {class: 'rt'}, 'in ' + mmss(Math.max(0, x.at - t))))),
st.length > c + 1 + more ? (moreLine ? h('div', {class: 'next more'}, `+${st.length - c - 1 - more} more`) : null) : fin ? endRow() : null]
: endRow(),
cap ? h('div', {class: 'cap'}, icon('panel'), `The panel’s pour screen at ${mmss(t)}`) : null);
}
let uid = 0;
function mini(r, w = 240, ht = 90) {
const sp = span(r), x = t => +(t / sp * w).toFixed(1), top = 8, ch = ht - 30, y = g => +(top + ch - g / ((r.water || 1) * 1.05) * ch).toFixed(1);
let d = `M0 ${y(0)}`, prev = 0;
for (const s0 of r.steps) if (isWater(s0.kind)) { d += `L${x(s0.at)} ${y(prev)}L${x(endOf(s0))} ${y(s0.to)}`; prev = s0.to }
d += `L${w} ${y(prev)}`;
const id = 'sqm' + (++uid), e = r.end;
return s('svg', {class: 'mini', viewBox: `0 0 ${w} ${ht}`, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false'},
s('defs', null, s('linearGradient', {id, x1: 0, y1: 0, x2: 0, y2: 1}, s('stop', {offset: 0, class: 'gs0'}), s('stop', {offset: 1, class: 'gs1'}))),
[1, 2, 3, 4, 5, 6, 7, 8, 9].filter(m => m * 60 < sp).map(m => s('line', {class: 'mg', x1: x(m * 60), x2: x(m * 60), y1: top, y2: ht - 2})),
e.max > e.min ? s('rect', {class: 'mw', x: x(e.min), y: top, width: Math.max(1, x(e.max) - x(e.min)), height: ch}) : null,
e.target ? s('line', {class: 'mt', x1: x(e.target), x2: x(e.target), y1: top, y2: top + ch}) : null,
s('path', {class: 'ma', d: `${d}L${w} ${top + ch}L0 ${top + ch}Z`, fill: `url(#${id})`}), s('path', {class: 'ml', d}),
r.steps.map(s0 => s('rect', {class: 'mb f-' + fam(s0.kind), x: x(s0.at), y: isWater(s0.kind) ? ht - 19 : ht - 10, width: Math.max(3, +(s0.duration / sp * w).toFixed(1)), height: 6, rx: 2})));
}
const LANE = {H: 62, ROW: 52, CH: 7.4, ACH: 6.4, GAP: 3};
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
function spread(xs, gap, lo, hi) {
const o = xs.slice();
for (let i = 0; i < o.length; i++) o[i] = Math.max(o[i], lo, i ? o[i - 1] + gap : -Infinity);
for (let i = o.length - 1; i >= 0; i--) o[i] = Math.min(o[i], hi, i < o.length - 1 ? o[i + 1] - gap : Infinity);
return o;
}
function spreadW(xs, ws, gap, lo, hi) {
const o = xs.slice();
for (let i = 0; i < o.length; i++) o[i] = Math.max(o[i], lo + ws[i] / 2, i ? o[i - 1] + (ws[i - 1] + ws[i]) / 2 + gap : -Infinity);
for (let i = o.length - 1; i >= 0; i--) o[i] = Math.min(o[i], hi - ws[i] / 2, i < o.length - 1 ? o[i + 1] - (ws[i + 1] + ws[i]) / 2 - gap : Infinity);
return o;
}
let G = null; // geometry of the editor's timeline as last painted, for the pointer maths
const ROWS = {ruler: 28, rate: 40, trk: 54, fin: 44};
const fixedRows = rate => ROWS.ruler + (rate ? ROWS.rate : 0) + ROWS.trk * 2 + ROWS.fin;
function geometry(r, W, H, o) {
const sp = span(r) + (o.extra || 0), L = o.gut + o.pad, pps = o.pps || (W - o.pad - L) / sp;
const CH = Math.max(o.phone ? 110 : o.fill ? 120 : 170, H - fixedRows(o.rate)), maxG = niceMax((r.water || 100) * 1.12);
const cTop = ROWS.ruler, cBot = cTop + CH, yv = g => cBot - 12 - g / maxG * (CH - 42);
const rateTop = cBot, pTop = rateTop + (o.rate ? ROWS.rate : 0), mTop = pTop + ROWS.trk, fTop = mTop + ROWS.trk;
return {W: o.pps ? Math.ceil(L + sp * pps + o.pad) : W, H: fTop + ROWS.fin, sp, gut: o.gut, pad: o.pad, L, pps, CH, maxG, cTop, cBot, yv, rateTop, pTop, mTop, fTop,
x: t => L + t * pps, t: px => (px - L) / pps, g: py => (cBot - 12 - py) / (CH - 42) * maxG, tMax: sp};
}
const snapT = (v, on, sh) => { const q = sh || on ? 5 : 1; return Math.round(v / q) * q };
function drag(E, e, key, onMove, onClick) {
if (e.button > 0) return;
e.preventDefault();
e.stopPropagation();
const pre = E.snapshot();
let started = false;
const svg = e.currentTarget.ownerSVGElement || e.currentTarget;
const box = () => (E.el.querySelector('svg[data-plan]') || svg).getBoundingClientRect();
const x0 = e.clientX, y0 = e.clientY;
const mv = ev => {
if (!started && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 3) return;
if (!started) { started = true; E.gesture(key, pre) }
const b = box(), sx = (ev.clientX - b.left) * (G.W / b.width), sy = (ev.clientY - b.top) * (G.H / b.height);
onMove(G.t(sx), G.g(sy), ev.shiftKey, ev.clientX - x0, ev.clientY - y0);
E.paintPlan();
};
const up = () => {
removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); E.dragging = false;
if (started) E.settle(pre); else if (onClick) onClick();
E.render();
};
E.dragging = true;
addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function keys(E, e, key, {dt, dg, enter, del}) {
const k = e.key, big = e.shiftKey;
const t = {ArrowLeft: -1, ArrowRight: 1}[k], g = {ArrowDown: -1, ArrowUp: 1, PageDown: -10, PageUp: 10}[k];
if (k === 'Enter' && enter) { e.preventDefault(); enter(); return }
if (k === 'Delete' && del) { e.preventDefault(); del(); return }
if (t && dt) { e.preventDefault(); E.gesture(key); dt(t * (big ? 5 : 1)); E.render() }
else if (g && dg) { e.preventDefault(); E.gesture(key); dg(g * (big && Math.abs(g) === 1 ? 10 : 1)); E.render() }
}
function winSet(r, which, t) {
const e = r.end;
t = Math.max(0, Math.min(65535, Math.round(t)));
if (which === 'min') e.min = Math.min(t, e.max);
if (which === 'max') e.max = Math.max(t, e.min);
if (which === 'target') e.target = e.max ? Math.min(e.max, Math.max(e.min, t)) : t;
if (e.target && e.max && (e.target < e.min || e.target > e.max)) e.target = Math.min(e.max, Math.max(e.min, e.target));
}
function timeline(r, o) {
const E = o.edit, st = r.steps, sel = E ? Math.min(E.sel, st.length - 1) : o.sel ?? -1, phone = !!o.phone, rate = o.rate !== false;
const go = {gut: o.zoom ? 0 : phone ? 44 : 56, pad: o.zoom ? 46 : phone ? 12 : 16, rate, phone, fill: o.fill, pps: o.zoom || 0};
let geo = geometry(r, Math.max(280, o.width), o.height || 0, go);
let tail = 0;
for (const wat of [true, false]) {
const idx = st.map((_, i) => i).filter(i => isWater(st[i].kind) === wat);
if (!idx.length) continue;
const i = idx.reduce((a0, b0) => endOf(st[b0]) >= endOf(st[a0]) ? b0 : a0), w = Math.max(26, st[i].duration * geo.pps);
if (w < 74) tail = Math.max(tail, geo.x(st[i].at) + w + 18 + sideName(st[i]).length * 6.2 - (geo.W - geo.pad));
}
if (tail > 0) geo = geometry(r, Math.max(280, o.width), o.height || 0, {...go, extra: tail / geo.pps * 1.1});
if (E) G = geo;
const {x, yv, sp, W, H, L, cTop, cBot, pTop, mTop, fTop, rateTop, maxG} = geo, id = 'sqt' + (++uid), kids = [], lbl = [], cum = cumulative(st), bp = bypassOf(st), lap = overlaps(st);
kids.push(s('defs', null,
s('linearGradient', {id: id + 'a', x1: 0, y1: 0, x2: 0, y2: 1}, s('stop', {offset: 0, class: 'ga0'}), s('stop', {offset: 1, class: 'ga1'})),
s('linearGradient', {id: id + 'b', x1: 0, y1: 0, x2: 0, y2: 1}, s('stop', {offset: 0, class: 'gb0'}), s('stop', {offset: 1, class: 'gb1'})),
s('filter', {id: id + 'g', x: '-5%', y: '-20%', width: '110%', height: '140%'}, s('feGaussianBlur', {stdDeviation: 3.2, result: 'b'}), s('feMerge', null, s('feMergeNode', {in: 'b'}), s('feMergeNode', {in: 'SourceGraphic'}))),
s('clipPath', {id: id + 'k'}, s('rect', {class: 'played', x: 0, y: 0, width: Math.max(0, x(o.t || 0)), height: H})),
s('pattern', {id: id + 'h', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)'}, s('rect', {class: 'hatch', width: 2.2, height: 6}))));
for (const [y0, y1, name] of [[cTop, cBot, 'Water'], rate ? [rateTop, pTop, 'Rate'] : null, [pTop, mTop, 'Pours'], [mTop, fTop, 'Moves'], [fTop, H, 'Finish']].filter(Boolean))
kids.push(s('line', {class: 'sep', x1: 0, x2: W, y1: y1 - 0.5, y2: y1 - 0.5}), geo.gut ? s('text', {class: 'lab', x: phone ? 6 : 12, y: y0 + 17}, name.toUpperCase()) : null);
if (geo.gut) kids.push(s('line', {class: 'sep', x1: geo.gut - 0.5, x2: geo.gut - 0.5, y1: cTop, y2: H}));
st.forEach((s0, i) => { if (i !== sel && s0.duration) kids.push(s('rect', {class: 'col', x: x(s0.at), y: cTop, width: Math.max(1, s0.duration * geo.pps), height: H - cTop})) });
if (sel >= 0 && st[sel]) {
const s0 = st[sel], w = Math.max(2, s0.duration * geo.pps);
kids.push(s('rect', {class: 'col on', x: x(s0.at), y: cTop, width: w, height: H - cTop}), s('line', {class: 'cole', x1: x(s0.at), x2: x(s0.at), y1: cTop, y2: H}), s('line', {class: 'cole', x1: x(s0.at) + w, x2: x(s0.at) + w, y1: cTop, y2: H}));
}
const major = sp > 400 ? 60 : 30, minor = sp > 400 ? 15 : 5, lblEvery = [major, 60, 120, 300, 600].find(v => v >= major && v * geo.pps >= (phone ? 48 : 54)) || 600;
for (let t = 0; t <= sp + 0.01; t += minor) {
const mj = t % major === 0;
kids.push(s('line', {class: mj ? 'tk mj' : 'tk', x1: x(t), x2: x(t), y1: ROWS.ruler - (mj ? 9 : 5), y2: ROWS.ruler}));
if (mj) kids.push(s('line', {class: t % 60 ? 'g' : 'g mj', x1: x(t), x2: x(t), y1: cTop, y2: H}));
if (t % lblEvery === 0) kids.push(s('text', {class: t % 60 ? 'rl' : 'rl mn', x: x(t), y: 15, 'data-x': x(t), 'text-anchor': t === 0 && geo.pad < 20 ? 'start' : x(t) > W - 18 ? 'end' : 'middle'}, mmss(t)));
}
kids.push(s('line', {class: 'sep', x1: 0, x2: W, y1: ROWS.ruler - 0.5, y2: ROWS.ruler - 0.5}));
const gstep = maxG <= 150 ? 25 : maxG <= 320 ? 50 : maxG <= 700 ? 100 : 200;
for (let g = 0; g <= maxG; g += gstep) if (yv(g) > cTop + 30) kids.push(s('line', {class: g ? 'gh' : 'gh z', x1: L - 4, x2: W, y1: yv(g), y2: yv(g)}), geo.gut ? s('text', {class: 'yax', x: L - 10, y: yv(g) + 3.5, 'text-anchor': 'end'}, String(g)) : null);
const e = r.end;
if (e.target) kids.push(s('line', {class: 'tgt', x1: x(e.target), x2: x(e.target), y1: cTop + 28, y2: cBot}));
if (bp > 0) { kids.push(s('line', {class: 'gdl', x1: L, x2: W - geo.pad, y1: yv(r.water - bp), y2: yv(r.water - bp)})); lbl.push(s('text', {class: 'gdt bk', x: W - geo.pad - 2, y: yv(r.water - bp) + 14, 'text-anchor': 'end'}, `brewer ${g1(r.water - bp)} g`)) }
const tot = `total ${g1(r.water)} g${bp > 0 ? `, ${g1(bp)} g bypass` : ''}`;
const [tx, ta] = totalLabelAt(tot, L, W - geo.pad - 2, yv(r.water) - 6, st.filter(s0 => isWater(s0.kind)).map(s0 => [x(endOf(s0)), yv(s0.to)]));
kids.push(s('line', {class: 'gdl tl', x1: L, x2: W - geo.pad, y1: yv(r.water), y2: yv(r.water)}));
lbl.push(s('text', {class: 'gdt bk', x: tx, y: yv(r.water) - 6, 'text-anchor': ta}, tot));
let d = `M${x(0)},${yv(0)}`, db = '', prev = 0;
st.forEach(s0 => {
if (!isWater(s0.kind)) return;
if (s0.kind === DILUTE) { db += `M${x(s0.at)},${yv(prev)}L${x(endOf(s0))},${yv(s0.to)}`; d += `L${x(s0.at)},${yv(prev)}M${x(endOf(s0))},${yv(s0.to)}` } else d += `L${x(s0.at)},${yv(prev)}L${x(endOf(s0))},${yv(s0.to)}`;
prev = s0.to;
});
d += `L${x(sp)},${yv(prev)}`;
const area = d.split('M').slice(0, 2).join('M') + `V${yv(0)}H${x(0)}Z`;
kids.push(s('path', {class: 'area', d: area, fill: `url(#${id}b)`}), s('path', {class: 'area', d: area, fill: `url(#${id}a)`, 'clip-path': `url(#${id}k)`}),
s('path', {class: 'plan dim', d}), s('path', {class: 'plan', d, filter: `url(#${id}g)`, 'clip-path': `url(#${id}k)`}));
if (db) kids.push(s('path', {class: 'bypass', d: db}));
const groups = [];
st.forEach((s0, i) => { const g0 = groups[groups.length - 1]; if (g0 && x(s0.at) - x(st[g0[g0.length - 1]].at) < 22 && g0.length < 3) g0.push(i); else groups.push([i]) });
const gw = groups.map(g0 => g0.length === 1 ? 19 : 8 + g0.map(i => String(i + 1).length * 6.6).reduce((a, b) => a + b, 0) + (g0.length - 1) * 7);
const gx = spreadW(groups.map(g0 => x(st[g0[0]].at) + (x(st[g0[g0.length - 1]].at) - x(st[g0[0]].at)) / 2), gw, 4, L + 2, W - geo.pad - 2);
groups.forEach((g0, k) => {
const my = cTop + 15, w = gw[k], on = g0.includes(sel), l0 = gx[k] - w / 2;
lbl.push(s('g', {class: ['mk', on && 'on'], 'aria-hidden': 'true'},
g0.map(i => { const real = x(st[i].at); return Math.abs(gx[k] - real) > 1 ? s('path', {class: 'mkl', d: `M${Math.min(l0 + w - 4, Math.max(l0 + 4, real))},${my + 9}L${real},${my + 19}L${real},${cBot}`}) : s('line', {class: 'mkl', x1: real, x2: real, y1: my + 9, y2: cBot}) }),
s('rect', {x: l0, y: my - 9.5, width: w, height: 19, rx: 9.5}),
g0.length === 1 ? s('text', {x: gx[k], y: my + 3.8, 'text-anchor': 'middle'}, String(g0[0] + 1))
: s('text', {x: gx[k], y: my + 3.8, 'text-anchor': 'middle'}, g0.map((i, j) => s('tspan', {class: i === sel ? 'on' : null, dx: j ? 7 : null}, String(i + 1))))));
});
st.forEach((s0, i) => {
if (!isWater(s0.kind)) return;
const cx = x(endOf(s0)), cy = yv(s0.to), on = i === sel;
if (!E) { kids.push(s('circle', {class: ['hdv', on && 'on'], cx, cy, r: 4.5})); return }
const k = `h${i}`;
kids.push(s('g', {class: ['hd', on && 'on', s0.kind === DILUTE && 'bp'], tabindex: 0, role: 'slider', 'data-k': k,
'aria-label': `${stepName(st, i)}: end time and water`, 'aria-valuemin': 0, 'aria-valuemax': 3000, 'aria-valuenow': Math.round(s0.to),
'aria-valuetext': `ends ${mmss(endOf(s0))}, water to ${g1(s0.to)} g`,
on: {
pointerdown: ev => { E.select(i, true); drag(E, ev, k, (t, g, sh) => { setEnd(r, i, snapT(t, E.snap, sh), E.ripple); setTo(r, i, sh ? Math.round(g / 10) * 10 : Math.round(g)); E.say(readoutFor(r, i)) }, () => E.seek(i)) },
keydown: ev => keys(E, ev, k, {dt: dd => setEnd(r, i, endOf(s0) + dd, E.ripple), dg: dg => setTo(r, i, s0.to + dg), enter: () => E.openStep(i)}),
focus: () => { E.say(readoutFor(r, i)) },
}},
s('circle', {class: 'hit', cx, cy, r: 16}), s('circle', {class: 'dot', cx, cy, r: on ? 7.5 : 6})));
});
if (E && sel >= 0 && st[sel] && isWater(st[sel].kind) && (!phone || o.zoom)) {
const s0 = st[sel], add = s0.to - (sel ? cum[sel - 1] : 0), cx = x(endOf(s0)), cy = yv(s0.to), low = s0.to / maxG < 0.45;
const t1 = `+${g1(add)} g`, t2 = s0.duration ? `${g1(add / s0.duration)} g/s · ${s0.duration} s` : 'at once', w = Math.max(t1.length * 7.8, t2.length * 6.3) + 18;
const bx = Math.max(L + 2, Math.min(W - geo.pad - w, cx + 16 + w > W - geo.pad ? cx - 16 - w : cx + 16)), by = Math.max(cTop + 26, Math.min(cBot - 46, low ? cy - 54 : cy + 12));
lbl.push(s('g', {class: ['call', o.t >= geo.t(bx - 3) && o.t <= geo.t(bx + w + 3) && 'thru'], 'data-x0': bx, 'data-x1': bx + w, 'aria-hidden': 'true'}, s('rect', {x: bx, y: by, width: w, height: 40, rx: 8}),
s('text', {class: 'c1', x: bx + 9, y: by + 17}, t1), s('text', {class: 'c2', x: bx + 9, y: by + 32}, t2)));
}
if (rate) {
const aims = st.map((_, i) => aim(st, i)), top = Math.max(1, ...aims.filter(a => a != null));
st.forEach((s0, i) => {
const a = aims[i];
if (a == null) return;
const w = Math.max(3, s0.duration * geo.pps), hh = Math.max(4, a / top * (ROWS.rate - 16));
kids.push(s('rect', {class: ['rate', 'f-' + fam(s0.kind), i === sel && 'on'], x: x(s0.at), y: pTop - 4 - hh, width: w, height: hh, rx: 2}));
const nx = st.slice(i + 1).find((x0, j) => aims[i + 1 + j] != null), room = (nx ? x(nx.at) : W - geo.pad) - (x(s0.at) + w + 4), txt = room > 44 ? `${g1(a)} g/s` : g1(a);
if (room > txt.length * 5.6) lbl.push(s('text', {class: 'rtl bk', x: x(s0.at) + w + 4, y: pTop - 6}, txt));
});
}
const track = i => isWater(st[i].kind) ? pTop : mTop, lay = [];
for (const top of [pTop, mTop]) {
const idx = st.map((_, i) => i).filter(i => track(i) === top);
const l2 = laneLayout(idx.map(i => { const x0 = x(st[i].at), w = st[i].duration * geo.pps; return {x0: w < 26 && !st[i].duration ? x0 - 12 : x0, x1: (w < 26 && !st[i].duration ? x0 - 12 : x0) + Math.max(26, w), num: String(i + 1), lap: lap.includes(i)} }), L - 12, W - 2);
idx.forEach((i, k) => { lay[i] = l2[k] });
}
const sides = [];
for (const top of [pTop, mTop]) {
const idx = st.map((_, i) => i).filter(i => track(i) === top);
let run = [];
const flush = nextX => {
if (!run.length) return;
const a = Math.max(...run.map(i => lay[i].bx1)) + 9, room = nextX - a - 6;
const vs = [run.map(i => sideName(st[i])), run.map(i => KINDS[st[i].kind])].filter((v, j, all) => !j || v.join() !== all[0].join()).filter(v => v.join(' · ').length * 5.3 <= room);
if (vs.length) sides.push({top, x: a, x1: a + Math.min(room, vs[0].join(' · ').length * 6.4), run: run.slice(), vs, room});
run = [];
};
idx.forEach(i => {
if (lay[i].bx1 - lay[i].bx0 >= 74) { flush(lay[i].bx0); return }
if (run.length && lay[i].bx0 - lay[run[run.length - 1]].bx1 > 12) flush(lay[i].bx0);
run.push(i);
});
flush(W - 4);
}
const wi = st.map((_, i) => i).filter(i => isWater(st[i].kind));
for (let k = 1; k < wi.length; k++) {
const b = lay[wi[k]].bx0, gap = st[wi[k]].at - endOf(st[wi[k - 1]]);
const a = Math.max(lay[wi[k - 1]].bx1, ...sides.filter(o => o.top === pTop && o.x < b && o.x1 > lay[wi[k - 1]].bx1).map(o => o.x1 + 4));
if (gap >= 5 && b - a > 40) lbl.push(s('g', {class: 'gap', 'aria-hidden': 'true'}, s('line', {x1: a + 6, x2: b - 6, y1: pTop + ROWS.trk / 2 + 4, y2: pTop + ROWS.trk / 2 + 4}),
s('text', {class: 'bk', x: (a + b) / 2, y: pTop + ROWS.trk / 2 - 2, 'text-anchor': 'middle'}, gapS(gap))));
}
const lw = wi.length ? st[wi[wi.length - 1]] : null, fT = e.target || e.max || 0, immersion = st.some(x0 => x0.kind === 5 || x0.kind === 9);
if (lw && !immersion && fT - endOf(lw) > 20) {
const a = Math.max(lay[wi[wi.length - 1]].bx1, x(endOf(lw)), ...sides.filter(o => o.top === pTop).map(o => o.x1)) + 6, b = x(fT) - 4;
if (b - a > 96) { kids.push(s('rect', {class: 'dd', x: a, y: pTop + 13, width: b - a, height: ROWS.trk - 26, rx: 7})); lbl.push(s('text', {class: 'ddt bk', x: a + 10, y: pTop + ROWS.trk / 2 + 4}, `Drawdown · ${mmss(fT - endOf(lw))}`)) }
}
const edges = [];
st.forEach((s0, i) => {
const top = track(i), {bx0, bx1} = lay[i], w = bx1 - bx0, on = i === sel, f = fam(s0.kind), k = `b${i}`, a = aim(st, i);
const wide = w >= 74, mid = w >= 46, add = isWater(s0.kind) ? s0.to - (i ? cum[i - 1] : 0) : 0;
const sub = isWater(s0.kind) ? (w > 136 && s0.duration ? `to ${g1(s0.to)} g · ${g1(add / s0.duration)} g/s` : `to ${g1(s0.to)} g`) : s0.duration ? mmss(s0.duration) : 'event';
const y0 = top + 8, hh = ROWS.trk - 16, pad = Math.max(0, (26 - w) / 2);
const body = [s('rect', {class: 'hit', x: bx0 - pad, y: top + 3, width: w + 2 * pad, height: ROWS.trk - 6}),
s('rect', {class: 'body', x: bx0, y: y0, width: w, height: hh, rx: Math.min(8, w / 2)}), mid ? s('rect', {class: 'stripe', x: bx0, y: y0 + 4, width: 3, height: hh - 8, rx: 1.5}) : null,
s('svg', {class: 'ki', x: mid ? bx0 + 9 : bx0 + w / 2 - 7, y: y0 + hh / 2 - 7, width: 14, height: 14, viewBox: '0 0 24 24', 'aria-hidden': 'true'}, s('path', {d: ICON[s0.kind]})),
];
const words = wide ? [s('text', {class: 'cl', x: bx0 + 29, y: y0 + 15}, KINDS[s0.kind]), s('text', {class: 'cs', x: bx0 + 29, y: y0 + 29}, sub), s('text', {class: 'cn', x: bx1 - 7, y: y0 + 12, 'text-anchor': 'end'}, String(i + 1))]
: mid ? [s('text', {class: 'cn', x: bx1 - 6, y: y0 + 12, 'text-anchor': 'end'}, String(i + 1))]
: [s('g', {class: 'nb'}, s('rect', {x: bx1 - 7 - (i > 8 ? 3 : 0), y: y0 - 6, width: i > 8 ? 19 : 13, height: 13, rx: 6.5}), s('text', {x: bx1 - (i > 8 ? 2.5 : 0.5), y: y0 + 3.4, 'text-anchor': 'middle'}, String(i + 1)))];
if (!E) { kids.push(s('g', {class: ['bar', 'f-' + f, on && 'on'], 'aria-hidden': 'true'}, body, words)); return }
const said = words.length ? s('g', {class: ['bar', 'ctx', 'f-' + f, on && 'on'], 'aria-hidden': 'true'}, words) : null;
kids.push(s('g', {class: ['bar', 'f-' + f, on && 'on', s0.kind === DILUTE && 'bp', lap.includes(i) && 'lap'], tabindex: 0, role: 'button', 'data-k': k,
'aria-label': `${KINDS[s0.kind]}${isWater(s0.kind) ? ` to ${g1(s0.to)} g` : ''}, step ${i + 1}, ${mmss(s0.at)} to ${mmss(endOf(s0))}${a != null ? `, aim ${g1(a)} g/s` : ''}. Arrow keys move it in time; Enter edits it.`,
'aria-pressed': on ? 'true' : 'false',
on: {
pointerdown: ev => {
E.select(i, true);
const snap0 = JSON.stringify(st), mid0 = st.map(x0 => (x0.at + endOf(x0)) / 2);
let moved = false;
drag(E, ev, k, (t, g, sh, dx) => {
if (!moved && Math.abs(dx) < 4) return;
moved = true;
const dt = dx / geo.pps, c = mid0[i] + dt;
r.steps.splice(0, r.steps.length, ...JSON.parse(snap0));
let to = mid0.findIndex((m, j) => j !== i && c < m);
if (to < 0) to = st.length - 1; else if (to > i) to--;
if (to !== i) { move(r, i, to); E.sel = to; E.say(`${stepName(r.steps, to)} moved to place ${to + 1}`) }
else { shift(r, i, snapT(dt, E.snap, sh), E.ripple); E.sel = i; E.say(readoutFor(r, i)) }
}, () => E.seek(i));
},
keydown: ev => keys(E, ev, k, {dt: dd => shift(r, i, dd, E.ripple), enter: () => E.openStep(i), del: () => E.removeStep(i)}),
focus: () => E.say(readoutFor(r, i)),
}}, body));
if (said) kids.push(said);
if (on) for (const side of ['l', 'r']) {
const ek = `e${side}${i}`, ex = side === 'l' ? bx0 : bx1, hx = side === 'l' ? ex - 12 : ex - 4;
edges.push(s('g', {class: 'edge', tabindex: 0, role: 'slider', 'data-k': ek, 'aria-label': `${stepName(st, i)} ${side === 'l' ? 'start' : 'end'}`,
'aria-valuemin': 0, 'aria-valuemax': 65535, 'aria-valuenow': side === 'l' ? s0.at : endOf(s0), 'aria-valuetext': mmss(side === 'l' ? s0.at : endOf(s0)),
on: {pointerdown: ev => { E.select(i, true); drag(E, ev, ek, (t, g, sh) => { side === 'l' ? setStart(r, i, snapT(t, E.snap, sh)) : setEnd(r, i, snapT(t, E.snap, sh), E.ripple); E.say(readoutFor(r, i)) }) },
keydown: ev => keys(E, ev, ek, {dt: dd => side === 'l' ? setStart(r, i, s0.at + dd) : setEnd(r, i, endOf(s0) + dd, E.ripple)}), focus: () => E.say(readoutFor(r, i))}},
s('rect', {class: 'hit', x: hx, y: top + 6, width: 16, height: ROWS.trk - 12}), s('rect', {class: 'grip', x: ex - 2, y: top + ROWS.trk / 2 - 10, width: 4, height: 20, rx: 2})));
}
});
kids.push(...edges);
for (const o of sides) lbl.push(s('g', {class: 'sdg', 'data-room': Math.round(o.room)}, o.vs.map((v, k) => s('text', {class: 'sdl bk', x: o.x, y: o.top + ROWS.trk / 2 + 4, visibility: k ? 'hidden' : null},
v.map((w, j) => [j ? ' · ' : '', s('tspan', {'data-i': o.run[j]}, w)])))));
const fy = fTop + ROWS.fin / 2, hasWin = !!e.max, wx0 = x(e.min), wx1 = Math.max(x(e.min) + 2, x(e.max));
if (hasWin) kids.push(s('rect', {class: 'fwin', x: wx0, y: fTop + 9, width: wx1 - wx0, height: ROWS.fin - 18, rx: 6}), s('rect', {class: 'fwh', x: wx0, y: fTop + 9, width: wx1 - wx0, height: ROWS.fin - 18, rx: 6, fill: `url(#${id}h)`}));
const ftail = `${e.target ? ` · aim ${mmss(e.target)}` : ''}${hasWin ? ` · ${mmss(e.min)}–${mmss(e.max)}` : ''}`, fhead = `Finish ${e.mode ? 'after the last step' : 'on lift or removal'}`;
const fw = (fhead.length + ftail.length) * 6.1, fl = hasWin ? wx0 : x(e.target || lastEnd(r)), fr = hasWin ? wx1 : fl;
const fAt = fl - 14 - fw >= L + 4 ? [fl - 14, 'end'] : fr + 14 + fw <= W - geo.pad ? [fr + 14, 'start'] : [L + 4, 'start'];
lbl.push(s('text', {class: 'flab bk', x: fAt[0], y: fy + 4, 'text-anchor': fAt[1]}, s('tspan', {class: 'fh'}, fhead), ftail));
const finKey = (which, label) => {
const k = 'w' + which, t0 = e[which];
const kids2 = [s('rect', {class: 'hit', x: x(t0) - 11, y: fTop + 4, width: 22, height: ROWS.fin - 8}),
which === 'target' ? s('path', {class: 'tgrip', d: `M${x(t0)},${fy - 7}l7,7l-7,7l-7,-7z`}) : s('rect', {class: 'grip', x: x(t0) - 1.5, y: fy - 9, width: 3, height: 18, rx: 1.5})];
if (!E) return s('g', {class: 'fk', 'aria-hidden': 'true'}, kids2);
return s('g', {class: 'fk', tabindex: 0, role: 'slider', 'data-k': k, 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': 65535, 'aria-valuenow': t0, 'aria-valuetext': mmss(t0),
on: {pointerdown: ev => drag(E, ev, k, (t, g, sh) => { winSet(r, which, snapT(t, E.snap, sh)); E.say(`${label} ${mmss(r.end[which])}`) }),
keydown: ev => keys(E, ev, k, {dt: dd => winSet(r, which, t0 + dd)}), focus: () => E.say(`${label} ${mmss(t0)}`)}}, kids2);
};
if (hasWin) kids.push(finKey('min', 'Finish window start'), finKey('max', 'Finish window end'));
if (e.target) kids.push(finKey('target', 'Finish target'));
kids.push(s('line', {class: 'hov', x1: 0, x2: 0, y1: cTop, y2: H, visibility: 'hidden'}));
const pt = o.t || 0, px = x(pt);
kids.push(s('g', {class: 'ph', 'aria-hidden': 'true'}, s('line', {x1: px, x2: px, y1: 18, y2: H}), s('circle', {class: 'phd', cx: px, cy: yv(waterAt(r, pt)), r: 5.5})));
kids.push(...lbl);
kids.push(s('g', {class: 'phg', 'aria-hidden': 'true'}, s('rect', {class: 'phk', x: tagX(px, W), y: 1, width: 42, height: 17, rx: 5}), s('text', {class: 'pht', x: tagX(px, W) + 21, y: 13.5, 'text-anchor': 'middle'}, mmss(pt))));
let svg = null;
const tAt = ev => { const b = svg.getBoundingClientRect(); return Math.max(0, Math.min(sp, geo.t((ev.clientX - b.left) * (W / b.width)))) };
svg = s('svg', {class: ['tl', o.zoom && 'zoom'], 'data-plan': E ? 1 : null, viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'group',
'aria-label': E ? 'Timeline: water in grams against time, the pour rate, the steps and the finish. Each water handle moves its end time and water target.' : 'The plan on a timeline',
on: {
pointerdown: ev => {
if (ev.button > 0 || ev.target.closest('.hd,.bar,.edge,.fk')) return;
const tag = ev.target.closest('[data-i]');
if (tag && E) { E.select(+tag.dataset.i); E.seek(+tag.dataset.i); return }
if (!o.onScrub) return;
if (o.zoom) { const x0 = ev.clientX, y0 = ev.clientY; addEventListener('pointerup', e2 => { if (Math.hypot(e2.clientX - x0, e2.clientY - y0) < 6) o.onScrub(tAt(e2)) }, {once: true}); return }
o.onScrub(tAt(ev));
const mv = e2 => o.onScrub(tAt(e2)), up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up) };
addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
},
pointermove: ev => {
if (!E || E.dragging || ev.pointerType === 'touch') return;
const t = tAt(ev), hv = svg.querySelector('.hov');
if (hv) { hv.setAttribute('x1', x(t)); hv.setAttribute('x2', x(t)); hv.setAttribute('visibility', 'visible') }
let i = st.findIndex(s0 => t >= s0.at && t <= endOf(s0));
if (i < 0) i = st.reduce((a0, s0, j) => s0.at <= t ? j : a0, 0);
E.say(`${mmss(t)} · ${stepName(st, i)} · ${g1(waterAt(r, t))} g${aim(st, i) != null ? ` · aim ${g1(aim(st, i))} g/s` : ''}`);
if (o.onHover) o.onHover(t);
},
pointerleave: () => { const hv = svg.querySelector('.hov'); if (hv) hv.setAttribute('visibility', 'hidden'); if (o.onHover) o.onHover(null) },
}}, kids);
svg.geo = geo;
svg.recipe = r;
clearRuler(svg, px);
return svg;
}
const tagX = (px, W) => Math.max(0, Math.min(W - 42, px - 21));
function clearRuler(svg, px) {
if (!svg.querySelector('.phg')) return;
const W = svg.geo?.W || svg.viewBox?.baseVal?.width || 1e4, a = tagX(px, W) - 3, b = a + 48;
for (const t of svg.querySelectorAll('text.rl')) {
const x = +t.dataset.x, w = t.textContent.length * 6.4, an = t.getAttribute('text-anchor'), l = an === 'end' ? x - w : an === 'middle' ? x - w / 2 : x;
t.classList.toggle('hid', l < b && l + w > a);
}
}
function backdrops(svg) {
if (!svg?.isConnected) return;
for (const g of svg.querySelectorAll('.sdg')) {
const room = +g.dataset.room;
let keep = null;
for (const t of [...g.children]) { let w = 0; try { w = t.getBBox().width } catch (e) { w = 0 } if (!keep && w && w <= room) keep = t; else t.remove() }
keep?.removeAttribute('visibility');
}
for (const t of svg.querySelectorAll('.bk')) {
let b = null;
try { b = t.getBBox() } catch (e) { b = null }
if (b && b.width) t.before(s('rect', {class: 'lbg', x: b.x - 4, y: b.y - 1, width: b.width + 8, height: b.height + 2, rx: 4}));
}
}
function playhead(svg, t) {
const geo = svg?.geo;
if (!geo) return;
const px = geo.x(t), ph = svg.querySelector('.ph'), tg = svg.querySelector('.phg'), pr = svg.querySelector('rect.played');
if (pr) pr.setAttribute('width', Math.max(0, px));
if (!ph || !tg) return;
const [ln, dot] = ph.children, [k, tx] = tg.children;
ln.setAttribute('x1', px); ln.setAttribute('x2', px);
k.setAttribute('x', tagX(px, geo.W)); tx.setAttribute('x', tagX(px, geo.W) + 21); tx.textContent = mmss(t);
dot.setAttribute('cx', px); dot.setAttribute('cy', geo.yv(waterAt(svg.recipe, t)));
const c = svg.querySelector('.call');
if (c) c.classList.toggle('thru', px >= +c.dataset.x0 - 3 && px <= +c.dataset.x1 + 3);
clearRuler(svg, px);
}
function planTable(E) {
const r = E.draft, st = r.steps, cum = cumulative(st), rows = [], tot = Math.max(1, r.water);
const pc = v => `${Math.max(0, Math.min(100, v / tot * 100)).toFixed(1)}%`;
st.forEach((s0, i) => {
const gap = i ? s0.at - endOf(st[i - 1]) : s0.at;
if (gap > 0) rows.push(h('tr', {class: 'gaprow'}, h('td', {colspan: 8}, `${gapS(gap)} until step ${i + 1}`)));
const a = aim(st, i), add = isWater(s0.kind) ? s0.to - (i ? cum[i - 1] : 0) : 0;
rows.push(h('tr', {class: E.sel === i ? 'on' : null}, h('td', null, String(i + 1)),
h('td', null, h('button', {type: 'button', class: ['kname', 'f-' + fam(s0.kind)], 'data-k': 'tr' + i, 'aria-pressed': E.sel === i ? 'true' : 'false', on: {click: () => E.openStep(i)}}, icon(s0.kind), KINDS[s0.kind])),
h('td', null, mmss(s0.at)), h('td', null, mmss(s0.duration)),
h('td', {class: 'wtc'}, isWater(s0.kind) ? [`${g1(cum[i])} g`, h('span', {class: 'wbar', 'aria-hidden': 'true'}, h('i', {class: 'a', style: `width:${pc(i ? cum[i - 1] : 0)}`}), h('i', {class: 'b', style: `left:${pc(i ? cum[i - 1] : 0)};width:${pc(add)}`}))] : '–'),
h('td', null, isWater(s0.kind) ? `+${g1(add)} g${a != null ? ` · ${g1(a)} g/s` : ''}` : '–'), h('td', null, ADVANCE[s0.advance || 0]), h('td', {class: ['ins', !s0.instruction && 'none']}, s0.instruction || '–')));
});
const e = r.end, last = Math.max(0, ...st.map(endOf));
if (e.target || e.max) { const gap = (e.target || e.min) - last; if (gap > 0) rows.push(h('tr', {class: 'gaprow'}, h('td', {colspan: 8}, `${gapS(gap)} until the finish`))) }
rows.push(h('tr', {class: 'finrow'}, h('td', null, h('span', {class: 'fdot', 'aria-hidden': 'true'}, icon('check'))),
h('td', null, h('span', {class: 'kname fin'}, e.mode ? 'Finish after the last step' : 'Finish on lift or removal')),
h('td', null, e.target ? mmss(e.target) : '–'), h('td', null, e.max ? `window ${mmss(e.min)}–${mmss(e.max)}` : 'no window'), h('td', null, `${g1(r.water)} g`), h('td', null, '–'), h('td', null, e.mode ? 'Auto' : 'On event'), h('td', {class: 'ins'}, e.target ? `Aim for ${mmss(e.target)}` : '')));
return h('div', {class: 'tblwrap'}, h('table', {class: 'tbl'}, h('caption', {class: 'sr'}, 'The plan as a table'),
h('thead', null, h('tr', null, ['#', 'Kind', 'Start', 'Duration', 'Water to', 'Pours', 'Advance', 'Instruction'].map(t => h('th', {scope: 'col'}, t)))),
h('tbody', null, rows)));
}
function planRail(E) {
const r = E.draft, st = r.steps, cum = cumulative(st), e = r.end, rows = [], tot = Math.max(1, r.water);
const pc = v => `${Math.max(0, Math.min(100, v / tot * 100)).toFixed(1)}%`;
st.forEach((s0, i) => {
const gap = i ? s0.at - endOf(st[i - 1]) : 0;
if (gap > 0) rows.push(h('li', {class: 'rgap'}, h('span', null, `${gapS(gap)} until step ${i + 1}`),
E.addAfter ? h('button', {type: 'button', class: 'radd', 'data-k': 'radd' + i, on: {click: () => E.addAfter(i - 1)}}, icon('plus'), 'Add step here') : null));
const a = aim(st, i), before = i ? cum[i - 1] : 0, add = isWater(s0.kind) ? s0.to - before : 0;
rows.push(h('li', {class: ['rstep', 'f-' + fam(s0.kind), E.sel === i && 'on']},
h('span', {class: 'rt0'}, mmss(s0.at)),
h('button', {type: 'button', class: 'rbody', 'data-k': 'rs' + i, 'aria-pressed': E.sel === i ? 'true' : 'false', on: {click: () => E.openStep(i)}},
h('span', {class: 'rk'}, icon(s0.kind)),
h('span', {class: 'rtx'}, h('b', null, `${i + 1} · ${stepTitle(s0)}`),
h('span', {class: 'rsub'}, [`${mmss(s0.at)}–${mmss(endOf(s0))}`, s0.duration ? gapS(s0.duration) : 'at once', ADVANCE[s0.advance || 0]].join(' · ')),
s0.instruction ? h('span', {class: 'rins'}, s0.instruction) : null),
h('span', {class: 'rw'}, isWater(s0.kind) ? [h('span', {class: 'rwn'}, h('b', null, `+${g1(add)} g`), a != null ? ` · ${g1(a)} g/s` : '', h('span', {class: 'rwt'}, `${g1(before)} → ${g1(s0.to)} g`)),
h('span', {class: 'wbar'}, h('i', {class: 'a', style: `width:${pc(before)}`}), h('i', {class: 'b', style: `left:${pc(before)};width:${pc(add)}`}))]
: h('span', {class: 'rwn none'}, `No water · ${g1(cum[i])} g in`)))));
});
const last = Math.max(0, ...st.map(endOf)), fg = (e.target || e.min || 0) - last;
if (fg > 0) rows.push(h('li', {class: 'rgap'}, h('span', null, `${gapS(fg)} until the finish`)));
rows.push(h('li', {class: 'rstep rfin'}, h('span', {class: 'rt0'}, e.target ? mmss(e.target) : ''),
h('div', {class: 'rbody'}, h('span', {class: 'rk'}, icon('check')), h('span', {class: 'rtx'}, h('b', null, e.mode ? 'Finish after the last step' : 'Finish on lift or removal'),
h('span', {class: 'rsub'}, e.max ? `Window ${mmss(e.min)}–${mmss(e.max)}${e.target ? `, aim ${mmss(e.target)}` : ''}` : e.target ? `Aim ${mmss(e.target)}` : 'No finish window')),
h('span', {class: 'rw'}, h('span', {class: 'rwn'}, h('b', null, `${g1(r.water)} g`), ' in all')))));
return h('div', {class: 'railwrap'}, h('ol', {class: 'rail', 'aria-label': 'The plan as a list of steps'}, rows));
}
return {tLabel, gapS, fam, ICON, icon, finishAt, span, waterAt, stepTitle, readoutFor, readoutAt, advHint, monitor, mini, LANE, totalLabelAt, laneLayout, spread, spreadW, fixedRows, winSet, timeline, backdrops, playhead, planTable, planRail};
})();
// ---- editor.js
const __editor = (() => {
const {h, swap} = __dom;
const {api, post, token} = __api;
const {KINDS, ADVANCE, METHODS, MAX_STEPS, DILUTE, isWater, cumulative, endOf, bypassOf, saveBody, validatePour, link, scaleAll, setBypass, insert, duplicate, remove, move, setEnd, setStart, setTo, overlaps, aim, diffPour, rebase} = __recipe;
const {walkAbout, canonical, aboutMessage, adjustRule, utf8Len, ENUMS, IF_WORDS, DO_WORDS, ABOUT_DATA, ABOUT_NULL_REV} = __about;
const {openLink, nonceList, nonceIssue, nonceUse, envelope, linkFor, hostOk, HOST_KEY} = __handoff;
const {timeline, playhead, planTable, planRail, readoutFor, monitor, mini, tLabel, icon, fam, span, finishAt, advHint, stepTitle, fixedRows, winSet, backdrops} = __plan;
const g1 = x => x == null || !Number.isFinite(+x) ? '–' : (Math.round(x * 10) / 10).toLocaleString('en', {maximumFractionDigits: 1});
const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const LINK_BANNER = 'Opened from a link. Nothing is saved until you press Save.';
const SPEEDS = [1, 2, 4, 8];
const PALETTE = [0, 1, 3, 4, 2, 5, 6, 7, 9, 8], MORE = [10, 11, 12, 13, 14];
let carry = null; // a notice that survives the remount after a new recipe's first save
const BREWER_CELL = [[0, 0], [2, 0], [1, 0], [3, 0], [4, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1]];
const brewerPic = (method, hgt = 40) => {
const c = BREWER_CELL[method];
if (!c) return null;
const sc = hgt / 100, x = 115 + Math.round(198.5 * c[0]) - 47, y = c[1] ? 340 : 136;
return h('span', {class: 'bph', 'aria-hidden': 'true', style: `width:${Math.round(94 * sc)}px;height:${hgt}px;background-size:${Math.round(1024 * sc)}px ${Math.round(600 * sc)}px;background-position:${-Math.round(x * sc)}px ${-Math.round(y * sc)}px`});
};
function aboutForm(a) {
a = a || {};
return {notes: a.notes || '', flavour: [...(a.flavour || [])], coffee: {name: '', roaster: '', origin: '', process: '', variety: '', roast: '', ...(a.coffee || {})},
water: {name: '', tds: '', gh: '', kh: '', ...(a.water || {})}, filter: a.filter || '', brewer: a.brewer || '',
targetTds: a.targetTds ? [...a.targetTds] : ['', ''], targetEy: a.targetEy ? [...a.targetEy] : ['', ''], restDays: a.restDays ? [...a.restDays] : ['', ''],
grinders: clone(a.grinders || []), adjust: clone(a.adjust || []), difficulty: a.difficulty || ''};
}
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
const fromServer = d => ({name: d.name || '', author: d.author || '', method: d.method ?? 0, dose: d.dose, water: d.water, temperature: d.temperature, grind: d.grind,
end: {mode: d.end?.mode ?? 0, target: d.end?.target || 0, min: d.end?.min || 0, max: d.end?.max || 0},
grinder: {rpm: d.grinder?.rpm ?? null, feeder: d.grinder?.feeder ?? null, preset: d.grinder?.preset ?? null},
coffee: d.coffee === undefined ? null : d.coffee,
steps: (d.steps || []).map((s, i) => ({kind: s.kind, at: s.at, duration: s.duration, to: s.to, instruction: s.instruction || '', advance: s.advance || 0, src: i}))});
const fromLink = r => ({...fromServer({...r, coffee: null}), steps: r.steps.map(s => ({kind: s.kind, at: s.at, duration: s.duration, to: s.to, instruction: s.instruction || '', advance: s.advance || 0}))});
const fieldOf = sentence => {
const m = /^Step (\d+): (start)?/.exec(sentence);
if (m) return `steps[${m[1] - 1}].${m[2] ? 'at' : 'to'}`;
for (const [re, f] of [[/^Name|name\.$/, 'name'], [/^Author/, 'author'], [/brewing method/, 'method'], [/^Temperature|Kettle temperature/, 'temperature'], [/^Grind/, 'grind'],
[/^Bypass/, 'bypass'], [/^Window/, 'end'], [/^Burr/, 'grinder.rpm'], [/^Dose|dose between/, 'dose'], [/^Water/, 'water'], [/coffee/, 'coffee'], [/step/i, 'steps']]) if (re.test(sentence)) return f;
return '';
};
const diffParts = line => { const m = /^([^:]+): (.*) → (.*)$/.exec(line); return m ? m.slice(1) : null };
function createEditor(el, {mode, route, site}) {
const E = {el, mode, route, kind: 'pour', phase: 'loading', sel: 0, ripple: true, snap: true, tab: 'step', undo: [], redo: [], raw: {}, server: {}, notes: [], lk: null,
beans: null, current: '', busy: '', dialog: null, readoutText: '', table: false, dead: false, dragging: false, request: token(),
t: 0, playing: false, speed: 2, zoom: null, monMin: false, view: 'tl', tried: false, hoverT: null, open: new Set(), shut: new Set()};
const night = el.dataset.theme === 'night';
const root = h('div', {class: ['sqs', night && 'night']});
el.replaceChildren(root);
const live = h('div', {class: 'sr', 'aria-live': 'polite', role: 'status'});
let gestureKey = null;
const snap = () => JSON.stringify({d: E.draft, a: E.about, sel: E.sel});
E.gesture = (key, pre) => { if (key !== gestureKey) { E.undo.push(pre || snap()); if (E.undo.length > 100) E.undo.shift(); E.redo = []; gestureKey = key } };
E.snapshot = snap;
const body = j => { const o = JSON.parse(j); return JSON.stringify([o.d, o.a]) };
E.settle = pre => { if (E.undo[E.undo.length - 1] === pre && body(pre) === body(snap())) { E.undo.pop(); gestureKey = null } };
const restore = j => { const o = JSON.parse(j); E.draft = o.d; E.about = o.a; E.sel = Math.min(o.sel, E.draft.steps.length - 1); gestureKey = null; E.render() };
E.undoIt = () => { if (E.undo.length) { E.redo.push(snap()); restore(E.undo.pop()); E.say('Undone') } };
E.redoIt = () => { if (E.redo.length) { E.undo.push(snap()); restore(E.redo.pop()); E.say('Redone') } };
E.say = t => { if (t === E.readoutText) return; E.readoutText = t; const o = root.querySelector('.sqro'); if (o) o.textContent = t };
E.select = (i, quiet) => { E.sel = i; E.tab = 'step'; if (!quiet) E.render() };
const inStep = s0 => s0 ? Math.round(s0.duration ? s0.at + s0.duration * 0.7 : s0.at) : 0;
E.seek = i => { if (E.playing) return; E.hoverT = null; E.setT(inStep(E.draft.steps[i])) };
E.openStep = i => { E.sel = i; E.tab = 'step'; E.seek(i); E.render(); const f = root.querySelector(`[data-k="kind-${E.draft.steps[i].kind}"]`); if (f) f.focus() };
E.addAfter = i => { const why = edit('ins' + Math.random(), () => insert(E.draft, i, 0)); if (why) { E.notes.push({kind: 'bad', text: why}); E.render() } else { E.sel = i + 1; E.tab = 'step'; E.seek(i + 1); E.render() } };
E.removeStep = i => { if (E.draft.steps.length < 2) return; edit('rm' + Math.random(), () => remove(E.draft, i)); E.sel = Math.max(0, Math.min(i, E.draft.steps.length - 1)); E.render(); const b = root.querySelector(`[data-k="b${E.sel}"]`); if (b) b.focus() };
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
if (E.dead || !el.isConnected || E.phase !== 'ready') return;
const mod = e.ctrlKey || e.metaKey, t = e.target, text = t && (t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || (t.tagName === 'INPUT' && !['checkbox', 'radio', 'button'].includes(t.type)));
if (e.key === ' ' && !mod && !text && !E.dialog && (t === document.body || (el.contains(t) && !/^(BUTTON|A|SUMMARY|INPUT)$/.test(t.tagName)))) { e.preventDefault(); E.play(); return }
if (!mod || text || !el.contains(t)) return;
const k = e.key.toLowerCase();
if (k === 'z' && !e.shiftKey) { e.preventDefault(); E.undoIt() } else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); E.redoIt() }
};
document.addEventListener('keydown', onKey);
root.addEventListener('focusin', e => {
const t = e.target, b = t.getBoundingClientRect?.();
if (!b || !b.height || b.bottom <= 0 || b.top >= innerHeight) return;
let c = document.elementFromPoint(b.left + b.width / 2, Math.min(b.bottom - 2, innerHeight - 1));
while (c && c !== document.body && !/fixed|sticky/.test(getComputedStyle(c).position)) c = c.parentElement;
if (!c || c === document.body || c.contains(t)) return;
const top = c.getBoundingClientRect().top;
if (top > b.top && top < b.bottom + 1) scrollBy(0, b.bottom - top + 12);
});
let lastW = 0;
const onResize = () => { if (E.dead || !el.isConnected) return; if (Math.abs(el.clientWidth - lastW) > 8) E.render(); else if (E.phase === 'ready') { fit(); E.paintPlan() } };
addEventListener('resize', onResize);
E.unmount = () => { E.dead = true; E.playing = false; cancelAnimationFrame(raf); removeEventListener('beforeunload', beforeUnload); document.removeEventListener('keydown', onKey); removeEventListener('resize', onResize); el.removeAttribute('data-dirty') };
let raf = 0, lastNow = 0;
const endT = () => Math.max(finishAt(E.draft), ...E.draft.steps.map(endOf));
E.setT = t => {
E.t = Math.max(0, Math.min(span(E.draft), t));
if (E.phase !== 'ready') return;
const svg = root.querySelector('svg[data-plan]');
playhead(svg, E.t);
paintMon();
minimap();
for (const x of root.querySelectorAll('[data-tc]')) x.textContent = tLabel(E.t);
follow();
};
const follow = jump => {
const sc = root.querySelector('.tlscroll'), z = svgOf(sc)?.geo;
if (!sc || !z || (!jump && sc.contains(document.activeElement))) return;
const px = z.x(E.t), cw = sc.clientWidth;
if (jump || px < sc.scrollLeft + cw * 0.18 || px > sc.scrollLeft + cw * 0.82) sc.scrollLeft = px - cw * (E.playing ? 0.3 : 0.5);
};
const compactMon = () => (phone() && E.monMin) || (!phone() && (el.clientWidth || innerWidth) <= 1100);
const paintMon = () => {
const m = root.querySelector('.monwrap');
if (m) m.replaceChildren(monitor(E.draft, E.hoverT ?? E.t, {more: 1, cap: false, compact: compactMon(), moreLine: false}));
root.querySelector('.monp')?.classList.toggle('hov', E.hoverT != null);
};
const svgOf = n => n?.querySelector('svg[data-plan]');
const tick = now => {
if (!E.playing || E.dead || !el.isConnected) { raf = 0; return }
const dt = lastNow ? Math.min(0.25, (now - lastNow) / 1000) : 0;
lastNow = now;
let t = E.t + dt * SPEEDS[E.speed];
if (t >= endT()) { t = endT(); E.playing = false }
E.setT(t);
if (E.playing) raf = requestAnimationFrame(tick); else { raf = 0; transportState() }
};
E.play = () => {
if (E.playing) E.playing = false;
else { if (E.t >= endT() - 0.5) E.t = 0; E.playing = true; lastNow = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick) }
transportState();
};
const transportState = () => {
for (const b of root.querySelectorAll('[data-play]')) { b.setAttribute('aria-label', E.playing ? 'Pause' : 'Play the plan'); b.classList.toggle('on', E.playing); b.replaceChildren(icon(E.playing ? 'pause' : 'play')) }
};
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
rec.coffee = cur.coffee; rec.grinder.preset = cur.grinder.preset;
rec.steps.forEach((s, i) => { if (cur.steps[i] && cur.steps[i].kind === s.kind) s.src = i });
E.id = got.id;
E.base = {recipe: cur, rev: got.rev, aboutRev: got.aboutRev, aboutCanon: r.data.aboutV1 ? canonical(r.data.aboutV1) : 'null'};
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
E.sel = 0; E.t = inStep(E.draft.steps[0]);
if (E.zoom == null) { E.zoom = phone(); E.monMin = phone() }
E.render();
}
E.fail = fail; E.ready = ready; E.extras = extras;
const edit = (key, fn) => { E.gesture(key); const r = fn(); E.server = {}; E.render(); return r };
E.edit = edit;
const phone = () => (el.clientWidth || innerWidth) <= 760;
const planBox = () => root.querySelector('.plotbox');
function drawPlan(box) {
const ph = phone(), w = box.clientWidth || Math.max(300, (el.clientWidth || 900) - 40);
const hgt = E.fill ? box.clientHeight : ph ? fixedRows(true) + 130 : fixedRows(true) + 236;
return timeline(E.draft, {width: w, height: hgt, phone: ph, fill: E.fill, edit: E, t: E.t, zoom: ph && E.zoom ? Math.max(3.5, Math.min(6, w / 80)) : 0, onScrub: t => { if (E.playing) { E.playing = false; transportState() } E.setT(t) },
onHover: t => { if (E.playing || E.dragging) return; E.hoverT = t; paintMon() }});
}
E.paintPlan = () => {
const box = planBox();
if (box) {
const fa = document.activeElement, fk = fa && box.contains(fa) ? fa.getAttribute('data-k') : null;
box.replaceChildren(drawPlan(box));
if (fk) box.querySelector(`[data-k="${CSS.escape(fk)}"]`)?.focus({preventScroll: true});
backdrops(svgOf(box));
const sc = root.querySelector('.tlscroll');
if (sc) { if (E.sx != null) sc.scrollLeft = E.sx; follow(E.sx == null) }
lanes(box);
minimap();
}
const o = root.querySelector('.sqro'); if (o) o.textContent = E.readoutText;
paintMon();
markDirty();
shade();
requestAnimationFrame(shade);
};
function lanes(box) {
const wrap = box.closest('.tlwrap');
wrap?.querySelector('.lanes')?.remove();
const g = svgOf(wrap)?.geo;
if (!wrap || !g || !E.zoom || !phone()) return;
const st = g.maxG <= 150 ? 25 : g.maxG <= 320 ? 50 : g.maxG <= 700 ? 100 : 200, ys = [];
for (let v = 0; v <= g.maxG; v += st) if (g.yv(v) > g.cTop + 30) ys.push(v);
wrap.append(h('div', {class: 'lanes', 'aria-hidden': 'true', style: `height:${g.H}px`},
[['Water', g.cTop], ['Rate', g.rateTop, 'g/s'], ['Pours', g.pTop], ['Moves', g.mTop], ['Finish', g.fTop]].map(([t, y, u]) => h('span', {class: 'ln', style: `top:${y + 7}px`}, t, u ? h('small', null, u) : null)),
ys.map(v => h('span', {class: 'ya', style: `top:${g.yv(v) - 7}px`}, String(v)))));
}
function minimap() {
const mm = root.querySelector('.mmap'), sc = root.querySelector('.tlscroll'), z = svgOf(sc)?.geo;
if (!mm || !z) return;
const sp = span(E.draft), t0 = Math.max(0, z.t(sc.scrollLeft)), t1 = Math.min(sp, z.t(sc.scrollLeft + sc.clientWidth)), w = mm.querySelector('.mmw');
if (w) { w.style.left = `${(t0 / sp * 100).toFixed(2)}%`; w.style.width = `${Math.max(2, (t1 - t0) / sp * 100).toFixed(2)}%` }
offView(sc, z, t0, t1);
}
function offView(sc, z, t0, t1) {
const wrap = sc.closest('.tlwrap'), r = E.draft, st = r.steps, e = r.end, out = [];
if (!wrap) return;
const lane = (y, hh, list) => {
if (!list.length || list.some(o => o.b >= t0 && o.a <= t1)) return;
const nx = list.find(o => o.a > t1), o = nx || list[list.length - 1];
out.push(h('button', {type: 'button', class: ['offc', nx ? 'r' : 'l'], style: `top:${y + hh / 2 - 12}px`, 'data-k': 'off' + y, tabindex: -1,
on: {click: () => { if (o.i != null) { E.select(o.i); E.seek(o.i) } else E.setT(o.a) }}}, nx ? null : icon('chevl'), h('span', null, `${o.name} ${tLabel(o.a)}`), nx ? icon('chev') : null));
};
const steps = wat => st.map((s0, i) => ({a: s0.at, b: endOf(s0), name: KINDS[s0.kind], i})).filter(o => isWater(st[o.i].kind) === wat);
lane(z.pTop, z.mTop - z.pTop, steps(true));
lane(z.mTop, z.fTop - z.mTop, steps(false));
if (e.max || e.target) lane(z.fTop, z.H - z.fTop, [{a: e.max ? e.min : e.target, b: e.max || e.target, name: 'Finish'}]);
const key = out.map(b => b.textContent + b.className).join();
const old = wrap.querySelector('.offv');
if (old && old.dataset.key === key) return;
old?.remove();
if (out.length) wrap.append(h('div', {class: 'offv', 'aria-hidden': 'true', 'data-key': key}, out));
}
async function save() {
E.tried = true;
const errs = recipeErrors(), a = aboutNow();
if (Object.keys(errs).length || a.errors.length) {
E.notes = E.notes.filter(n => !n.check);
E.toast(`Fix ${Object.keys(errs).length + a.errors.length === 1 ? 'the marked field' : 'the marked fields'} before saving.`, 'bad');
const first = Object.keys(errs)[0];
if (first) {
const m = /^steps\[(\d+)\]/.exec(first);
if (m) { E.tab = 'step'; E.sel = +m[1] } else if (first === 'end') E.tab = 'finish'; else if (first === 'coffee') E.tab = 'coffee';
} else E.tab = 'about';
E.render();
const f = root.querySelector('[aria-invalid="true"]'); if (f) f.focus();
return;
}
E.opener = 'save'; E.dialog = 'review'; E.render();
}
async function commit() {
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
const a = aboutNow(), said = structure ? 'Saved. ' : '', canonOf = d => d.aboutV1 ? canonical(d.aboutV1) : 'null';
const one = () => api('/api/recipes/one?id=' + encodeURIComponent(id));
let now = await one(), aboutLost = false;
const stored = now.ok ? canonOf(now.data) : null, mine = wasNew || a.canon !== E.base.aboutCanon;
if (now.ok && mine && a.canon !== stored) {
const rev = wasNew ? now.data.aboutRev : E.base.aboutRev;
const r = await post('/api/recipes/about', {id, aboutRev: rev, aboutV1: a.block ? JSON.parse(a.canon) : null});
now = await one();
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
function editOnSite() {
const n = nonceIssue({kind: 'pour', id: E.id, rev: E.base.rev, aboutRev: E.base.aboutRev});
const host = location.hostname;
const env = envelope({recipe: saveBody(E.base.recipe), aboutV1: E.base.aboutCanon !== 'null' ? JSON.parse(E.base.aboutCanon) : undefined, target: n ? {id: E.id, nonce: n} : undefined, host: hostOk(host) ? host : undefined});
location.href = linkFor(env, 'https://sipquel.com/studio/#/import?d=');
}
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
const errId = k => 'sqe-' + k.replace(/[^a-z0-9]+/gi, '-');
const errFor = (k, errs) => errs[k] || E.server[k] || '';
const note = (k, err, hint) => err ? h('p', {class: 'err', id: errId(k)}, err) : hint ? h('p', {class: 'hint', id: errId(k)}, hint) : null;
function fieldBox(k, label, control, err, hint, extra, cls) {
return h('div', {class: ['fld', cls, err && 'bad']}, h('label', {for: 'sq-' + errId(k)}, label, extra || null), control, note(k, err, hint));
}
function numCore(k, label, get, set, {err, hint, step = 1, big = 10, min = -Infinity, max = Infinity, blank, dec = 1, empty, time, cls = 'in'} = {}) {
const v = get(), raw = E.raw[k];
const shown = raw != null ? raw : v == null || (blank && v === 0) ? '' : time ? tLabel(v) : String(dec ? Math.round(v * 10 ** dec) / 10 ** dec : v);
const parse = t => { if (time && /^\d+:\d{1,2}$/.test(t)) { const [m, sec] = t.split(':').map(Number); return sec < 60 ? m * 60 + sec : NaN } return Number(t.replace(',', '.')) };
const apply = txt => {
const t = txt.trim(), x = t === '' ? (blank ? (blank === 'null' ? null : 0) : NaN) : parse(t);
if (t !== '' && !Number.isFinite(x)) { E.raw[k] = txt; E.server[k] = time ? 'Enter a time as m:ss or seconds.' : 'Enter a number.'; E.render(); return }
if (t === '' && !blank) { E.raw[k] = txt; E.server[k] = 'Enter a number.'; E.render(); return }
E.raw[k] = txt; delete E.server[k];
edit(k, () => set(x));
};
const bump = d => { delete E.raw[k]; edit(k, () => set(Math.min(max, Math.max(min, (+v || 0) + d)))) };
const input = h('input', {id: 'sq-' + errId(k), class: cls, type: 'text', inputmode: time ? 'numeric' : 'decimal', autocomplete: 'off', 'data-k': k, value: shown, 'aria-invalid': err ? 'true' : null,
'aria-describedby': err || hint ? errId(k) : null, placeholder: empty ?? (blank && blank !== 'null' ? 'None' : blank === 'null' ? 'Keep current' : null),
on: {input: e => apply(e.target.value), blur: () => { if (E.raw[k] != null) { delete E.raw[k]; gestureKey = null; E.render() } },
keydown: e => { const d = {ArrowUp: 1, ArrowDown: -1}[e.key]; if (d && Number.isFinite(+v)) { e.preventDefault(); bump(d * (e.shiftKey ? big : step)) } }}});
const sb = (d, sign, keyboard) => h('button', {type: 'button', class: 'sb', 'data-k': k + (d < 0 ? '-dn' : '-up'), 'aria-label': `${label} ${d < 0 ? 'down' : 'up'}`, tabindex: keyboard ? null : -1, on: {click: () => bump(d)}}, sign);
return {input, dn: kb => sb(-step, '−', kb), up: kb => sb(step, '+', kb)};
}
function numInput(k, label, get, set, o = {}) {
const c = numCore(k, label, get, set, o), unit = o.unit ? h('span', {class: 'unit'}, o.unit) : null;
const ctl = o.stepper ? h('div', {class: 'stp'}, c.dn(true), h('div', {class: 'stv'}, c.input, unit), c.up(true)) : h('div', {class: 'inu'}, c.input, unit);
return fieldBox(k, o.srl ? h('span', {class: 'sr'}, label) : label, ctl, o.err, o.hint, o.extra, o.cls);
}
function textInput(k, label, get, set, max, {err, hint, area, placeholder, cls, srLabel} = {}) {
const v = get() || '', n = utf8Len(v.trim()), left = max - n;
const attrs = {id: 'sq-' + errId(k), class: 'in', 'data-k': k, value: v, 'aria-invalid': err || left < 0 ? 'true' : null, 'aria-describedby': (err || hint || left < 0 ? errId(k) + ' ' : '') + errId(k) + '-c', placeholder,
on: {input: e => edit(k, () => set(e.target.value)), blur: () => { gestureKey = null; const t = v.trim(); if (t !== v) { set(t); E.render() } }}};
const ctl = area ? h('textarea', {...attrs, rows: 3}) : h('input', {...attrs, type: 'text', autocomplete: 'off'});
if (area) ctl.value = v;
return fieldBox(k, srLabel ? h('span', {class: 'sr'}, label) : label, ctl, err || (left < 0 ? `${label} can be ${max} bytes at most (${n} now).` : ''), hint,
h('span', {class: ['cnt', left < 0 && 'over'], id: errId(k) + '-c', 'aria-live': left < 8 ? 'polite' : null}, left < 0 ? `${-left} over` : `${left} left`), cls);
}
function select(k, label, value, opts, set, {err, cls} = {}) {
return fieldBox(k, label, h('select', {id: 'sq-' + errId(k), class: 'in', 'data-k': k, 'aria-invalid': err ? 'true' : null, 'aria-describedby': err ? errId(k) : null,
on: {change: e => edit(k + Math.random(), () => set(e.target.value))}}, opts.map(([v, t]) => h('option', {value: v, selected: String(v) === String(value)}, t))), err, null, null, cls);
}
function seg(label, value, opts, set, k, cls) {
return h('div', {class: ['seg', cls], role: 'radiogroup', 'aria-label': label}, opts.map(([v, t], i) => h('button', {type: 'button', role: 'radio', 'aria-checked': String(v === value), 'data-k': `${k}-${i}`,
tabindex: v === value || (value == null && !i) ? 0 : -1,
on: {click: () => edit(`${k}${Math.random()}`, () => set(v)),
keydown: e => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); const j = (i + d + opts.length) % opts.length; edit(`${k}${Math.random()}`, () => set(opts[j][0])); const b = root.querySelector(`[data-k="${k}-${j}"]`); if (b) b.focus() } }}}, t)));
}
const btn = (label, onclick, {cls = 's', dis, k, aria, busy, title} = {}) => h('button', {type: 'button', class: ['btn', cls], disabled: !!dis, 'data-k': k, 'aria-label': aria, title, 'aria-busy': busy ? 'true' : null, on: {click: onclick}}, label);
const ib = (name, onclick, {dis, k, aria, cls} = {}) => h('button', {type: 'button', class: ['ib', cls], disabled: !!dis, 'data-k': k, 'aria-label': aria, title: aria, on: {click: onclick}}, icon(name));
const rove = (e, sel, cols = 0) => {
const d = {ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols || 1, ArrowUp: -(cols || 1)}[e.key];
if (!d) return;
const all = [...e.currentTarget.parentNode.querySelectorAll(sel)], i = all.indexOf(e.currentTarget), j = (i + d + all.length) % all.length;
e.preventDefault(); all[i].tabIndex = -1; all[j].tabIndex = 0; all[j].focus();
};
function toolbar(dirty, n) {
const r = E.draft, title = r?.name?.trim() || (E.id ? 'Recipe' : 'New recipe');
const backTo = site ? '#/' : E.id ? '#/recipes/pour/' + encodeURIComponent(E.id) : '#/recipes/pour';
const subs = [[METHODS[r.method]], [r.author.trim() || null, 'sa'], [site ? (E.id ? 'draft in this browser' : E.copyOf ? [h('span', {class: 'scp'}, `copy of “${E.copyOf}”, `), 'not saved yet'] : 'not saved yet') : E.id ? 'on the panel' : 'new recipe']].filter(x => x[0]);
const sub = subs.map(([t, c], j) => h('span', {class: c}, j ? ' · ' : '', t));
return h('div', {class: 'hdr bar'},
h('a', {class: 'crumb', href: backTo, 'data-k': 'back', 'aria-label': site ? 'Drafts' : E.id ? 'Recipe' : 'Recipes'}, icon('chevl'), h('span', null, site ? 'Drafts' : E.id ? 'Recipe' : 'Recipes')),
h('div', {class: 'ttl'}, h('h1', {class: 'h1', tabindex: -1, 'data-k': 'ttl', title: 'The name is edited under Recipe', on: {click: () => root.querySelector('[data-k="name"]')?.focus()}}, title), h('p', {class: 'sub'}, sub)),
h('div', {class: 'transport', role: 'group', 'aria-label': 'Play the plan as the panel’s guide follows it'},
ib('back', () => E.setT(0), {k: 't-start', aria: 'Back to the start'}),
h('button', {type: 'button', class: ['play', E.playing && 'on'], 'data-k': 't-play', 'data-play': 1, 'aria-label': E.playing ? 'Pause' : 'Play the plan', on: {click: () => E.play()}}, icon(E.playing ? 'pause' : 'play')),
ib('fwd', () => E.setT(endT()), {k: 't-end', aria: 'Jump to the finish'}),
h('span', {class: 'tc'}, h('b', {'data-tc': 1}, tLabel(E.t)), h('span', null, '/'), h('span', null, tLabel(endT()))),
h('button', {type: 'button', class: 'speed', 'data-k': 'speed', 'aria-label': `Playback speed ${SPEEDS[E.speed]}×. Press to change.`, on: {click: () => { E.speed = (E.speed + 1) % SPEEDS.length; E.render() }}}, `${SPEEDS[E.speed]}×`)),
h('div', {class: 'acts'},
ib('undo', E.undoIt, {dis: !E.undo.length, k: 'undo', aria: 'Undo (Ctrl+Z)'}), ib('redo', E.redoIt, {dis: !E.redo.length, k: 'redo', aria: 'Redo (Ctrl+Shift+Z)'}),
h('button', {type: 'button', class: 'btn g diffb', 'data-k': 'diff', disabled: !n, title: 'What changed', on: {click: () => { E.opener = 'diff'; E.dialog = 'diff'; E.render() }}},
icon('list'), h('span', {class: 'lbt'}, 'What changed'), h('span', {class: 'lbs', 'aria-hidden': 'true'}, 'Changes'), n ? h('span', {class: 'badge', 'aria-hidden': 'true'}, String(n)) : null, n ? h('span', {class: 'sr'}, `, ${n} ${n === 1 ? 'change' : 'changes'}`) : null),
h('span', {class: 'vr', 'aria-hidden': 'true'}),
site ? h('button', {type: 'button', class: 'btn s tbsend', 'data-k': 'tb-send', title: 'Open on my panel', on: {click: () => { E.tab = 'send'; E.render(); root.querySelector('[data-k="topanel"]')?.focus() }}}, icon('panel'), h('span', {class: 'lbt'}, 'Open on my panel'), h('span', {class: 'lbs', 'aria-hidden': 'true'}, 'Send')) : null,
btn(site ? 'Save draft' : 'Save', save, {cls: 'p', dis: !!E.busy || (!dirty && E.id), k: 'save', busy: E.busy === 'save'}),
site ? null : btn('Brew this', brew, {cls: 's', dis: !!E.busy || dirty || !E.id || E.mode === 'site', k: 'brew', busy: E.busy === 'brew', aria: dirty || !E.id ? 'Brew this (save first)' : 'Brew this'})));
}
function notices() {
return E.notes.length ? h('div', {class: 'notes'}, E.notes.map((n, i) => h('div', {class: ['banner', n.kind], role: n.kind === 'bad' ? 'alert' : 'status'},
icon(n.kind === 'good' ? 'check' : 'info'), h('span', {class: 'grow'}, n.text),
n.kind === 'info' && !n.keep ? null : btn('Dismiss', () => { E.notes.splice(i, 1); E.render() }, {cls: 'g sm', k: 'nd' + i, aria: 'Dismiss this message'})))) : null;
}
function timelinePanel(errs) {
const r = E.draft, st = r.steps, lap = overlaps(st), ph = phone(), v = validatePour(r), quiet = v.length && v[0].field === 'name' && !r.name.trim() && !E.tried && !E.nameSeen;
const add = kind => { const why = edit('ins' + Math.random(), () => insert(r, E.sel, kind)); if (why) { E.notes.push({kind: 'bad', text: why}); E.render() } else { E.sel = Math.min(E.sel + 1, r.steps.length - 1); E.tab = 'step'; E.render() } };
const full = st.length >= MAX_STEPS;
const pal = h('div', {class: 'add', role: 'toolbar', 'aria-label': 'Add a step after the selected one'}, h('span', {class: 'al', 'aria-hidden': 'true'}, 'Add'),
PALETTE.map((k, j) => h('button', {type: 'button', class: ['ak', 'f-' + fam(k)], tabindex: j ? -1 : 0, disabled: full, 'data-k': 'add-' + k, 'aria-label': `Add ${KINDS[k]}`, title: KINDS[k],
on: {click: () => add(k), keydown: e => rove(e, '.ak')}}, icon(k))),
h('details', {class: 'more'}, h('summary', {'aria-label': 'More step kinds', title: 'More step kinds'}, '···'),
h('div', {class: 'menu'}, MORE.map(k => h('button', {type: 'button', class: 'f-' + fam(k), disabled: full, 'data-k': 'add-' + k, on: {click: () => add(k)}}, icon(k), KINDS[k])))));
const sw = (k, label, on, set) => h('label', {class: 'toggle'}, h('input', {type: 'checkbox', role: 'switch', 'data-k': k, checked: on, on: {change: e => { set(e.target.checked); E.render() }}}), h('i', {'aria-hidden': 'true'}), label);
const vw = (k, dk, ic, t) => h('button', {type: 'button', 'aria-pressed': String(E.view === k), 'data-k': dk, 'aria-label': t, title: t, on: {click: () => { E.view = k; E.render() }}}, icon(ic), h('span', {class: 'vwt'}, t));
const view = h('div', {class: 'seg vw', role: 'group', 'aria-label': 'Show the plan as'}, vw('tl', 'vw-tl', 'wave', 'Timeline'), vw('rail', 'vw-rail', 'list', 'Steps'), vw('tbl', 'tbl', 'table', 'Table'));
const zoomed = ph && E.zoom && E.view === 'tl', sp = span(r);
const mm = zoomed ? h('div', {class: 'mmap', role: 'slider', tabindex: 0, 'data-k': 'mmap', 'aria-label': 'The whole plan: move the playhead', 'aria-valuemin': 0, 'aria-valuemax': sp, 'aria-valuenow': Math.round(E.t), 'aria-valuetext': tLabel(E.t),
on: {pointerdown: e => { const b = e.currentTarget.getBoundingClientRect(), at = ev => E.setT((ev.clientX - b.left) / b.width * sp); if (E.playing) E.play(); at(e);
const mv = ev => at(ev), up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up) }; addEventListener('pointermove', mv); addEventListener('pointerup', up) },
keydown: e => { const d = {ArrowLeft: -5, ArrowRight: 5}[e.key]; if (d) { e.preventDefault(); E.setT(E.t + d) } }}}, mini(r, 360, 44), h('i', {class: 'mmw'})) : null;
const body = E.view === 'tbl' ? planTable(E) : E.view === 'rail' ? planRail(E)
: zoomed ? h('div', {class: 'zoomwrap'}, h('div', {class: 'tlscroll', on: {scroll: e => { E.sx = e.currentTarget.scrollLeft; minimap() }}}, h('div', {class: 'plotbox'})))
: h('div', {class: 'plotbox'});
return h('section', {class: 'panel tlp', 'aria-labelledby': 'sq-tl-h'},
h('div', {class: 'tlbar'}, h('div', {class: 'tlh'}, h('h2', {id: 'sq-tl-h'}, 'Timeline'), h('span', {class: 'meta'}, `${st.length} of ${MAX_STEPS} steps`)), pal, h('span', {class: 'sp'}),
sw('ripple', 'Shift later steps', E.ripple, x => { E.ripple = x }), sw('snap', 'Snap 5 s', E.snap, x => { E.snap = x }), view,
ph && E.view === 'tl' ? h('button', {type: 'button', class: 'btn g sm zb', 'data-k': 'zoom', 'aria-pressed': String(!!E.zoom), on: {click: () => { E.zoom = !E.zoom; E.render() }}}, icon(E.zoom ? 'fit' : 'zoom'), E.zoom ? 'Fit' : 'Zoom') : null),
mm, h('div', {class: ['tlwrap', 'v-' + E.view]}, body),
h('div', {class: 'tlfoot'},
h('span', {class: ['ok', v.length && (quiet ? 'todo' : 'bad')]}, icon(quiet ? 'info' : v.length ? 'x' : 'check'), quiet ? 'Name the recipe to save it' : v.length ? v[0].text : 'The panel would accept this recipe'),
lap.length ? h('span', {class: 'warnline'}, `Steps ${lap.map(x => `${x + 1} and ${x + 2}`).join(', ')} overlap in time. The panel accepts it; drag the later one to tidy the plan.`) : null,
errs.steps ? h('span', {class: 'err'}, errs.steps) : null,
h('span', {class: 'sp'}),
h('span', {class: 'keys', 'aria-hidden': 'true'}, h('kbd', null, 'Space'), ' play ', h('kbd', null, '←'), h('kbd', null, '→'), ' 1 s ', h('kbd', null, '↑'), h('kbd', null, '↓'), ' 1 g ',
h('span', {class: 'dim'}, 'Shift for 5 s or 10 g'), h('kbd', null, 'Enter'), ' edit ', h('kbd', null, 'Del'), ' remove ', h('kbd', null, 'Ctrl'), h('kbd', null, 'Z'), ' undo')));
}
function readoutPanel() {
const ph = phone();
return h('section', {class: ['panel', 'monp', ph && E.monMin && 'min', ph && !site && 'wplay'], 'aria-label': 'What the panel shows at the playhead'},
ph && !site ? h('button', {type: 'button', class: ['play', E.playing && 'on'], 'data-k': 'r-play', 'data-play': 1, 'aria-label': E.playing ? 'Pause' : 'Play the plan', on: {click: () => E.play()}}, icon(E.playing ? 'pause' : 'play')) : null,
ph ? h('button', {type: 'button', class: 'btn g sm monx', 'data-k': 'monx', 'aria-expanded': String(!E.monMin), on: {click: () => { E.monMin = !E.monMin; E.render() }}}, icon(E.monMin ? 'down' : 'up'), E.monMin ? 'Full readout' : 'Smaller') : null,
h('div', {class: 'monwrap'}, monitor(E.draft, E.hoverT ?? E.t, {more: 1, cap: false, compact: compactMon(), moreLine: false})),
h('p', {class: 'sqro', 'aria-live': 'polite'}, E.readoutText || readoutFor(E.draft, Math.min(E.sel, E.draft.steps.length - 1))));
}
function recipePanel(errs) {
const r = E.draft, bp = bypassOf(r.steps), ratio = r.dose > 0 ? r.water / r.dose : null, lkd = E.lk || ['dose', 'water'];
const lk = k => v => { E.lk = link(r, E.lk, k, v) };
const tile = (k, label, get, unit, o) => {
const err = errFor(k, errs), c = numCore(k, label, get, lk(k), {err, ...o, cls: 'tin'}), set = lkd.includes(k);
return h('div', {class: ['tile', set ? 'isset' : 'derived', err && 'bad']},
h('label', {class: 'tl-l', for: 'sq-' + errId(k)}, label, h('i', {class: 'tag'}, set ? 'set' : 'calculated')),
h('div', {class: 'tv'}, k === 'ratio' ? h('em', {class: 'pre'}, '1:') : null, c.input, unit ? h('em', null, unit) : null),
h('div', {class: 'nud'}, c.dn(false), c.up(false)), note(k, err));
};
const mt = (k, label, ic, get, set, o) => {
const err = errFor(k, errs), c = numCore(k, label, get, set, {err, ...o, cls: 'tin'});
return h('div', {class: ['mt', err && 'bad']}, h('label', {class: 'tl-l', for: 'sq-' + errId(k)}, ic ? icon(ic) : null, label),
h('div', {class: 'tv'}, c.input, h('em', null, o.unit)), note(k, err, o.hint));
};
return h('section', {class: 'panel rec', 'aria-labelledby': 'sq-rec-h'},
h('div', {class: 'idrow'}, h('div', {class: 'ph-h'}, h('h2', {id: 'sq-rec-h'}, 'Recipe')),
textInput('name', 'Name', () => r.name, v => { r.name = v }, 47, {err: errFor('name', errs), cls: 'nm', placeholder: 'Name the recipe'}),
textInput('author', 'Author', () => r.author, v => { r.author = v }, 39, {err: errFor('author', errs)}),
select('method', ['Brewer', brewerPic(r.method, 18)], r.method, METHODS.map((m, i) => [i, m]), v => { r.method = +v }, {err: errFor('method', errs)})),
h('div', {class: 'calc', role: 'group', 'aria-label': 'Dose, water and ratio: the last two you change set the third'},
tile('dose', 'Dose', () => r.dose, 'g', {step: 0.5, big: 5}), h('span', {class: 'lk', 'aria-hidden': 'true'}),
tile('water', 'Water', () => r.water, 'g', {step: 5, big: 50, dec: 1}), h('span', {class: 'lk', 'aria-hidden': 'true'}),
tile('ratio', 'Ratio', () => ratio, '', {step: 0.1, big: 1, dec: 1}),
h('div', {class: 'scale'}, h('span', {class: 'tl-l', id: 'sq-scale'}, 'Scale'), h('div', {class: 'seg', role: 'group', 'aria-labelledby': 'sq-scale'},
[[0.5, '½×'], [1, '1×'], [1.5, '1½×'], [2, '2×']].map(([f, t]) => h('button', {type: 'button', 'data-k': 'sc' + f, 'aria-pressed': String(f === 1), 'aria-label': f === 1 ? '1×: as it is' : `${t}: scale the recipe by ${f}`,
on: {click: () => { if (f !== 1) edit('sc' + Math.random(), () => scaleAll(r, f)) }}}, t))))),
h('p', {class: 'hint calch'}, `Two values set the third. ${bp > 0 ? `${g1(r.water - bp)} g goes through the coffee and ${g1(bp)} g is added after.` : 'Changing the water scales every pour.'}`),
h('div', {class: 'minis'},
mt('temperature', 'Temperature', 'therm', () => r.temperature, v => { r.temperature = v }, {unit: '°C', step: 1, dec: 1}),
mt('grind', 'Grind', 'grind', () => r.grind, v => { r.grind = v }, {unit: 'µm', step: 10, big: 50, dec: 0, hint: 'Set by hand'}),
mt('grinder.rpm', 'Burr speed', null, () => r.grinder.rpm, v => { r.grinder.rpm = v }, {unit: 'rpm', blank: 'null', step: 50, dec: 0, hint: '500–1500 rpm'}),
mt('grinder.feeder', 'Feeder', null, () => r.grinder.feeder, v => { r.grinder.feeder = v }, {unit: 'rpm', blank: 'null', step: 5, dec: 0, hint: '10–65 rpm'}),
mt('bypass', 'Bypass', null, () => bp, v => { const why = setBypass(r, v || 0); if (why) E.server.bypass = why }, {unit: 'g', blank: '0', step: 5, hint: 'Adds a Dilute step'}),
site ? null : select('grinder.preset', 'Grinder preset', r.grinder.preset ?? '', [['', 'Keep current'], ['-1', 'No preset'], ...Array.from({length: 10}, (_, j) => [j, `Slot ${j + 1}`])],
v => { r.grinder.preset = v === '' ? null : +v }, {err: errFor('grinder.preset', errs), cls: 'mt sel'})));
}
function stepPane(errs) {
const r = E.draft, st = r.steps, i = Math.min(E.sel, st.length - 1), s0 = st[i], p = `steps[${i}].`, cum = cumulative(st), a = aim(st, i), f = fam(s0.kind);
const before = i ? cum[i - 1] : 0, add = isWater(s0.kind) ? s0.to - before : 0;
const kinds = h('div', {class: 'kgrid', role: 'radiogroup', 'aria-label': 'Kind'}, KINDS.map((t, j) => h('button', {type: 'button', role: 'radio', class: 'f-' + fam(j), 'aria-checked': String(j === s0.kind),
tabindex: j === s0.kind ? 0 : -1, 'data-k': 'kind-' + j,
on: {click: () => edit('kind' + Math.random(), () => { s0.kind = j; if (isWater(j) && s0.to < before) s0.to = before }), keydown: e => {
const d = {ArrowRight: 1, ArrowLeft: -1, ArrowDown: 5, ArrowUp: -5}[e.key]; if (!d) return; e.preventDefault();
const n = (j + d + KINDS.length) % KINDS.length; edit('kind' + Math.random(), () => { s0.kind = n; if (isWater(n) && s0.to < before) s0.to = before }); root.querySelector(`[data-k="kind-${n}"]`)?.focus() }}}, icon(j), t)));
const tot = Math.max(1, r.water);
return h('div', {class: 'pane step', role: 'group', 'aria-labelledby': 'sq-step-h'},
h('div', {class: 'sh'}, h('span', {class: ['kbadge', 'f-' + f]}, icon(s0.kind)),
h('div', {class: 'sht'}, h('div', {class: 'sno'}, `Step ${i + 1} of ${st.length} · ${tLabel(s0.at)}–${tLabel(endOf(s0))}`), h('h3', {class: 'sttl', id: 'sq-step-h'}, stepTitle(s0))),
h('div', {class: 'navs'}, ib('chevl', () => { E.sel = Math.max(0, i - 1); E.render() }, {dis: !i, k: 'sprev', aria: 'Previous step'}),
ib('chev', () => { E.sel = Math.min(st.length - 1, i + 1); E.render() }, {dis: i === st.length - 1, k: 'snext', aria: 'Next step'}))),
h('div', {class: 'fld'}, h('span', {class: 'lbl'}, 'Kind'), kinds, note(p + 'kind', errFor(p + 'kind', errs))),
h('div', {class: 'g2'},
numInput(p + 'at', 'Start', () => s0.at, v => setStart(r, i, v), {err: errFor(p + 'at', errs), stepper: true, step: E.snap ? 5 : 1, big: 15, min: 0, dec: 0, time: true, hint: `starts at ${tLabel(s0.at)}`}),
numInput(p + 'duration', 'Duration', () => s0.duration, v => setEnd(r, i, s0.at + Math.max(0, v), E.ripple), {err: errFor(p + 'duration', errs), stepper: true, step: E.snap ? 5 : 1, big: 15, min: 0, dec: 0, time: true, hint: `ends ${tLabel(endOf(s0))}`})),
isWater(s0.kind) ? h('div', {class: 'wto'},
numInput(p + 'to', s0.kind === DILUTE ? 'Water to (with bypass)' : 'Water to', () => s0.to, v => setTo(r, i, v), {err: errFor(p + 'to', errs), unit: 'g', stepper: true, big: 10,
extra: h('span', {class: 'cnt'}, `of ${g1(r.water)} g`)}),
h('div', {class: 'wbar', 'aria-hidden': 'true'}, h('i', {class: 'a', style: `width:${(before / tot * 100).toFixed(1)}%`}), h('i', {class: 'b', style: `left:${(before / tot * 100).toFixed(1)}%;width:${(Math.max(0, add) / tot * 100).toFixed(1)}%`})),
h('p', {class: 'hint'}, `Pours ${g1(add)} g${a != null ? ` · aim ${g1(a)} g/s` : ''} · ${g1(before)} g before it`))
: h('p', {class: 'hint nowater'}, 'No water in this step.'),
h('div', {class: 'fld'}, h('span', {class: 'lbl', id: 'sq-adv'}, 'Advance'), seg('Advance', s0.advance || 0, ADVANCE.map((t, j) => [j, t]), v => { s0.advance = v }, 'adv'),
h('p', {class: 'hint'}, advHint(s0.advance))),
textInput(p + 'instruction', 'Instruction', () => s0.instruction, v => { s0.instruction = v }, 63, {err: errFor(p + 'instruction', errs), placeholder: 'Shown on the panel during this step'}),
h('div', {class: 'acts5'},
h('button', {type: 'button', 'data-k': 'up', disabled: !i, on: {click: () => edit('mv' + Math.random(), () => { move(r, i, i - 1); E.sel = i - 1 })}}, icon('up'), 'Earlier'),
h('button', {type: 'button', 'data-k': 'down', disabled: i === st.length - 1, on: {click: () => edit('mv' + Math.random(), () => { move(r, i, i + 1); E.sel = i + 1 })}}, icon('down'), 'Later'),
h('button', {type: 'button', 'data-k': 'ins', disabled: st.length >= MAX_STEPS, on: {click: () => { const why = edit('ins' + Math.random(), () => insert(r, i, 0)); if (!why) E.sel = i + 1; else E.notes.push({kind: 'bad', text: why}); E.render() }}}, icon('plus'), 'Insert'),
h('button', {type: 'button', 'data-k': 'dupl', disabled: st.length >= MAX_STEPS, on: {click: () => { const why = edit('dup' + Math.random(), () => duplicate(r, i)); if (!why) E.sel = i + 1; E.render() }}}, icon('dup'), 'Duplicate'),
h('button', {type: 'button', class: 'd', 'data-k': 'rm', disabled: st.length < 2, on: {click: () => { edit('rm' + Math.random(), () => remove(r, i)); E.sel = Math.max(0, Math.min(i, r.steps.length - 1)); E.render() }}}, icon('trash'), 'Remove')),
h('p', {class: 'meta'}, `${st.length} of ${MAX_STEPS} steps. Drag a step on the timeline to move it, its edges to change its start or end, the dot above it for water.`));
}
function finishPane(errs) {
const r = E.draft, e = r.end, sp = span(r), st = r.steps, lastE = Math.max(0, ...st.map(endOf)), li = st.reduce((a0, s0, i) => endOf(s0) >= endOf(st[a0]) ? i : a0, 0);
const lo = Math.min(lastE, e.max ? e.min : lastE, e.target || lastE), hi = Math.max(lastE, e.max || 0, e.target || 0), pad = Math.max(15, (hi - lo) * 0.45);
const [z0, z1] = E.fz || [Math.max(0, Math.floor((lo - pad) / 5) * 5), Math.ceil((hi + pad) / 5) * 5], zw = Math.max(5, z1 - z0);
const pc = t => `${Math.max(0, Math.min(100, (t - z0) / zw * 100)).toFixed(2)}%`, ps = t => `${Math.max(0, Math.min(100, t / sp * 100)).toFixed(2)}%`;
const tf = (k, label, get, set, hint) => numInput(k, label, get, set, {err: k === 'end.target' ? errFor('end', errs) : '', stepper: true, step: 5, big: 15, min: 0, dec: 0, time: true, blank: '0', empty: 'None', hint});
const grip = (which, label) => h('button', {type: 'button', class: ['fg', 'fg-' + which], role: 'slider', 'data-k': 'fw-' + which, 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': 65535,
'aria-valuenow': e[which], 'aria-valuetext': tLabel(e[which]), style: `left:${pc(e[which])}`,
on: {pointerdown: ev => {
if (ev.button > 0) return;
ev.preventDefault();
const tr = ev.currentTarget.parentNode.getBoundingClientRect(), key = 'fw' + which + Math.random();
E.fz = [z0, z1];
const at = x => { const t = z0 + (x - tr.left) / tr.width * zw; edit(key, () => winSet(r, which, E.snap ? Math.round(t / 5) * 5 : t)); root.querySelector(`[data-k="fw-${which}"]`)?.focus({preventScroll: true}) };
const mv = m => at(m.clientX), up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); E.fz = null; E.render() };
addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}, keydown: ev => { const d = {ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1}[ev.key]; if (!d) return; ev.preventDefault();
edit('fwk' + which, () => winSet(r, which, e[which] + d * (ev.shiftKey ? 5 : 1))); root.querySelector(`[data-k="fw-${which}"]`)?.focus() }}},
which === 'target' ? h('i', {class: 'dia'}) : h('i', {class: 'bar2'}), h('span', {class: 'fgl'}, tLabel(e[which])));
const every = [5, 10, 15, 30, 60, 120, 300].find(v => zw / v <= 8) || 600, marks = [];
for (let t = Math.ceil(z0 / every) * every; t <= z1; t += every) marks.push(h('i', {class: 'ftm', style: `left:${pc(t)}`}));
const gl = e.max ? [(e.min - z0) / zw, (e.max - z0) / zw] : [], near = f => gl.some(g => Math.abs(g - f) < 0.2);
const ends = [near(0) ? null : h('span', {class: 'fend l'}, tLabel(z0)), near(1) ? null : h('span', {class: 'fend r'}, tLabel(z1))];
const after = e.target - lastE;
return h('div', {class: 'pane finp'},
h('div', {class: 'fld'}, h('span', {class: 'lbl'}, 'The brew ends'), seg('The brew ends', e.mode, [[1, 'After the last step'], [0, 'On lift or removal']], v => { e.mode = v }, 'endm'),
h('p', {class: 'hint'}, e.mode ? 'The brew is over when the last step is done.' : 'The brew is over when the brewer is lifted off or removed.')),
h('div', {class: 'finvis'},
h('div', {class: 'fmini', 'aria-hidden': 'true'}, mini(r, 340, 96), h('i', {class: 'fzb', style: `left:${ps(z0)};width:${ps(z1 - z0)}`})),
h('i', {class: 'ffun', 'aria-hidden': 'true', style: `clip-path:polygon(${ps(z0)} 0,${ps(z1)} 0,100% 100%,0 100%)`}),
h('div', {class: 'ftrack', role: 'group', 'aria-label': e.max ? `Finish window ${tLabel(e.min)} to ${tLabel(e.max)}${e.target ? `, target ${tLabel(e.target)}` : ''}` : e.target ? `Finish target ${tLabel(e.target)}` : 'No finish window'},
h('i', {class: 'fbase'}), marks, h('span', {class: 'fends', 'aria-hidden': 'true'}, ends), h('i', {class: 'fpre', style: `width:${pc(lastE)}`}), h('i', {class: 'flast', style: `left:${pc(lastE)}`, title: 'The last step ends'}),
e.max ? h('b', {class: 'fw', style: `left:${pc(e.min)};width:calc(${pc(e.max)} - ${pc(e.min)})`}) : null,
e.max ? [grip('min', 'Finish window start'), grip('max', 'Finish window end')] : null, e.target ? grip('target', 'Finish target') : null),
h('div', {class: 'flegend', 'aria-hidden': 'true'}, h('span', null, h('i', {class: 'lg-pre'}), 'Steps'), h('span', null, h('i', {class: 'lg-last'}), 'Last step ends'), e.max ? h('span', null, h('i', {class: 'lg-win'}), 'Window') : null, e.target ? h('span', null, h('i', {class: 'lg-tgt'}), 'Target') : null)),
h('dl', {class: 'ffacts'}, [['Last step ends', tLabel(lastE), st.length ? `step ${li + 1}, ${KINDS[st[li].kind]}` : 'no steps'],
['Target', e.target ? tLabel(e.target) : 'None', !e.target ? 'not set' : after > 0 ? `last step + ${tLabel(after)}` : after < 0 ? `last step − ${tLabel(-after)}` : 'at the last step'],
['Window', e.max ? `${tLabel(e.min)}–${tLabel(e.max)}` : 'None', e.max ? `${tLabel(e.max - e.min)} long` : 'not set']].map(([k, v, x]) => h('div', null, h('dt', null, k), h('dd', null, v, h('small', null, x))))),
h('div', {class: 'g3'},
tf('end.target', 'Target', () => e.target, v => { e.target = v }, e.target ? 'aim' : 'none'),
tf('end.min', 'Window from', () => e.min, v => { e.min = v }, e.min ? 'earliest' : 'none'),
tf('end.max', 'Window to', () => e.max, v => { e.max = v }, e.max ? 'latest' : 'none')),
errFor('end', errs) ? null : h('p', {class: 'rule'}, icon('info'), e.max ? `The panel counts the brew as on time between ${tLabel(e.min)} and ${tLabel(e.max)}${e.target ? `, aiming for ${tLabel(e.target)}` : ''}.` : 'Without a window the panel only notes the time it took.'),
h('p', {class: 'hint'}, 'Drag the window’s edges and the diamond here or on the Finish track, or clear both bounds to remove the window.'));
}
function fresh(b) {
if (!b || !/^\d{4}-\d\d-\d\d$/.test(b.roastDate || '')) return null;
const [y, m, d] = b.roastDate.split('-').map(Number), n = new Date(), roast = Date.UTC(y, m - 1, d) / 864e5, today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5;
const end = b.state === 1 && b.frozenOn > 0 ? b.frozenOn : today, age = Math.round(end - roast) - (b.pausedDays > 0 ? b.pausedDays : 0);
return {age, w: {dark: [3, 42, 70], medium: [5, 35, 56]}[b.roast] || [7, 28, 42]};
}
function coffeePane() {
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
return h('section', {class: 'pane', 'aria-labelledby': 'sq-coffee-h'}, h('h2', {id: 'sq-coffee-h', class: 'ph2'}, 'Coffee'),
beans === null ? h('p', {class: 'meta'}, 'The panel’s coffees could not be read. The link stays as it is.')
: h('div', {class: 'radios', role: 'radiogroup', 'aria-label': 'Coffee for this recipe'}, opts.map(([v, t, sub], j) => h('label', {class: ['opt', same(v, r.coffee) && 'on']},
h('input', {type: 'radio', name: 'sq-coffee', 'data-k': 'cof' + j, checked: same(v, r.coffee), on: {change: () => edit('cof' + Math.random(), () => { r.coffee = v })}}),
h('span', null, h('span', {class: 't'}, t), sub ? h('span', {class: 's'}, sub) : null)))),
ageLine, strip, hop);
}
function aboutPane() {
const f = E.about, st = aboutNow(), errs = {}, kind = E.kind;
for (const e of st.errors) errs[e.field] ||= aboutMessage(e);
for (const [k, v] of Object.entries(E.server)) if (k.startsWith('aboutV1')) errs[k] ||= v;
const n = st.canon && st.canon !== 'null' ? utf8Len(st.canon) : st.block ? utf8Len(JSON.stringify(st.block)) : 0, max = ABOUT_DATA.limits.aboutMax;
const P = k => 'aboutV1.' + k;
const t = (k, label, get, set, mx, o = {}) => textInput(P(k), label, get, set, mx, {err: errs[P(k)], ...o});
const nInt = (k, label, get, set, unit) => numInput(P(k), label, () => get() === '' ? null : get(), v => set(v == null || v === 0 && E.raw[P(k)]?.trim() === '' ? '' : v), {err: errs[P(k)], unit, blank: 'null', dec: 0, empty: 'Not given'});
const pair = (k, label, scale, unit, dec) => {
const p = f[k], show = v => v === '' || v == null ? null : typeof v === 'number' ? v / scale : v;
const setI = j => v => { p[j] = v == null ? '' : Number.isFinite(v) ? Math.round(v * scale) : v };
return h('div', {class: 'pair', role: 'group', 'aria-label': label},
numInput(P(k) + '[0]', `${label} from`, () => show(p[0]), setI(0), {err: errs[P(k) + '[0]'] || errs[P(k)], unit, blank: 'null', dec, step: 1 / scale, empty: 'from', srl: true}),
h('span', {'aria-hidden': 'true'}, '–'),
numInput(P(k) + '[1]', `${label} to`, () => show(p[1]), setI(1), {err: errs[P(k) + '[1]'], unit, blank: 'null', dec, step: 1 / scale, empty: 'to', srl: true}));
};
const has = (...ks) => ks.some(k => { const v = f[k]; return Array.isArray(v) ? v.some(x => x !== '' && x != null && (typeof x !== 'object' || Object.values(x).some(y => y))) : v && typeof v === 'object' ? Object.values(v).some(x => x !== '') : v !== '' && v != null });
const errIn = pre => Object.keys(errs).some(k => k.startsWith(P(pre)));
const tileOf = (key, label, summary, body, filled) => h('details', {class: ['fs', filled && 'filled'], open: (filled && !E.shut.has(key)) || E.open.has(key) || errIn(key) ? true : null, 'data-k': 'ab-' + key,
on: {toggle: e => { if (e.target.open) { E.open.add(key); E.shut.delete(key) } else { E.open.delete(key); E.shut.add(key) } shade() }}},
h('summary', null, icon('plus', 'ipl'), icon('chev', 'ich'), h('span', {class: 'stt'}, label), h('span', {class: 'meta'}, summary)), h('div', {class: 'fsb'}, body));
const fl = h('div', {class: 'fld'}, h('span', {class: 'lbl', id: 'sq-flav'}, 'Flavour', h('span', {class: 'cnt'}, `${f.flavour.length} of 6`)),
f.flavour.length ? h('div', {class: 'chips', role: 'list', 'aria-labelledby': 'sq-flav'}, f.flavour.map((x, i) => h('span', {class: ['chip', errs[P(`flavour[${i}]`)] && 'bad'], role: 'listitem'}, x,
h('button', {type: 'button', class: 'x', 'data-k': 'flx' + i, 'aria-label': `Remove ${x}`, on: {click: () => edit('fl' + Math.random(), () => f.flavour.splice(i, 1))}}, '×')))) : null,
f.flavour.length < 6 ? h('div', {class: 'inu'}, h('input', {class: 'in', id: 'sq-flin', 'data-k': 'flin', type: 'text', placeholder: 'Add a note, then Enter', 'aria-label': 'Add a flavour note',
on: {keydown: e => { if (e.key === 'Enter') { e.preventDefault(); const v = e.target.value.trim(); if (v) { edit('fl' + Math.random(), () => f.flavour.push(v)); const i = root.querySelector('[data-k="flin"]'); if (i) { i.value = ''; i.focus() } } } }}}),
btn([icon('plus'), 'Add'], () => { const i = root.querySelector('[data-k="flin"]'), v = i?.value.trim(); if (v) edit('fl' + Math.random(), () => f.flavour.push(v)) }, {cls: 's', k: 'fladd'})) : null,
Object.entries(errs).filter(([k]) => k.startsWith(P('flavour'))).map(([, m]) => h('p', {class: 'err'}, m)).slice(0, 1));
const range = (k, scale, unit) => { const p = f[k]; return p[0] === '' && p[1] === '' ? 'Not given' : `${p.map(v => v === '' || v == null ? '–' : g1(v / scale)).join('–')} ${unit}` };
const c = f.coffee, w = f.water;
return h('div', {class: 'pane about'},
site ? h('div', {class: 'note'}, icon('info'), h('span', null, 'A recipe links to a bag on your panel. Choose it there after you open this recipe on the panel; describe the coffee it was written for below.')) : null,
errs.aboutV1 ? h('p', {class: 'err', role: 'alert'}, errs.aboutV1) : null,
t('notes', 'Notes', () => f.notes, v => { f.notes = v }, 200, {area: true, placeholder: 'What this recipe is for, in a sentence or two'}),
fl,
h('div', {class: 'tiles'},
kind === 'pour' ? tileOf('filter', 'Filter', f.filter || 'Not given', t('filter', 'Filter', () => f.filter, v => { f.filter = v }, 23, {placeholder: 'e.g. Hario tabbed', srLabel: true}), has('filter')) : null,
kind === 'pour' ? tileOf('brewer', 'Brewer model', f.brewer || 'Not given', t('brewer', 'Brewer model', () => f.brewer, v => { f.brewer = v }, 23, {placeholder: 'e.g. V60 02 plastic', srLabel: true}), has('brewer')) : null,
tileOf('targetTds', 'Target strength', range('targetTds', 100, '% TDS'), pair('targetTds', 'Target TDS', 100, '%', 2), has('targetTds')),
tileOf('targetEy', 'Target extraction', range('targetEy', 10, '%'), pair('targetEy', 'Target extraction', 10, '%', 1), has('targetEy')),
tileOf('restDays', 'Rest days', range('restDays', 1, 'days'), pair('restDays', 'Rest', 1, 'days', 0), has('restDays')),
tileOf('difficulty', 'Difficulty', f.difficulty === '' ? 'Not given' : `${f.difficulty} of 3`, h('div', {class: 'fld'},
seg('Difficulty', f.difficulty === '' ? '' : f.difficulty, [['', 'Not given'], [1, '1'], [2, '2'], [3, '3']], v => { f.difficulty = v }, 'dif')), f.difficulty !== '')),
tileOf('coffee', 'Coffee it was written for', [c.name, c.roaster].filter(Boolean).join(' · ') || 'Not given', [
h('div', {class: 'g2'}, t('coffee.name', 'Name', () => c.name, v => { c.name = v }, 39), t('coffee.roaster', 'Roaster', () => c.roaster, v => { c.roaster = v }, 27),
t('coffee.origin', 'Origin', () => c.origin, v => { c.origin = v }, 27), t('coffee.process', 'Process', () => c.process, v => { c.process = v }, 63),
t('coffee.variety', 'Variety', () => c.variety, v => { c.variety = v }, 63),
select(P('coffee.roast'), 'Roast', c.roast, [['', 'Not given'], ...ENUMS.roast.map(x => [x, x[0].toUpperCase() + x.slice(1)])], v => { c.roast = v }, {err: errs[P('coffee.roast')]})),
h('p', {class: 'hint'}, 'Describes the coffee only. It never changes a bag on the panel.'),
!site && aboutBlock(f)?.coffee?.name ? btn('Add as a new coffee', addCoffee, {cls: 's sm', k: 'addcof'}) : null], has('coffee')),
tileOf('water', 'Water', [w.name, w.tds !== '' ? `${w.tds} mg/L` : ''].filter(Boolean).join(' · ') || 'Not given',
h('div', {class: 'g2'}, t('water.name', 'Name', () => w.name, v => { w.name = v }, 23, {placeholder: 'e.g. Third Wave light'}),
nInt('water.tds', 'TDS', () => w.tds, v => { w.tds = v }, 'mg/L'), nInt('water.gh', 'GH', () => w.gh, v => { w.gh = v }, 'mg/L'), nInt('water.kh', 'KH', () => w.kh, v => { w.kh = v }, 'mg/L')), has('water')),
tileOf('grinders', 'Other grinders', f.grinders.length ? `${f.grinders.length} of 3` : 'None', [
f.grinders.map((g, i) => h('div', {class: 'rowf'}, t(`grinders[${i}].name`, 'Grinder', () => g.name, v => { g.name = v }, 23), t(`grinders[${i}].setting`, 'Setting', () => g.setting, v => { g.setting = v }, 15),
btn('Remove', () => edit('gr' + Math.random(), () => f.grinders.splice(i, 1)), {cls: 'g sm', k: 'grx' + i, aria: `Remove grinder ${i + 1}`}))),
f.grinders.length < 3 ? btn('Add a grinder', () => { E.open.add('grinders'); edit('gr' + Math.random(), () => f.grinders.push({name: '', setting: ''})) }, {cls: 'g sm', k: 'gradd'}) : null,
h('p', {class: 'hint'}, 'Shown as text. Settings are never converted or sent to a grinder.'), errs[P('grinders')] ? h('p', {class: 'err'}, errs[P('grinders')]) : null], f.grinders.length > 0),
tileOf('adjust', 'When to adjust', f.adjust.length ? `${f.adjust.length} of 6 rules` : 'None', [
f.adjust.map((a, i) => h('div', {class: 'adj'},
h('div', {class: 'rowf'},
select(P(`adjust[${i}].if`), 'If', a.if || '', [['', 'Choose'], ...ENUMS.if.map(x => [x, IF_WORDS[x]])], v => { a.if = v }, {err: errs[P(`adjust[${i}].if`)] || errs[P(`adjust[${i}]`)]}),
select(P(`adjust[${i}].do`), 'Then', a.do || '', [['', 'Choose'], ...ENUMS.do.map(x => [x, DO_WORDS[x]])], v => { a.do = v }, {err: errs[P(`adjust[${i}].do`)]}),
btn('Remove', () => edit('ad' + Math.random(), () => f.adjust.splice(i, 1)), {cls: 'g sm', k: 'adx' + i, aria: `Remove rule ${i + 1}`})),
t(`adjust[${i}].note`, 'Note from the author', () => a.note || '', v => { a.note = v }, 63),
a.if && a.do ? h('p', {class: 'say'}, adjustRule(a)) : null)),
f.adjust.length < 6 ? btn('Add a rule', () => { E.open.add('adjust'); edit('ad' + Math.random(), () => f.adjust.push({if: '', do: '', note: ''})) }, {cls: 'g sm', k: 'adadd'}) : null,
h('p', {class: 'hint'}, 'The panel writes the advice from these choices; it never invents amounts.')], f.adjust.length > 0),
h('div', {class: 'bytes'}, h('span', {class: ['meta', n > max && 'over'], 'aria-live': 'polite'}, n > max ? `The notes are ${(n - max).toLocaleString('en')} bytes over what the panel keeps` : `Room on the panel for these notes: ${(max - n).toLocaleString('en')} of ${max.toLocaleString('en')} bytes left`),
h('span', {class: 'wbar', 'aria-hidden': 'true'}, h('i', {class: 'b', style: `left:0;width:${Math.min(100, n / max * 100).toFixed(1)}%`}))));
}
function sendPane() {
const r = E.draft, a = aboutBlock(E.about), aboutBad = aboutNow().errors.length > 0, bp = bypassOf(r.steps), host = (() => { try { return localStorage.getItem(HOST_KEY) || 'sipquel.local' } catch (e) { return 'sipquel.local' } })();
const ratio = r.dose > 0 ? r.water / r.dose : null, bad = validatePour(r);
const card = h('div', {class: 'ccard cmc'}, h('div', {class: 'cv'}, mini(r, 320, 100)),
h('div', {class: 'cb'}, h('div', {class: 't'}, r.name.trim() || 'Untitled recipe'), h('div', {class: 's'}, [METHODS[r.method], r.author.trim() && (/^after /i.test(r.author.trim()) ? '' : 'by ') + r.author.trim()].filter(Boolean).join(' · ')),
h('div', {class: 'nums'}, `${g1(r.dose)} g → ${g1(r.water - bp)} g${bp ? ` + ${g1(bp)} g bypass` : ''} · 1:${g1(ratio)} · ${g1(r.temperature)} °C · ${r.steps.length} steps`),
a?.notes ? h('p', {class: 'd'}, a.notes) : null, a?.flavour ? h('div', {class: 'chips'}, a.flavour.map(x => h('span', {class: 'chip'}, x))) : null,
a?.adjust ? h('ul', {class: 'say'}, a.adjust.filter(x => x.if && x.do).map(x => h('li', null, adjustRule(x), x.note ? h('span', {class: 'by'}, ` From the author: ${x.note}`) : null))) : null));
const acts = [];
if (site) {
const hv = E.hostTyped ?? host, ok = hostOk(hv);
acts.push(h('div', {class: 'fld'}, h('label', {for: 'sq-host'}, 'Panel address'), h('input', {class: 'in', id: 'sq-host', 'data-k': 'host', value: host, autocomplete: 'off', spellcheck: 'false',
'aria-describedby': 'sq-host-h', on: {input: e => { try { localStorage.setItem(HOST_KEY, e.target.value.trim().toLowerCase()) } catch (x) { /* kept for this page */ } E.hostTyped = e.target.value.trim().toLowerCase(); E.render() }}}),
h('p', {class: ok ? 'hint' : 'err', id: 'sq-host-h'}, ok ? 'If the browser warns that the panel is not secure, choose Continue: the panel serves http on your home network.' : 'Use a name ending in .local or the panel’s home-network address, such as 192.168.1.20.')),
h('button', {type: 'button', class: 'btn p big-send', 'data-k': 'topanel', disabled: !ok || !!bad.length || aboutBad, on: {click: () => site.toPanel(E, hv)}}, icon('panel'), 'Open on my panel'),
bad.length ? h('p', {class: 'err'}, `The panel would refuse this recipe: ${bad[0].text}`) : null,
btn([icon('copy'), 'Copy link'], () => site.copyLink(E, hv), {cls: 's sm', dis: !ok || aboutBad, k: 'copy'}),
aboutBad ? h('p', {class: 'err'}, 'Fix the About notes first: a link carries only notes the panel accepts.') : null,
h('p', {class: 'hint'}, 'Anyone with this link can read the recipe. Opening it on the panel only fills in a draft; nothing is saved until you press Save there.'));
} else if (E.id && E.mode === 'panel') acts.push(btn('Edit on sipquel.com', editOnSite, {cls: 's sm', dis: E.isDirty(), k: 'onsite', aria: E.isDirty() ? 'Edit on sipquel.com (save first)' : null}),
h('p', {class: 'hint'}, 'Opens this recipe on sipquel.com with a link back that can change only this recipe, from this browser, for 7 days.'));
return h('section', {class: 'pane send', 'aria-labelledby': 'sq-prev-h'}, h('h2', {id: 'sq-prev-h', class: 'ph2'}, site ? 'Preview and send' : 'Community preview'),
h('p', {class: 'meta'}, 'How the recipe reads in the community library. Sharing sends the recipe; the About notes join shared recipes in a later release.'), card, acts);
}
function inspector(errs) {
const tabs = [['step', 'Step'], ['finish', 'Finish'], site ? null : ['coffee', 'Coffee'], ['about', 'About'], ['send', site ? 'Send' : 'Share']].filter(Boolean);
if (!tabs.some(([k]) => k === E.tab)) E.tab = 'step';
const panes = {step: () => stepPane(errs), finish: () => finishPane(errs), coffee: () => coffeePane(), about: () => aboutPane(), send: () => sendPane()};
return h('div', {class: 'panel insp', role: 'group', 'aria-label': 'Inspector'},
h('div', {class: 'tabs', role: 'tablist', 'aria-label': 'Inspector'}, tabs.map(([k, t]) => h('button', {type: 'button', role: 'tab', id: 'sq-tab-' + k, 'data-k': 'tab-' + k, 'aria-selected': String(E.tab === k),
'aria-controls': 'sq-panel', tabindex: E.tab === k ? 0 : -1, class: errTab(k, errs) ? 'bad' : null, on: {click: () => { E.tab = k; E.render() }, keydown: e => tabKey(e, k, tabs.map(x => x[0]))}},
t, errTab(k, errs) ? h('span', {class: 'sr'}, ' (has a problem)') : null))),
h('div', {class: 'ipane', id: 'sq-panel', role: 'tabpanel', 'aria-labelledby': 'sq-tab-' + E.tab, on: {scroll: shade}}, panes[E.tab]()),
h('i', {class: 'shade', 'aria-hidden': 'true'}));
}
const errTab = (k, errs) => {
const keys = Object.keys(errs);
if (k === 'step') return keys.some(x => x.startsWith('steps'));
if (k === 'finish') return keys.includes('end');
if (k === 'coffee') return keys.includes('coffee');
if (k === 'about') return aboutNow().errors.length > 0;
return false;
};
function tabKey(e, k, order) {
const i = order.indexOf(k), d = {ArrowRight: 1, ArrowLeft: -1}[e.key];
if (!d) return;
e.preventDefault(); E.tab = order[(i + d + order.length) % order.length]; E.render();
root.querySelector(`[data-k="tab-${E.tab}"]`)?.focus();
}
function dialog() {
if (!E.dialog) return null;
const list = changes(), isNew = !E.id;
const d = h('dialog', {class: 'dlg drawer', 'aria-labelledby': 'sq-dlg-h', on: {cancel: e => { e.preventDefault(); closeDialog() }}},
h('div', {class: 'dh'}, h('h2', {id: 'sq-dlg-h'}, E.dialog === 'review' ? (isNew ? 'Save this new recipe?' : 'Save these changes?') : 'What changed'),
list.length ? h('span', {class: 'badge'}, String(list.length)) : null),
h('p', {class: 'meta'}, site ? (E.id ? 'Compared with the draft as last saved.' : E.base?.start === 'link' ? 'Compared with the recipe as it came from the panel.'
: E.base?.start === 'copy' ? 'Compared with the recipe it was copied from.' : 'Compared with the blank starting recipe.')
: isNew && !E.base?.fromLink && !E.from ? 'Compared with the panel’s starting point for a new recipe.' : 'Compared with the recipe as read from the panel.'),
list.length ? h('ul', {class: 'diff'}, list.map(x => { const p = diffParts(x); return h('li', null, p ? [h('span', {class: 'w'}, p[0], h('span', {class: 'cl'}, ':')), ' ', h('s', null, p[1]), h('span', {class: 'ar'}, ' → '), h('b', null, p[2])] : x) }))
: h('p', {class: 'none'}, E.dialog === 'review' ? (site && !E.id ? 'No edits yet. The draft is saved as it is.' : 'No edits yet.') : 'Nothing has changed.'),
h('div', {class: 'acts'}, btn(E.dialog === 'review' ? 'Keep editing' : 'Close', closeDialog, {cls: 's', k: 'dlgx'}),
E.dialog === 'review' ? btn(site ? 'Save draft' : isNew ? 'Save recipe' : 'Save', commit, {cls: 'p', k: 'dlgok'}) : null));
queueMicrotask(() => { if (d.isConnected && !d.open) { try { d.showModal() } catch (e) { d.setAttribute('open', '') } const b = d.querySelector('[data-k="dlgok"]') || d.querySelector('[data-k="dlgx"]'); if (b) b.focus() } });
return d;
}
function closeDialog() {
E.dialog = null; E.render();
const b = root.querySelector(`[data-k="${E.opener}"]:not([disabled])`) || root.querySelector('[data-k="ttl"]');
if (b) b.focus();
}
function phoneBar(n) {
const r = E.draft;
return h('div', {class: 'mbar'},
h('button', {type: 'button', class: ['play', E.playing && 'on'], 'data-k': 'm-play', 'data-play': 1, 'aria-label': E.playing ? 'Pause' : 'Play the plan', on: {click: () => E.play()}}, icon(E.playing ? 'pause' : 'play')),
h('span', {class: 'mtc'}, h('b', {'data-tc': 1}, tLabel(E.t)), h('span', {class: 'sr'}, ` of ${tLabel(endT())}`)),
h('span', {class: 'sum'}, `${g1(r.dose)} g · ${g1(r.water)} g · 1:${g1(r.dose > 0 ? r.water / r.dose : null)}`),
n ? h('button', {type: 'button', class: 'btn g sm', 'data-k': 'm-diff', on: {click: () => { E.opener = 'm-diff'; E.dialog = 'diff'; E.render() }}}, 'Changes', h('span', {class: 'badge'}, String(n))) : null,
site ? h('button', {type: 'button', class: 'btn s sm', 'data-k': 'm-send', on: {click: () => { E.tab = 'send'; E.render(); root.querySelector('.insp')?.scrollIntoView({block: 'start'}) }}}, icon('panel'), 'Send') : null);
}
E.render = () => {
if (E.dead || !el.isConnected) return;
lastW = el.clientWidth;
root.classList.toggle('night', night);
if (E.phase === 'loading') return swap(root, [h('div', {class: 'panel skel', 'aria-busy': 'true'}, h('p', {class: 'meta'}, 'Reading the recipe…')), live]);
if (E.phase === 'error') return swap(root, [h('div', {class: 'hdr bar'}, h('a', {class: 'crumb', href: site ? '#/' : '#/recipes/pour', 'aria-label': site ? 'Drafts' : 'Recipes'}, icon('chevl'), h('span', null, site ? 'Drafts' : 'Recipes')),
h('div', {class: 'ttl'}, h('h1', {class: 'h1', tabindex: -1}, E.code ? 'This link cannot be opened' : 'Recipe studio'))),
h('div', {class: 'notes'}, h('div', {class: 'banner bad', role: 'alert'}, icon('x'), h('span', {class: 'grow'}, E.msg))), live]);
if (E.phase !== 'ready') return;
const errs = recipeErrors(), ph = phone();
if (E.draft.name.trim()) E.nameSeen = true;
if (errs.name && !E.draft.name.trim() && !E.tried && !E.nameSeen) delete errs.name;
for (const k of Object.keys(E.server)) if (!k.startsWith('aboutV1')) errs[k] ||= E.server[k];
E.fill = !!site && !ph && (el.clientWidth || 0) > 1240 && innerHeight >= 940;
root.classList.toggle('fill', E.fill);
root.classList.toggle('phone', ph);
root.classList.toggle('hosted', !site);
const dirty = E.isDirty(), n = changes().length, fa = document.activeElement, fk = fa && root.contains(fa) ? fa.getAttribute('data-k') : null;
swap(root, [h('div', {class: 'ed'}, toolbar(dirty, n), notices(),
h('div', {class: 'ws'}, h('div', {class: 'main'}, timelinePanel(errs), h('div', {class: 'upper'}, readoutPanel(), recipePanel(errs))), inspector(errs))),
ph && site ? phoneBar(n) : null, dialog(), E.toastEl, live].filter(Boolean));
fit();
E.paintPlan();
if (E.refocus && !E.busy && !E.dialog) {
E.refocus = false;
const a = document.activeElement;
if (!a || a === document.body || !root.contains(a)) (root.querySelector('[data-k="save"]:not([disabled])') || root.querySelector('[data-k="ttl"]'))?.focus();
}
if (fk && !root.contains(document.activeElement)) root.querySelector(`[data-k="${CSS.escape(fk)}"]`)?.focus({preventScroll: true});
markDirty();
};
function shade() {
const p = root.querySelector('.ipane'), i = root.querySelector('.insp');
if (p && i) i.classList.toggle('more', getComputedStyle(p).overflowY !== 'visible' && p.scrollHeight - p.scrollTop - p.clientHeight > 6);
}
E.toast = (text, kind) => {
E.toastEl?.remove();
const t = E.toastEl = h('div', {class: ['toast', kind], role: kind === 'bad' ? 'alert' : 'status'}, icon(kind === 'bad' ? 'info' : 'check'), text);
root.append(t);
setTimeout(() => { t.classList.add('out'); setTimeout(() => { t.remove(); if (E.toastEl === t) E.toastEl = null }, 400) }, 3200);
};
function fit() {
const top = [...document.querySelectorAll('header')].find(x => !el.contains(x) && /sticky|fixed/.test(getComputedStyle(x).position));
root.style.setProperty('--sq-top', (top ? top.offsetHeight : 0) + 'px');
}
E.render();
load().catch(e => { console.error(e); fail('The studio could not open this recipe.') });
return E;
}
return {brewerPic, aboutForm, aboutBlock, fromServer, createEditor};
})();
// ---- site.js
const __site = (() => {
const {h, swap} = __dom;
const {saveBody, validatePour, KINDS, METHODS, bypassOf} = __recipe;
const {openLink, envelope, linkFor} = __handoff;
const {canonical, walkAbout} = __about;
const {createEditor, aboutBlock, aboutForm, brewerPic} = __editor;
const {timeline, playhead, monitor, mini, icon, fam, tLabel, finishAt, backdrops} = __plan;
const KEY = 'sq.studio.drafts', MAX = 20;
const FEATURE = ['v60-kasuya-46', 'v60-hoffmann-2cup', 'aeropress-hoffmann', 'frenchpress-hoffmann'];
const SUBMIT = '/recipes/submit';
const g1 = x => (Math.round((+x || 0) * 10) / 10).toLocaleString('en', {maximumFractionDigits: 1});
const list = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.n && x.recipe) : [] } catch (e) { return [] } };
const put = a => { try { localStorage.setItem(KEY, JSON.stringify(a.slice(0, MAX))); return true } catch (e) { return false } };
const TEMPLATE = () => ({name: '', author: '', method: 0, dose: 15, water: 250, temperature: 94, grind: 650, end: {mode: 0, target: 180, min: 165, max: 195},
grinder: {rpm: null, feeder: null, preset: null}, coffee: null,
steps: [{kind: 1, at: 0, duration: 10, to: 45, instruction: 'Wet all the grounds', advance: 0}, {kind: 0, at: 45, duration: 30, to: 150, instruction: '', advance: 0},
{kind: 0, at: 90, duration: 30, to: 250, instruction: '', advance: 0}]});
const BREWERS = ['v60', 'chemex', 'kalita', 'origami', 'april', 'stagg', 'melitta', 'aeropress', 'french', 'clever'];
const KEYS = ['pour', 'bloom', 'wait', 'swirl', 'stir', 'steep', 'press', 'remove', 'bypass', 'plunger_in', 'cap', 'skim', 'settle', 'flip', 'cool'];
function credit(c) {
const a = (c && c.author || '').trim();
if (!a) return '';
if (a === 'Sipquel') return 'A Sipquel recipe';
if (/^after /i.test(a)) return a;
return c.submittedById === 0 ? 'after ' + a : 'by ' + a;
}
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
let ed = null, community = null, stopHome = () => {}, here = location.hash;
const root = h('div', {class: 'sqs home'});
const go = () => {
if (ed) { ed.unmount(); ed = null }
stopHome();
here = location.hash;
const route = location.hash.replace(/^#\/?/, '');
el.dataset.view = !route || route === 'drafts' ? 'library' : 'editor';
if (!route || route === 'drafts') return home();
ed = createEditor(el, {mode: 'site', route, site: adapter});
};
const onHash = () => {
if (ed?.isDirty() && !confirm('Leave this draft without saving? Your changes will be lost.')) { history.replaceState(null, '', here); return }
go();
};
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
E.copyOf = item.recipe.name;   // said in the editor's subtitle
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
E.notes = E.notes.filter(m => m.kind !== 'bad' && m.kind !== 'good');
E.copyOf = '';
E.toast('Draft saved in this browser.');
history.replaceState(null, '', '#/d/' + n);
here = location.hash;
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
try { await navigator.clipboard.writeText(adapter.url(E, host)); E.toast('Link copied. Anyone with this link can read the recipe.') }
catch (e) { E.notes.push({kind: 'bad', text: 'This browser would not copy. Use Open on my panel on the phone that reaches the panel.'}) }
E.render();
},
};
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
async function communityOne(cat, cid) {
return (community || []).find(y => y.cat === cat && y.recipe.id === cid) || await readCommunityOne(getJson, cat, cid);
}
let alive = 0;
async function home() {
const run = ++alive, ui = {cat: 'all', brewer: -1, q: '', pick: null, t: 0, playing: true, hover: null};
const del = n => { if (confirm('Delete this draft?')) { put(list().filter(x => x.n !== n)); home() } };
const phone = () => (el.clientWidth || innerWidth) <= 760;
let lib = community, raf = 0, last = 0;
const items = () => (lib || []).map(it => ({...it, r: fromCommunity(it.recipe)}));
const featured = () => { const all = items(); const f = FEATURE.map(id => all.find(x => x.recipe.id === id)).filter(Boolean); return f.length ? f : all.slice(0, 4) };
const endT = r => Math.max(finishAt(r), ...r.steps.map(s0 => s0.at + s0.duration));
const facts = r => {
const bp = bypassOf(r.steps), e = r.end;
return [['Dose', g1(r.dose), 'g'], ['Water', g1(r.water - bp), 'g'], ['Ratio', '1:' + g1(r.dose > 0 ? r.water / r.dose : 0), ''], ['Temperature', g1(r.temperature), '°C'],
['Grind', g1(r.grind), 'µm'], ['Ends', tLabel(finishAt(r)), e.mode ? 'after last step' : 'on lift']];
};
function stage() {
const fs = featured(), cur = ui.pick || fs[0];
if (!cur) return h('section', {class: 'stage empty', 'aria-busy': lib == null ? 'true' : null}, h('p', {class: 'meta'}, lib == null ? 'Reading the library…' : 'The community library could not be read.'));
const r = cur.r, ph = phone();
return h('section', {class: 'stage', 'aria-labelledby': 'sq-stage-h'},
h('div', {class: 'sl'}, h('div', {class: 'monwrap'}, monitor(r, ui.t, {more: phone() ? 2 : 8, cap: true, fin: !phone()}))),
h('div', {class: 'srt'},
h('div', {class: 'chipsrow', role: 'group', 'aria-label': 'Recipe on the stage'}, fs.map(x => h('button', {type: 'button', class: 'pick', 'aria-pressed': String(x === cur || x.recipe.id === cur.recipe.id),
on: {click: () => { ui.pick = x; ui.t = 0; ui.playing = !reduce; draw(); loop() }}}, brewerPic(x.r.method, 22), x.recipe.name)),
ui.pick && !fs.some(x => x.recipe.id === ui.pick.recipe.id) ? h('span', {class: 'pick on'}, ui.pick.recipe.name) : null),
h('div', {class: 'sh2'}, h('div', {class: 'grow'},
h('div', {class: 'kick'}, h('span', {class: 'mth'}, brewerPic(r.method, 18), METHODS[r.method]), `${cur.cat === 'immersion' ? 'Immersion' : 'Pour-over'} · ${r.steps.length} steps`),
h('h2', {id: 'sq-stage-h'}, cur.recipe.name), h('p', {class: 'by'}, credit(cur.recipe))),
h('div', {class: 'trp'}, h('button', {type: 'button', class: ['play', ui.playing && 'on'], 'data-play': 1, 'aria-label': ui.playing ? 'Pause' : 'Play the plan', on: {click: () => { ui.playing = !ui.playing; if (ui.playing && ui.t >= endT(r)) ui.t = 0; loop(); draw() }}}, icon(ui.playing ? 'pause' : 'play')),
h('span', {class: 'tc'}, h('b', {'data-tc': 1}, tLabel(ui.t)), ` / ${tLabel(endT(r))}`)),
h('a', {class: 'btn p', href: `#/new?c=${cur.cat}/${cur.recipe.id}`}, 'Edit a copy')),
h('dl', {class: 'facts'}, facts(r).map(([k, v, u]) => h('div', null, h('dt', null, k), h('dd', null, v, u ? h('small', null, ' ' + u) : null)))),
h('div', {class: 'stl', 'data-w': 1})));
}
const paintStage = () => {
const box = root.querySelector('.stage [data-w]'), cur = ui.pick || featured()[0];
if (!box || !cur) return;
const w = box.clientWidth || 600;
box.replaceChildren(timeline(cur.r, {width: w, height: phone() ? 330 : 380, phone: phone(), edit: null, t: ui.t, sel: -1, rate: !phone(),
onScrub: t => { ui.t = t; ui.playing = false; tickPaint(); transport() }}));
backdrops(box.firstChild);
};
const transport = () => { for (const b of root.querySelectorAll('.stage [data-play]')) { b.classList.toggle('on', ui.playing); b.setAttribute('aria-label', ui.playing ? 'Pause' : 'Play the plan'); b.replaceChildren(icon(ui.playing ? 'pause' : 'play')) } };
const tickPaint = () => {
const cur = ui.pick || featured()[0];
if (!cur) return;
playhead(root.querySelector('.stage svg.tl'), ui.t);
const m = root.querySelector('.stage .monwrap');
if (m) m.replaceChildren(monitor(cur.r, ui.t, {more: phone() ? 2 : 8, cap: true, fin: !phone()}));
for (const x of root.querySelectorAll('.stage [data-tc]')) x.textContent = tLabel(ui.t);
};
const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) ui.playing = false;
function loop() {
cancelAnimationFrame(raf); last = 0;
const step = now => {
if (run !== alive || !el.isConnected || !ui.playing) { raf = 0; return }
const cur = ui.pick || featured()[0];
if (cur) {
const dt = last ? Math.min(0.25, (now - last) / 1000) : 0;
last = now; ui.t += dt * 6;
if (ui.t > endT(cur.r) + 4) ui.t = 0;
tickPaint();
}
raf = requestAnimationFrame(step);
};
raf = requestAnimationFrame(step);
}
function drafts() {
const ds = list();
const head = h('div', {class: 'lh'}, h('h2', {id: 'sq-dr-h'}, 'Your drafts'), h('span', {class: 'meter'}, h('span', {class: 'meta'}, `${ds.length} of ${MAX} in this browser`), h('i', {'aria-hidden': 'true'}, h('b', {style: `width:${(ds.length / MAX * 100).toFixed(0)}%`}))));
if (!ds.length) return h('section', {class: 'lsec drafts', 'aria-labelledby': 'sq-dr-h'}, head,
h('div', {class: 'dempty'}, h('span', {class: 'ti', 'aria-hidden': 'true'}, icon('list')),
h('p', null, h('b', null, 'No drafts in this browser yet.'), ' A draft is kept here when you press Save draft in the editor. Nothing is uploaded.'),
h('a', {class: 'btn s', href: '#/new'}, icon('plus'), 'New recipe'), h('button', {type: 'button', class: 'btn g', on: {click: toLib}}, 'Copy a community recipe', icon('down'))));
return h('section', {class: 'lsec drafts', 'aria-labelledby': 'sq-dr-h'}, head,
h('ul', {class: 'dgrid'}, ds.map(x => h('li', {class: 'dcard'}, h('div', {class: 'dv'}, mini(x.recipe, 120, 56)),
h('div', {class: 'dt'}, h('a', {href: '#/d/' + x.n}, x.recipe.name || 'Untitled recipe'),
h('span', {class: 'meta'}, `${METHODS[x.recipe.method] || ''} · ${g1(x.recipe.dose)} g → ${g1(x.recipe.water - bypassOf(x.recipe.steps))} g`),
h('span', {class: 'meta'}, `Saved ${new Date(x.t * 1000).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})}`)),
h('button', {type: 'button', class: 'ib', 'aria-label': `Delete ${x.recipe.name || 'untitled'} draft`, title: 'Delete', on: {click: () => del(x.n)}}, icon('trash')))),
ds.length < MAX ? h('li', {class: 'dcard new'}, h('a', {href: '#/new'}, icon('plus'), 'New recipe')) : null));
}
function card(it) {
const r = it.r, rec = it.recipe, bp = bypassOf(r.steps), kinds = [...new Set(r.steps.map(s0 => s0.kind))], on = ui.pick ? ui.pick.recipe.id === rec.id : featured()[0]?.recipe.id === rec.id;
return h('li', {class: ['card', on && 'on'], on: {click: e => { if (e.target.closest('a,button')) return; ui.pick = it; ui.t = 0; ui.playing = !reduce; draw(); loop(); root.querySelector('.stage')?.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'center'}) }}},
h('div', {class: 'cv'}, mini(r, 260, 96), h('i', {class: 'sweep', 'aria-hidden': 'true'}), h('span', {class: 'cb2'}, brewerPic(r.method, 24), METHODS[r.method]), h('span', {class: 'ct'}, tLabel(finishAt(r)))),
h('div', {class: 'cbody'},
h('a', {class: 'cn', href: `#/new?c=${it.cat}/${rec.id}`}, rec.name),
h('div', {class: 'cc'}, credit(rec), h('span', {class: 'pm'}, ` · ${METHODS[r.method]} · ${tLabel(finishAt(r))}`)),
h('dl', {class: 'fig'}, [['Dose', g1(r.dose), 'g'], ['Water', g1(r.water - bp), 'g'], ['Ratio', '1:' + g1(r.water / r.dose), ''], ['Temp', g1(r.temperature), '°C']]
.map(([k, v, u]) => h('div', null, h('dt', null, k), h('dd', null, v, u ? h('small', null, u) : null)))),
h('div', {class: 'ck'}, kinds.slice(0, 5).map(k => h('span', {class: ['kd', 'f-' + fam(k)], title: KINDS[k]}, icon(k))), kinds.length > 5 ? h('span', {class: 'meta'}, `+${kinds.length - 5}`) : null,
h('span', {class: 'meta'}, `${r.steps.length} steps`), h('span', {class: 'sr'}, `: ${r.steps.map(s0 => KINDS[s0.kind]).join(', ')}`),
h('span', {class: 'go', 'aria-hidden': 'true'}, 'Edit a copy', icon('chev')))));
}
function library() {
const all = items(), q = ui.q.trim().toLowerCase();
const inCat = all.filter(x => ui.cat === 'all' || x.cat === ui.cat);
const brewers = [...new Set(inCat.map(x => x.r.method))].map(m => [m, inCat.filter(x => x.r.method === m).length]).sort((a, b) => b[1] - a[1] || a[0] - b[0]);
if (ui.brewer >= 0 && !brewers.some(([m]) => m === ui.brewer)) ui.brewer = -1;
const shown = inCat.filter(x => (ui.brewer < 0 || x.r.method === ui.brewer) && (!q || [x.recipe.name, x.recipe.author, METHODS[x.r.method], x.recipe.brewer].join(' ').toLowerCase().includes(q)));
const cnt = c => all.filter(x => c === 'all' || x.cat === c).length;
const group = (cat, label) => { const g = shown.filter(x => x.cat === cat); return g.length ? [h('h3', {class: 'gh3'}, label, h('span', null, String(g.length))), h('ul', {class: 'cgrid'}, g.map(card),
cat === 'immersion' || !shown.some(x => x.cat === 'immersion') ? [espresso(), submit()] : null)] : null };
return h('section', {class: 'lsec lib', 'aria-labelledby': 'sq-lib-h'},
h('div', {class: 'lh'}, h('h2', {id: 'sq-lib-h'}, 'Community library'), h('span', {class: 'meta'}, lib == null ? 'Reading…' : `${all.length} pour-over and immersion recipes`), h('span', {class: 'sp'}),
h('div', {class: 'seg cats', role: 'group', 'aria-label': 'Kind of recipe'}, [['all', 'All'], ['pour-over', 'Pour-over'], ['immersion', 'Immersion']].map(([c, t]) => h('button', {type: 'button', 'aria-pressed': String(ui.cat === c),
on: {click: () => { ui.cat = c; ui.brewer = -1; draw() }}}, t, h('span', null, String(cnt(c)))))),
h('label', {class: 'srch'}, icon('search'), h('span', {class: 'sr'}, 'Search the library'), h('input', {type: 'search', 'data-k': 'lq', value: ui.q, placeholder: 'Name, author or brewer', autocomplete: 'off',
on: {input: e => { ui.q = e.target.value; draw() }}}))),
brewers.length > 1 ? h('div', {class: 'bchips', role: 'group', 'aria-label': 'Brewer'}, h('button', {type: 'button', 'aria-pressed': String(ui.brewer < 0), on: {click: () => { ui.brewer = -1; draw() }}}, 'Every brewer'),
brewers.map(([m, n]) => h('button', {type: 'button', 'aria-pressed': String(ui.brewer === m), on: {click: () => { ui.brewer = ui.brewer === m ? -1 : m; draw() }}}, brewerPic(m, 20), METHODS[m], h('span', null, String(n))))) : null,
lib == null ? h('p', {class: 'meta', 'aria-busy': 'true'}, 'Reading the library…') : !all.length ? h('p', {class: 'meta'}, 'The community library could not be read.')
: shown.length ? [group('pour-over', 'Pour-over'), group('immersion', 'Immersion')] : h('p', {class: 'meta'}, 'No recipe matches.'),
h('p', {class: 'meta credit'}, 'Recipes from ', h('a', {href: '/recipes/'}, 'sipquel.com/recipes'), ', CC0. Methods by named people are credited “after” them. ', h('a', {href: SUBMIT}, 'Submit a recipe'), '.'));
}
const espresso = () => h('li', {class: 'card tile esp'}, h('span', {class: 'ti'}, icon('panel')), h('b', null, 'Espresso'),
h('p', null, 'Espresso recipes are edited on the panel, beside the machine’s profile and the shot chart. The library’s espresso recipes open there.'), h('a', {class: 'btn s sm', href: '/recipes/'}, 'Espresso in the library', icon('chev')));
const submit = () => h('li', {class: 'card tile sub'}, h('span', {class: 'ti'}, icon('plus')), h('b', null, 'Submit a recipe'),
h('p', null, 'Recipes are JSON files in the public Sipquel.com repository, checked against the panel’s rules before they are listed.'), h('a', {class: 'btn s sm', href: SUBMIT}, 'How to submit', icon('chev')));
const toLib = () => { const t = root.querySelector('#sq-lib-h'); if (t) { t.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'}); root.querySelector('[data-k="lq"]')?.focus({preventScroll: true}) } };
function draw() {
if (run !== alive) return;
swap(root, [h('div', {class: 'lib-c'}, h('div', {class: 'lib-page'},
h('div', {class: 'hero'}, h('div', {class: 'grow'}, h('h1', {class: 'h1', tabindex: -1}, 'Recipe studio'),
h('p', {class: 'lede'}, 'Lay out a pour-over or immersion recipe on a timeline, play it back as the panel’s pour screen will show it, then open it on your panel. Drafts stay in this browser.')),
h('div', {class: 'acts'}, h('button', {type: 'button', class: 'btn s lg', on: {click: toLib}}, 'Copy a community recipe'), h('a', {class: 'btn p lg', href: '#/new'}, icon('plus'), 'New recipe'))),
stage(), drafts(), library()))]);
paintStage();
}
root.classList.toggle('night', el.dataset.theme === 'night');
el.replaceChildren(root);
draw();
const onResize = () => { if (run === alive && el.isConnected) paintStage() };
addEventListener('resize', onResize);
stopHome = () => { alive++; cancelAnimationFrame(raf); removeEventListener('resize', onResize) };
if (!community) { lib = await communityList(); if (run !== alive) return; draw() }
if (ui.playing) loop();
}
go();
return {unmount() { if (ed) ed.unmount(); stopHome(); removeEventListener('hashchange', onHash) }};
}
return {credit, fromCommunity, readCommunity, readCommunityOne, siteMode};
})();
// ---- main.js
{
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
if (typeof document !== 'undefined') {
claim();
document.addEventListener('sq-studio-mount', claim);
document.addEventListener('sq-studio-unmount', unmount);
}
}
export const checks = {checkBody: __about.checkBody, openLink: __handoff.openLink, validatePour: __recipe.validatePour, saveBody: __recipe.saveBody};
