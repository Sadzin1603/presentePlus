(() => {
  const C = window.CONFIG;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = C.textos, total = C.perguntas.length;
  let cur = 0, ok = 0, locked = false, busy = false;

  /* ---------- Troca de telas ---------- */
  function go(id) {
    const old = $('.screen.active'), next = $('#' + id);
    if (old === next) return;
    const show = () => { if (old) old.classList.remove('active', 'leaving'); next.classList.add('active'); next.scrollTop = 0; };
    if (old) { old.classList.add('leaving'); setTimeout(show, reduce ? 0 : 320); } else show();
  }

  /* ---------- Partículas de fundo + confete ---------- */
  const bg = $('#bg'), fx = $('#fx'), bctx = bg.getContext && bg.getContext('2d'), fctx = fx.getContext && fx.getContext('2d');
  let W = 0, H = 0, motes = [], bits = [], fxRun = false;
  const COLORS = ['#c8aa6e', '#0bc4e3', '#ff4655', '#a66bff', '#ffd23f'];
  function resize() {
    W = bg.width = fx.width = innerWidth; H = bg.height = fx.height = innerHeight;
    const n = reduce ? 0 : (W < 600 ? 32 : 70);
    motes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .6,
      v: Math.random() * .35 + .1, d: Math.random() * 6.28, c: rnd(COLORS)
    }));
  }
  function drawBg() {
    if (!bctx) return;
    bctx.clearRect(0, 0, W, H);
    for (const m of motes) {
      m.y -= m.v; m.d += .01; m.x += Math.sin(m.d) * .3;
      if (m.y < -5) { m.y = H + 5; m.x = Math.random() * W; }
      bctx.globalAlpha = .35 + Math.sin(m.d * 2) * .25;
      bctx.fillStyle = m.c; bctx.shadowColor = m.c; bctx.shadowBlur = 8;
      bctx.beginPath(); bctx.arc(m.x, m.y, m.r, 0, 6.28); bctx.fill();
    }
    requestAnimationFrame(drawBg);
  }
  function burst(x, y, n = 90, power = 9) {
    if (reduce || !fctx) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, s = Math.random() * power + 2;
      bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, w: Math.random() * 7 + 4, h: Math.random() * 4 + 3,
        c: rnd(COLORS), rot: Math.random() * 6.28, vr: (Math.random() - .5) * .4, life: 90 + Math.random() * 50 });
    }
    if (!fxRun) { fxRun = true; requestAnimationFrame(drawFx); }
  }
  function drawFx() {
    fctx.clearRect(0, 0, W, H);
    bits = bits.filter(b => b.life > 0 && b.y < H + 20);
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.vy += .22; b.vx *= .985; b.rot += b.vr; b.life--;
      fctx.save(); fctx.globalAlpha = Math.min(1, b.life / 30);
      fctx.translate(b.x, b.y); fctx.rotate(b.rot); fctx.fillStyle = b.c; fctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); fctx.restore();
    }
    if (bits.length) requestAnimationFrame(drawFx); else fxRun = false;
  }
  const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ---------- Início ---------- */
  $('#name').textContent = C.nome;
  $('#intro').textContent = T.intro;
  $('#btn-start').onclick = () => {
    cur = 0; ok = 0; renderQ(); go('s-quiz');
  };

  /* ---------- Perguntas ---------- */
  function setProgress() {
    $('#count').textContent = ok + '/' + total;
    $('#bar-fill').style.width = (ok / total * 100) + '%';
  }
  function renderQ() {
    const q = C.perguntas[cur];
    locked = false;
    document.body.dataset.stage = cur + 1;
    $('#phase').textContent = 'Fase ' + (cur + 1);
    $('#qtext').textContent = q.pergunta;
    const fb = $('#fb'); fb.className = 'fb'; fb.textContent = '';
    $('#btn-next').classList.add('hidden');
    $('#btn-next').firstChild.textContent = cur === total - 1 ? T.botaoUltima : T.botaoProxima;
    const box = $('#opts'); box.innerHTML = '';
    q.alternativas.forEach((txt, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'opt';
      b.innerHTML = '<i></i><span></span>';
      b.firstChild.textContent = 'ABCD'[i];
      b.lastChild.textContent = txt;
      b.onclick = () => pick(b, i);
      box.appendChild(b);
    });
    const card = $('#card'); card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    setProgress();
  }
  function pick(btn, i) {
    if (locked) return;
    const q = C.perguntas[cur], fb = $('#fb');
    if (i === q.correta) {
      locked = true; ok++;
      btn.classList.add('right');
      $$('.opt').forEach(o => { if (o !== btn) o.disabled = true; });
      fb.className = 'fb good show'; fb.textContent = q.acerto || rnd(C.acertos);
      $('#btn-next').classList.remove('hidden');
      const [x, y] = center(btn); burst(x, y, 35, 6);
      setProgress();
    } else {
      btn.classList.add('wrong'); btn.disabled = true;
      fb.className = 'fb bad show'; fb.textContent = q.erro || rnd(C.erros);
      const card = $('#card'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    }
  }
  $('#btn-next').onclick = () => {
    if (cur < total - 1) { cur++; renderQ(); } else win();
  };

  /* ---------- Vitória ---------- */
  function win() {
    document.body.dataset.stage = 5;
    $('#win-title').textContent = T.vitoriaTitulo;
    $('#win-msg').textContent = T.vitoria;
    go('s-win');
    setTimeout(() => {
      const w = innerWidth;
      burst(w * .2, innerHeight * .6, 90, 11); burst(w * .8, innerHeight * .6, 90, 11); burst(w * .5, innerHeight * .35, 120, 12);
    }, reduce ? 0 : 350);
  }
  $('#btn-gift').onclick = () => { document.body.dataset.stage = 6; go('s-chest'); };

  /* ---------- Baú Hextec ---------- */
  const sp = $('#sparks');
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('i');
    s.style.cssText = `left:${10 + Math.random() * 80}%;animation-delay:${(Math.random() * 3).toFixed(2)}s;animation-duration:${(2 + Math.random() * 2).toFixed(2)}s`;
    sp.appendChild(s);
  }
  $('#chest').onclick = () => {
    if (busy) return; busy = true;
    const ch = $('#chest'), t = reduce ? 0.2 : 1;
    $('#chest-hint').textContent = '';
    ch.classList.add('shaking');
    setTimeout(() => { ch.classList.remove('shaking'); ch.classList.add('open'); }, 900 * t);
    setTimeout(() => {
      $('#flash').classList.add('boom');
      const [x, y] = center(ch); burst(x, y, 160, 15);
    }, 1500 * t);
    setTimeout(() => { document.body.dataset.stage = 7; showReward(); }, 2300 * t);
  };

  /* ---------- Recompensa ---------- */
  function showReward() {
    $('#code').textContent = C.codigoRP;
    $('#final-msg').textContent = T.mensagemFinal;
    go('s-reward');
    setTimeout(() => { $('#flash').classList.remove('boom'); burst(innerWidth / 2, innerHeight * .3, 140, 13); }, reduce ? 0 : 420);
  }
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* fallback abaixo */ }
    const ta = document.createElement('textarea');
    ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, 999);
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); return ok;
  }
  $('#btn-copy').onclick = async () => {
    const b = $('#btn-copy'), label = b.firstChild;
    await copyText(C.codigoRP);
    label.textContent = '✔ CÓDIGO COPIADO!'; b.classList.add('done');
    const [x, y] = center(b); burst(x, y, 40, 7);
    setTimeout(() => { label.textContent = 'COPIAR CÓDIGO'; b.classList.remove('done'); }, 2200);
  };

  /* ---------- Start ---------- */
  addEventListener('resize', resize);
  resize(); drawBg();
})();
