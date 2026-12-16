// "Blueprint" graphic for /build: one example project comes apart into the steps of how we build it
// (the homepage process). Each step slides out on its axis, is drawn in, and is checked off in the
// legend; then the sheet is stamped SHIPPED and the next example project starts. Driven by one variable, --t.
(() => {
  const root = document.querySelector('[data-blueprint]');
  if (!root) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Each sheet is one example project, taken apart into the steps of how we build (same steps as the homepage).
  const STEPS = ['You describe it', 'Proof of concept', 'Prototype', 'You try it', 'Refine', 'Secure + harden', 'Launch'];
  const WHO = ['YOU', 'SENIOR ENG · AI', 'YOU + SENIOR ENG', 'YOU', 'TOGETHER', 'SENIOR ENG', 'YOURS'];
  const SHEETS = [
    { project: 'Course sign-up portal', forWho: 'A training program',
      d: ['Students sign up online.<br>Staff stop retyping<br>paper forms.<br><br><span class="g">"Can it do that?"</span>',
          'Sign-up to roster<br><span class="g">runs end to end</span>',
          'Clickable, real data<br><span class="g">v1 → v4 · 9 screens</span>',
          'Staff + 12 students<br><span class="g">23 notes logged</span>',
          '23 of 23 notes done<br><span class="g">v5 · roles added</span>',
          'Security review ✓<br>Accessibility ✓<br><span class="g">Tests · docs ✓</span>',
          'Live. Your code, your<br>accounts, your data<br><span class="g">Shipped</span>'] },
    { project: 'Permit request tracker', forWho: 'A county office',
      d: ['Residents apply and<br>check status online.<br>No more phone tag.<br><br><span class="g">"Where is my permit?"</span>',
          'Apply to approve<br><span class="g">runs end to end</span>',
          'Clickable, real data<br><span class="g">v1 → v3 · 7 screens</span>',
          'Clerks + inspectors<br><span class="g">17 notes logged</span>',
          '17 of 17 notes done<br><span class="g">v4 · map view added</span>',
          'Security review ✓<br>Accessibility ✓<br><span class="g">Tests · docs ✓</span>',
          'Live. Your code, your<br>accounts, your data<br><span class="g">Shipped</span>'] },
    { project: 'Volunteer scheduler', forWho: 'A nonprofit',
      d: ['Volunteers pick shifts<br>from their phones.<br>Hours add up on<br>their own.<br><span class="g">"Who is coming Sat?"</span>',
          'Pick a shift to check in<br><span class="g">runs end to end</span>',
          'Clickable, real data<br><span class="g">v1 → v5 · 6 screens</span>',
          'Site leads + 30 volunteers<br><span class="g">31 notes logged</span>',
          '31 of 31 notes done<br><span class="g">v6 · text reminders</span>',
          'Security review ✓<br>Accessibility ✓<br><span class="g">Tests · docs ✓</span>',
          'Live. Your code, your<br>accounts, your data<br><span class="g">Shipped</span>'] },
  ];
  // Where each step ends up (dx, dy, dz in the isometric scene) and its size. Goes around the idea.
  const BP = [[-215, 0, 0, 170, 72], [0, -215, 0, 172, 72], [0, 0, 205, 172, 72], [215, 0, 0, 172, 72], [60, 185, 0, 172, 80], [-60, 50, -150, 172, 76]];
  const BS = .08, BG = .13, BD = .085;   // step i starts at BS + i*BG, takes BD of the timeline

  const axis = ([dx, dy, dz]) => {
    const len = Math.hypot(dx, dy, dz) - 60;
    const tr = dz > 0 ? 'rotateY(-90deg)' : dz < 0 ? 'rotateY(90deg)' : `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)`;
    return `<div class="bp-ax" style="--len:${len}px;transform:${tr}"></div>`;
  };
  const win = i => `--s:${BS + i * BG};--d:${BD}`;

  root.innerHTML = `<div class="bp-stage">
    <div class="bp-scene"><div class="bp-iso">
      ${BP.map((p, i) => `<div class="bp-pt" style="${win(i)};--dx:0px;--dy:0px;--dz:0px">${axis(p)}</div>`).join('')}
      ${BP.map(([dx, dy, dz, w, h], i) => `<div class="bp-pt" style="${win(i)};--dx:${dx}px;--dy:${dy}px;--dz:${dz}px"><div class="bp-ghost" style="--w:${w}px;--h:${h}px"></div></div>`).join('')}
      <div class="bp-pt" style="--s:0;--d:.06;--dx:0px;--dy:0px;--dz:0px"><div class="bp-face bp-idea" data-f="0" style="--w:160px;--h:150px"></div></div>
      ${BP.map(([dx, dy, dz, w, h], i) => `<div class="bp-pt" style="${win(i)};--dx:${dx}px;--dy:${dy}px;--dz:${dz}px"><div class="bp-face" data-f="${i + 1}" style="--w:${w}px;--h:${h}px"></div></div>`).join('')}
    </div></div>
    <div class="bp-leg"></div>
    <div class="bp-ttl"><b>chow/blueprint</b>HOW WE BUILD · EXPLODED VIEW</div>
    <div class="bp-stamp">SHIPPED<small>Yours to run</small></div>
    <div class="bp-tb"></div>
  </div>`;
  const stage = root.querySelector('.bp-stage');

  const setSheet = k => {
    const S = SHEETS[k % SHEETS.length];
    const f0 = stage.querySelector('[data-f="0"]');
    S.d.forEach((d, i) => { stage.querySelector(`[data-f="${i}"]`).innerHTML = `<span class="bp-tag">${i + 1}</span><b>${STEPS[i]}</b><small>${WHO[i]}</small>${d}`; });
    stage.querySelector('.bp-leg').innerHTML = `<div style="--s:-1;--d:.01"><i>1</i>${STEPS[0]}</div>` +
      STEPS.slice(1).map((t, i) => `<div style="${win(i)}"><i>${i + 2}</i>${t} <em>✓</em></div>`).join('');
    stage.querySelector('.bp-tb').innerHTML = `<span>PROJECT</span><span>${S.project}</span><span>FOR</span><span>${S.forWho}</span><span>SHEET</span><span>${k % SHEETS.length + 1} of ${SHEETS.length} · example</span>`;
    root.setAttribute('aria-label', `Blueprint example: a ${S.project.toLowerCase()} for ${S.forWho.toLowerCase()}, taken apart into how we build it: you describe it, proof of concept, prototype, you try it, refine, secure and harden, launch.`);
  };

  // Scale the 600px drawing to its column.
  const fit = () => { stage.style.zoom = Math.min(1, root.clientWidth / 600); };
  new ResizeObserver(fit).observe(root);
  fit();

  const set = v => stage.style.setProperty('--t', v.toFixed(4));
  let sheet = 0;
  setSheet(0);
  if (reduced) { set(1); return; }

  // One loop: hold, draw (8s), hold on the stamp, fade out, next sheet, fade in.
  const PH = [[600, 'hold'], [8000, 'draw'], [3200, 'hold'], [400, 'out'], [400, 'in']];
  const TOTAL = PH.reduce((a, p) => a + p[0], 0);
  let start = 0, raf = 0, lastLoop = 0, visible = false, pausedAt = 0;
  const step = now => {
    const el = now - start, loop = Math.floor(el / TOTAL);
    if (loop !== lastLoop) { lastLoop = loop; }
    let at = el % TOTAL, acc = 0;
    for (const [ms, kind] of PH) {
      if (at < acc + ms) {
        const q = (at - acc) / ms;
        if (kind === 'draw') { set(q); stage.style.opacity = 1; }
        else if (kind === 'hold') { set(acc === 0 ? 0 : 1); stage.style.opacity = 1; }
        else if (kind === 'out') { stage.style.opacity = 1 - q; }
        else if (kind === 'in') {
          if (stage.dataset.sheet != loop + 1) { stage.dataset.sheet = loop + 1; set(0); setSheet(++sheet); }
          stage.style.opacity = q;
        }
        break;
      }
      acc += ms;
    }
    raf = requestAnimationFrame(step);
  };
  stage.dataset.sheet = 0;
  // Only run while on screen.
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !visible) { visible = true; start = performance.now() - pausedAt; raf = requestAnimationFrame(step); }
    else if (!e.isIntersecting && visible) { visible = false; pausedAt = performance.now() - start; cancelAnimationFrame(raf); }
  }).observe(root);
})();
