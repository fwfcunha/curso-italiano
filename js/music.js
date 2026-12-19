/* Motor dos cursos de música (violão e saxofone alto).
   Som sintetizado no navegador (Web Audio): violão por Karplus-Strong, sax por osciladores filtrados.
   Afinador pelo microfone (autocorrelação). Diagramas de acordes e de digitação em SVG. */
(function () {
  'use strict';
  const { h, toast, today } = Plat;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Notas ----------
  const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const PT = { C: 'Dó', D: 'Ré', E: 'Mi', F: 'Fá', G: 'Sol', A: 'Lá', B: 'Si' };
  function midiOf(n) {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); if (!m) throw new Error('nota inválida: ' + n);
    return 12 * (+m[3] + 1) + SHARP.indexOf(m[1]) + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  }
  const freqOf = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const nameOf = (m, flats) => (flats ? FLAT : SHARP)[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  // "Bb4" -> "Si♭" ; "C#5" -> "Dó♯"
  const ptName = (n, oct) => { const m = /^([A-G])([#b]?)(-?\d)?$/.exec(n); return PT[m[1]] + (m[2] === '#' ? '♯' : m[2] === 'b' ? '♭' : '') + (oct && m[3] ? m[3] : ''); };
  const pretty = (n) => n.replace(/(?<=[A-G])#/, '♯').replace(/(?<=[A-G])b/, '♭');

  // ---------- Áudio ----------
  let ctx = null; let master = null;
  function ac() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { toast('Este navegador não tem Web Audio. Use Chrome, Edge ou Safari atualizados.'); throw new Error('sem audio'); }
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.9;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
      const comp = ctx.createDynamicsCompressor();
      master.connect(lp); lp.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  // iOS só libera o áudio depois de um toque.
  ['touchend', 'click'].forEach((ev) => document.addEventListener(ev, () => { try { ac(); } catch { /* sem áudio */ } }, { capture: true, once: true }));

  // Corda dedilhada: algoritmo de Karplus-Strong, com o buffer guardado por nota.
  const ksCache = new Map();
  function ksBuffer(midi) {
    if (ksCache.has(midi)) return ksCache.get(midi);
    const a = ac(); const sr = a.sampleRate; const f = freqOf(midi);
    const len = Math.floor(sr * 3.2); const buf = a.createBuffer(1, len, sr); const y = buf.getChannelData(0);
    const N = Math.max(2, Math.round(sr / f - 0.5));
    let lp = 0; const bright = Math.min(0.9, 0.35 + f / 1400);
    for (let i = 0; i < N; i++) { lp += bright * ((Math.random() * 2 - 1) - lp); y[i] = lp; }
    const decay = 0.9965 + Math.min(0.0025, f / 400000);
    for (let i = N; i < len; i++) y[i] = decay * 0.5 * (y[i - N] + y[i - N - 1 < 0 ? 0 : i - N - 1]);
    let peak = 0; for (let i = 0; i < N * 4; i++) peak = Math.max(peak, Math.abs(y[i]));
    if (peak) for (let i = 0; i < len; i++) y[i] /= peak;
    ksCache.set(midi, buf); return buf;
  }
  const voices = {}; // uma voz por corda: tocar de novo abafa a anterior, como no violão de verdade
  function pluck(midi, when, { gain = 0.35, string = null, mute = false, bend = 0 } = {}) {
    const a = ac(); when = Math.max(when || 0, a.currentTime);
    const src = a.createBufferSource(); src.buffer = ksBuffer(midi);
    const g = a.createGain(); g.gain.setValueAtTime(gain, when);
    let out = g;
    if (mute) {
      g.gain.setTargetAtTime(0, when + 0.03, 0.06);
      const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; g.connect(f); out = f;
    }
    if (bend) src.playbackRate.setTargetAtTime(Math.pow(2, bend / 12), when + 0.08, 0.06);
    src.connect(g); out.connect(master);
    if (string != null) {
      const prev = voices[string];
      if (prev) { try { prev.gain.cancelScheduledValues(when); prev.gain.setTargetAtTime(0, when, 0.015); } catch { /* ok */ } }
      voices[string] = g;
    }
    src.start(when); src.stop(when + 3.2);
  }
  let noiseBuf = null;
  function chuck(when) { // batida abafada (“x”)
    const a = ac(); when = Math.max(when || 0, a.currentTime);
    if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate * 0.08, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); }
    const s = a.createBufferSource(); s.buffer = noiseBuf;
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.7;
    const g = a.createGain(); g.gain.value = 0.9;
    s.connect(f); f.connect(g); g.connect(master); s.start(when);
    Object.keys(voices).forEach((k) => { try { voices[k].gain.setTargetAtTime(0, when, 0.01); } catch { /* ok */ } });
  }
  // Sopro do sax: dente de serra + quadrada, filtro passa-baixa e vibrato suave.
  function horn(midi, when, dur, { gain = 0.22, vibrato = true } = {}) {
    const a = ac(); when = Math.max(when || 0, a.currentTime);
    const f = freqOf(midi);
    const o1 = a.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = f;
    const o2 = a.createOscillator(); o2.type = 'square'; o2.frequency.value = f; o2.detune.value = 4;
    const g2 = a.createGain(); g2.gain.value = 0.35;
    const filt = a.createBiquadFilter(); filt.type = 'lowpass'; filt.Q.value = 2.5;
    filt.frequency.setValueAtTime(f * 1.5, when); filt.frequency.linearRampToValueAtTime(Math.min(f * 5, 5000), when + 0.07);
    const env = a.createGain(); const end = when + Math.max(0.12, dur);
    env.gain.setValueAtTime(0, when); env.gain.linearRampToValueAtTime(gain, when + 0.05);
    env.gain.setValueAtTime(gain * 0.9, end - 0.06); env.gain.linearRampToValueAtTime(0, end);
    if (vibrato && dur > 0.5) {
      const lfo = a.createOscillator(); lfo.frequency.value = 5.2; const lg = a.createGain();
      lg.gain.setValueAtTime(0, when); lg.gain.linearRampToValueAtTime(f * 0.006, when + 0.6);
      lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency); lfo.start(when); lfo.stop(end);
    }
    o1.connect(filt); o2.connect(g2); g2.connect(filt); filt.connect(env); env.connect(master);
    o1.start(when); o2.start(when); o1.stop(end + 0.05); o2.stop(end + 0.05);
  }
  function click(when, accent) {
    const a = ac(); when = Math.max(when || 0, a.currentTime);
    const o = a.createOscillator(); o.frequency.value = accent ? 1600 : 1000;
    const g = a.createGain(); g.gain.setValueAtTime(accent ? 0.5 : 0.3, when); g.gain.exponentialRampToValueAtTime(0.001, when + 0.04);
    o.connect(g); g.connect(master); o.start(when); o.stop(when + 0.05);
  }

  // Sequenciador com agendamento antecipado (o som não atrasa mesmo com a tela ocupada).
  let seq = null;
  function playSeq(o) {
    stopSeq(); const a = ac();
    const s = { ...o, i: 0, next: a.currentTime + 0.12, q: [], stopped: false };
    const beats = (i) => (s.dur ? s.dur(i) : 1 / (s.sub || 1));
    s.timer = setInterval(() => {
      while (!s.stopped && s.endAt == null && s.next < a.currentTime + 0.15) {
        if (s.total != null && s.i >= s.total) { s.endAt = s.next; break; }
        const step = s.steps ? s.i % s.steps : s.i; const bar = s.steps ? Math.floor(s.i / s.steps) : 0;
        const len = beats(s.i) * 60 / s.bpm();
        s.onEvent && s.onEvent(step, bar, s.next, len, s.i);
        s.q.push([s.next, step, bar, s.i]); s.next += len; s.i++;
      }
    }, 25);
    const draw = () => {
      if (s.stopped) return; const t = a.currentTime;
      while (s.q.length && s.q[0][0] <= t) { const [, st, b, i] = s.q.shift(); s.onVisual && s.onVisual(st, b, i); }
      if (s.endAt != null && t >= s.endAt + 0.05 && !s.q.length) { stopSeq(); return; }
      s.raf = requestAnimationFrame(draw);
    };
    draw(); seq = s; return s;
  }
  function stopSeq() {
    const s = seq; if (!s) return; seq = null; s.stopped = true;
    clearInterval(s.timer); cancelAnimationFrame(s.raf); s.onStop && s.onStop();
  }

  // ---------- Violão ----------
  const OPEN = [40, 45, 50, 55, 59, 64]; // cordas 6 a 1: Mi Lá Ré Sol Si Mi
  const STRING_NAMES = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'];
  const parseFrets = (s) => (s.includes('-') ? s.split('-') : s.split('')).map((c) => (c === 'x' ? null : +c));
  const midiAt = (string, fret) => OPEN[6 - string] + fret; // string: 1 (Mi aguda) a 6 (Mi grave)
  function chordInfo(name) {
    const c = (window.CHORDS || {})[name]; if (!c) throw new Error('acorde não cadastrado: ' + name);
    const frets = parseFrets(c.f);
    const strings = []; frets.forEach((f, idx) => { if (f != null) strings.push({ string: 6 - idx, fret: f, midi: OPEN[idx] + f }); });
    const bass = c.bass || strings[0].string;
    const alt = c.alt || (bass === 6 ? 4 : bass - 1);
    return { ...c, name, frets, strings, bass, alt };
  }
  const chordLabel = (name) => pretty(((window.CHORDS || {})[name] || {}).n || name);
  function strumChord(name, when, dir = 'D', opts = {}) {
    const c = chordInfo(name); let ss = c.strings.slice();
    if (dir === 'U') ss = ss.reverse().slice(0, Math.max(3, ss.length - 2));
    const gap = opts.gap || 0.013;
    ss.forEach((s, k) => pluck(s.midi, when + k * gap, { gain: (opts.gain || 0.3) * (dir === 'U' ? 0.8 : 1), string: s.string, mute: opts.mute }));
  }
  function arpeggio(name, when) {
    const c = chordInfo(name); c.strings.forEach((s, k) => pluck(s.midi, when + k * 0.17, { string: s.string, gain: 0.3 }));
  }
  function playChord(name) { const t = ac().currentTime + 0.02; strumChord(name, t, 'D', { gap: 0.03 }); }

  function chordSVG(name, { highlight = false } = {}) {
    const c = chordInfo(name);
    const played = c.frets.filter((f) => f != null && f > 0);
    const base = c.base || (Math.max(...played, 0) > 5 ? Math.min(...played) : 1);
    const fingers = c.d ? c.d.split('') : [];
    const W = 120, H = 150, x0 = 22, y0 = 34, dx = 16, dy = 22;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="chord-svg${highlight ? ' hl' : ''}" role="img" aria-label="Acorde ${name}">`;
    s += `<text x="${W / 2}" y="16" text-anchor="middle" class="ch-name">${chordLabel(name)}</text>`;
    for (let i = 0; i < 6; i++) s += `<line x1="${x0 + i * dx}" y1="${y0}" x2="${x0 + i * dx}" y2="${y0 + 5 * dy}" class="ch-str"/>`;
    for (let j = 0; j <= 5; j++) s += `<line x1="${x0}" y1="${y0 + j * dy}" x2="${x0 + 5 * dx}" y2="${y0 + j * dy}" class="${j === 0 && base === 1 ? 'ch-nut' : 'ch-fret'}"/>`;
    if (base > 1) s += `<text x="${x0 - 6}" y="${y0 + dy * 0.7}" text-anchor="end" class="ch-base">${base}ª</text>`;
    if (c.barre) {
      const fr = c.barre - base + 1; const fromIdx = c.barreFrom ? 6 - c.barreFrom : c.frets.findIndex((f) => f === c.barre);
      s += `<rect x="${x0 + fromIdx * dx - 6}" y="${y0 + (fr - 0.5) * dy - 6}" width="${(5 - fromIdx) * dx + 12}" height="12" rx="6" class="ch-dot"/>`;
    }
    c.frets.forEach((f, i) => {
      const x = x0 + i * dx;
      if (f == null) s += `<text x="${x}" y="${y0 - 6}" text-anchor="middle" class="ch-x">×</text>`;
      else if (f === 0) s += `<circle cx="${x}" cy="${y0 - 10}" r="4" class="ch-open"/>`;
      else if (!(c.barre && f === c.barre && (fingers[i] === '1' || !fingers[i]))) {
        const y = y0 + (f - base + 0.5) * dy;
        s += `<circle cx="${x}" cy="${y}" r="7" class="ch-dot"/>`;
        if (fingers[i] && fingers[i] !== '0') s += `<text x="${x}" y="${y + 4}" text-anchor="middle" class="ch-fing">${fingers[i]}</text>`;
      }
    });
    return s + '</svg>';
  }
  function chordCard(name, opts = {}) {
    const el = h('button', { class: 'chord-card', title: 'Ouvir ' + name, onclick: () => playChord(name), html: chordSVG(name, opts) });
    return el;
  }

  // ---------- Saxofone alto (Mi♭): soa uma sexta maior abaixo do escrito ----------
  const SAX_TRANSPOSE = -9;
  const SAX_KEYS = {
    oct: [16, 26, 7, 'oval', '8va'], pD: [92, 22, 6, 'oval', 'D'], pEb: [92, 40, 6, 'oval', 'E♭'], pF: [92, 58, 6, 'oval', 'F'],
    f1: [55, 46, 11, 'c', '1'], bis: [55, 64, 4, 'c', ''], f2: [55, 82, 11, 'c', '2'], f3: [55, 108, 11, 'c', '3'],
    gs: [22, 120, 6, 'oval', 'G♯'], lcs: [20, 138, 6, 'oval', 'C♯'], lb: [20, 154, 6, 'oval', 'B'], lbb: [20, 170, 6, 'oval', 'B♭'],
    f4: [55, 150, 11, 'c', '4'], f5: [55, 176, 11, 'c', '5'], f6: [55, 202, 11, 'c', '6'],
    sE: [92, 136, 6, 'oval', 'E'], sC: [92, 154, 6, 'oval', 'C'], sBb: [92, 172, 6, 'oval', 'B♭'],
    leb: [24, 222, 6, 'oval', 'E♭'], lc: [24, 240, 6, 'oval', 'C']
  };
  const L6 = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
  const SAX_FING = {
    Bb3: [...L6, 'lbb'], B3: [...L6, 'lb'], C4: [...L6, 'lc'], 'C#4': [...L6, 'lcs'], D4: L6, Eb4: [...L6, 'leb'],
    E4: ['f1', 'f2', 'f3', 'f4', 'f5'], F4: ['f1', 'f2', 'f3', 'f4'], 'F#4': ['f1', 'f2', 'f3', 'f5'], G4: ['f1', 'f2', 'f3'],
    'G#4': ['f1', 'f2', 'f3', 'gs'], A4: ['f1', 'f2'], Bb4: ['f1', 'bis'], B4: ['f1'], C5: ['f2'], 'C#5': [],
    D5: ['oct', ...L6], Eb5: ['oct', ...L6, 'leb'], E5: ['oct', 'f1', 'f2', 'f3', 'f4', 'f5'], F5: ['oct', 'f1', 'f2', 'f3', 'f4'],
    'F#5': ['oct', 'f1', 'f2', 'f3', 'f5'], G5: ['oct', 'f1', 'f2', 'f3'], 'G#5': ['oct', 'f1', 'f2', 'f3', 'gs'], A5: ['oct', 'f1', 'f2'],
    Bb5: ['oct', 'f1', 'bis'], B5: ['oct', 'f1'], C6: ['oct', 'f2'], 'C#6': ['oct'], D6: ['oct', 'pD'], Eb6: ['oct', 'pD', 'pEb'],
    E6: ['oct', 'pD', 'pEb', 'sE'], F6: ['oct', 'pD', 'pEb', 'sE', 'pF']
  };
  const enh = { 'A#': 'Bb', 'D#': 'Eb', 'Db': 'C#', 'Gb': 'F#', 'Ab': 'G#' };
  function saxKey(n) { const m = /^([A-G][#b]?)(\d)$/.exec(n); const k = (enh[m[1]] || m[1]) + m[2]; return k; }
  function saxSVG(note, { size = 1, alt = null } = {}) {
    const keys = new Set(alt || SAX_FING[saxKey(note)] || []);
    const W = 112, H = 256;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W * size}" height="${H * size}" class="sax-svg" role="img" aria-label="Digitação de ${note}">`;
    s += `<line x1="8" y1="129" x2="104" y2="129" class="sx-sep"/><text x="104" y="126" text-anchor="end" class="sx-lab">esq.</text><text x="104" y="141" text-anchor="end" class="sx-lab">dir.</text>`;
    s += `<rect x="47" y="30" width="16" height="190" rx="8" class="sx-body"/>`;
    for (const [id, [x, y, r, shape, lab]] of Object.entries(SAX_KEYS)) {
      const on = keys.has(id) ? ' on' : '';
      if (shape === 'c') s += `<circle cx="${x}" cy="${y}" r="${r}" class="sx-key${on}"/>`;
      else s += `<ellipse cx="${x}" cy="${y}" rx="${r + 4}" ry="${r}" class="sx-key${on}"/>`;
      if (lab) s += `<text x="${x}" y="${y + (shape === 'c' ? 4 : 3)}" text-anchor="middle" class="sx-txt${on}">${lab}</text>`;
    }
    return s + '</svg>';
  }
  const concertOf = (written) => midiOf(written) + SAX_TRANSPOSE;
  function playSax(written, dur = 0.9) { horn(concertOf(written), ac().currentTime + 0.03, dur); }
  function fingerCard(note, sub) {
    return h('button', { class: 'finger-card', title: 'Ouvir ' + note, onclick: () => playSax(note) },
      h('b', {}, `${ptName(note)} (${pretty(note)})`), h('div', { html: saxSVG(note) }),
      h('small', { class: 'muted' }, sub || `soa ${pretty(nameOf(concertOf(note), true))} real`));
  }

  // ---------- Afinador e metrônomo ----------
  let micStream = null; let tunerRaf = null;
  function stopTuner() { cancelAnimationFrame(tunerRaf); tunerRaf = null; if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; } }
  function autoCorrelate(buf, sr) {
    let n = buf.length, rms = 0;
    for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
    if (Math.sqrt(rms / n) < 0.012) return -1;
    let r1 = 0, r2 = n - 1; const th = 0.2;
    for (let i = 0; i < n / 2; i++) if (Math.abs(buf[i]) < th) { r1 = i; break; }
    for (let i = 1; i < n / 2; i++) if (Math.abs(buf[n - i]) < th) { r2 = n - i; break; }
    buf = buf.slice(r1, r2); n = buf.length;
    const maxLag = Math.min(n, Math.floor(sr / 60));
    const c = new Float32Array(maxLag);
    for (let i = 0; i < maxLag; i++) { let sum = 0; for (let j = 0; j < n - i; j++) sum += buf[j] * buf[j + i]; c[i] = sum; }
    let d = 0; while (d < maxLag - 1 && c[d] > c[d + 1]) d++;
    let maxv = -1, T0 = -1; for (let i = d; i < maxLag; i++) if (c[i] > maxv) { maxv = c[i]; T0 = i; }
    if (T0 <= 0 || T0 >= maxLag - 1) return -1;
    const x1 = c[T0 - 1], x2 = c[T0], x3 = c[T0 + 1]; const a = (x1 + x3 - 2 * x2) / 2, b = (x3 - x1) / 2;
    if (a) T0 -= b / (2 * a);
    return sr / T0;
  }
  function tunerWidget(instrument, { target = null } = {}) {
    const isSax = instrument === 'sax';
    const noteEl = h('div', { class: 'tn-note' }, '—');
    const subEl = h('div', { class: 'tn-sub muted' }, 'Toque o botão e permita o microfone.');
    const needle = h('div', { class: 'tn-needle' });
    const hint = h('div', { class: 'tn-hint' });
    const meter = h('div', { class: 'tn-meter' }, h('span', {}, '−50'), h('span', {}, '0'), h('span', {}, '+50'), needle);
    const btn = h('button', { class: 'primary big-btn' }, '🎤 Ligar afinador');
    let targetMidi = target ? (isSax ? concertOf(target) : midiOf(target)) : null;
    const refs = isSax
      ? h('div', { class: 'row center' }, h('button', { class: 'ghost', onclick: () => horn(69, ac().currentTime, 2) }, '🔊 Lá 440 Hz (referência)'),
        h('button', { class: 'ghost', onclick: () => playSax('F#5', 2) }, '🔊 Fá♯ escrito (= Lá real)'))
      : h('div', { class: 'tn-strings' }, ...STRING_NAMES.map((n, i) => h('button', { class: 'ghost', onclick: () => { targetMidi = midiOf(n); pluck(midiOf(n), ac().currentTime, { gain: 0.4, string: 6 - i }); } },
        h('b', {}, `${6 - i}ª`), ` ${ptName(n)} (${n[0]})`)));
    const hist = [];
    btn.onclick = async () => {
      if (micStream) { stopTuner(); btn.textContent = '🎤 Ligar afinador'; subEl.textContent = 'Afinador desligado.'; return; }
      try {
        const a = ac();
        micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
        const src = a.createMediaStreamSource(micStream); const an = a.createAnalyser(); an.fftSize = 2048; src.connect(an);
        const buf = new Float32Array(an.fftSize); let frame = 0;
        btn.textContent = '■ Desligar afinador';
        const loop = () => {
          tunerRaf = requestAnimationFrame(loop); if (frame++ % 3) return;
          an.getFloatTimeDomainData(buf);
          const f = autoCorrelate(buf, a.sampleRate);
          if (f < 0 || f > 1500) { subEl.textContent = 'Toque uma nota…'; return; }
          hist.push(f); if (hist.length > 5) hist.shift();
          const fm = hist.slice().sort((x, y) => x - y)[Math.floor(hist.length / 2)];
          const exact = 69 + 12 * Math.log2(fm / 440);
          let ref = Math.round(exact);
          if (!isSax && !target) { // violão: procura a corda mais próxima
            const near = OPEN.reduce((p, m) => (Math.abs(m - exact) < Math.abs(p - exact) ? m : p), OPEN[0]);
            if (Math.abs(near - exact) < 4) ref = near;
          }
          if (targetMidi != null && Math.abs(targetMidi - exact) < 6) ref = targetMidi;
          const cents = Math.max(-50, Math.min(50, Math.round((exact - ref) * 100)));
          needle.style.left = `${50 + cents}%`;
          const ok = Math.abs(cents) <= 5; meter.classList.toggle('ok', ok);
          const concert = nameOf(ref, isSax);
          noteEl.textContent = isSax ? `${ptName(nameOf(ref - SAX_TRANSPOSE, true))} (${pretty(nameOf(ref - SAX_TRANSPOSE, true))})` : `${ptName(concert)} (${pretty(concert)})`;
          subEl.textContent = `${fm.toFixed(1)} Hz · ${cents > 0 ? '+' : ''}${cents} cents` + (isSax ? ` · som real: ${pretty(concert)}` : (OPEN.includes(ref) ? ` · ${6 - OPEN.indexOf(ref)}ª corda` : ''));
          hint.textContent = ok ? '✔ Afinado!' : isSax
            ? (cents < 0 ? 'Baixo (♭): empurre a boquilha um pouco mais para dentro do tudel.' : 'Alto (♯): puxe a boquilha um pouco para fora.')
            : (cents < 0 ? 'Baixo: aperte a tarraxa devagar (o som sobe).' : 'Alto: afrouxe a tarraxa devagar (o som desce).');
          hint.className = 'tn-hint ' + (ok ? 'good' : 'off');
        };
        loop();
      } catch (e) {
        toast('Não consegui usar o microfone. Permita o acesso nas configurações do navegador (o site precisa estar em https ou aberto como arquivo).');
      }
    };
    return h('div', { class: 'tuner' }, refs, h('div', { class: 'tn-display' }, noteEl, meter, subEl, hint), h('div', { class: 'row center' }, btn),
      h('p', { class: 'muted small' }, isSax
        ? 'O afinador mostra a nota ESCRITA para sax alto (a que você lê na partitura) e o som real. Afine pelo Fá♯ escrito ou pelo Si escrito com o sax aquecido.'
        : 'Toque uma corda de cada vez, solta. O afinador reconhece a corda mais próxima. Afine da 6ª para a 1ª e confira de novo no fim.'));
  }

  function metronomeWidget(initial = 80, { compact = false } = {}) {
    let bpm = initial; let beats = 4; let playing = false;
    const lights = h('div', { class: 'met-lights' });
    const drawLights = () => { lights.innerHTML = ''; for (let i = 0; i < beats; i++) lights.append(h('span', {}, i + 1)); };
    drawLights();
    const val = h('b', { class: 'met-bpm' }, String(bpm));
    const range = h('input', { type: 'range', min: 30, max: 220, value: bpm, oninput: (e) => { bpm = +e.target.value; val.textContent = bpm; } });
    const setBpm = (v) => { bpm = Math.max(30, Math.min(220, v)); range.value = bpm; val.textContent = bpm; };
    const btn = h('button', { class: 'primary' }, '▶ Ligar');
    const start = () => {
      playing = true; btn.textContent = '■ Parar';
      playSeq({ bpm: () => bpm, steps: beats, sub: 1,
        onEvent: (st, b, t) => click(t, st === 0),
        onVisual: (st) => [...lights.children].forEach((x, i) => x.classList.toggle('on', i === st)),
        onStop: () => { playing = false; btn.textContent = '▶ Ligar'; [...lights.children].forEach((x) => x.classList.remove('on')); } });
    };
    btn.onclick = () => (playing ? stopSeq() : start());
    let taps = [];
    const tap = h('button', { class: 'ghost', onclick: () => { const t = performance.now(); taps = taps.filter((x) => t - x < 2500); taps.push(t); if (taps.length > 1) setBpm(Math.round(60000 / ((taps[taps.length - 1] - taps[0]) / (taps.length - 1)))); } }, '👆 Tap');
    const sel = h('select', { onchange: (e) => { beats = +e.target.value; drawLights(); if (playing) { stopSeq(); start(); } } },
      ...[2, 3, 4, 6].map((n) => h('option', { value: n, selected: n === 4 ? true : null }, `${n} tempos`)));
    return h('div', { class: 'metronome' + (compact ? ' compact' : '') }, lights,
      h('div', { class: 'row center' }, h('button', { class: 'ghost', onclick: () => setBpm(bpm - 5) }, '−5'), val, h('span', { class: 'muted' }, 'bpm'), h('button', { class: 'ghost', onclick: () => setBpm(bpm + 5) }, '+5')),
      compact ? null : range, h('div', { class: 'row center' }, btn, compact ? null : tap, compact ? null : sel));
  }

  // ---------- Ritmo (batida) ----------
  const COUNT = { 1: (b) => [`${b + 1}`], 2: (b) => [`${b + 1}`, 'e'], 3: (b) => [`${b + 1}`, 'e', 'a'], 4: (b) => [`${b + 1}`, 'i', 'e', 'a'] };
  const ARROW = { D: '↓', U: '↑', X: '✕', '.': '·', B: 'P', M: '↓', b: 'p' };
  function strumWidget(st) {
    const sub = st.sub || 2; const pat = st.pattern.replace(/\s/g, '').split('');
    const beats = st.beats || Math.round(pat.length / sub);
    const chords = st.chords || []; const per = st.bars || 1;
    let bpm = st.bpm || 70;
    const cells = pat.map((c, i) => h('div', { class: 'sc ' + (c === '.' ? 'rest' : '') },
      h('span', { class: 'sc-arrow' + (c === 'M' ? ' pm' : '') }, ARROW[c] || c), h('small', {}, COUNT[sub] ? COUNT[sub](Math.floor(i / sub))[i % sub] : i + 1)));
    const grid = h('div', { class: 'strum-grid', style: `grid-template-columns: repeat(${pat.length}, 1fr)` }, ...cells);
    const chordNow = h('div', { class: 'strum-chord' }, chords.length ? h('div', { html: chordSVG(chords[0]) }) : null);
    const seqRow = chords.length > 1 ? h('div', { class: 'chips' }, ...chords.map((c) => h('span', { class: 'chip' }, chordLabel(c)))) : null;
    const withClick = h('input', { type: 'checkbox', checked: true });
    const val = h('b', {}, String(bpm));
    const btn = h('button', { class: 'primary' }, '▶ Tocar');
    let playing = false;
    btn.onclick = () => {
      if (playing) return stopSeq();
      playing = true; btn.textContent = '■ Parar';
      playSeq({ bpm: () => bpm, steps: pat.length, sub,
        onEvent: (i, bar, t, len) => {
          const ch = chords.length ? chords[Math.floor(bar / per) % chords.length] : null;
          if (withClick.checked && i % sub === 0) click(t, i === 0);
          const c = pat[i]; if (!ch) return;
          if (c === 'D' || c === 'U') strumChord(ch, t, c);
          else if (c === 'M') strumChord(ch, t, 'D', { mute: true, gain: 0.35 });
          else if (c === 'X') chuck(t);
          else if (c === 'B' || c === 'b') { const ci = chordInfo(ch); const s = c === 'B' ? ci.bass : ci.alt; const f = (c === 'b' && ci.altFret != null) ? ci.altFret : ci.frets[6 - s]; pluck(midiAt(s, f == null ? 0 : f), t, { string: s, gain: 0.4 }); }
        },
        onVisual: (i, bar) => {
          cells.forEach((x, k) => x.classList.toggle('on', k === i));
          if (chords.length && i === 0) {
            const k = Math.floor(bar / per) % chords.length;
            chordNow.innerHTML = chordSVG(chords[k]);
            if (seqRow) [...seqRow.children].forEach((x, j) => x.classList.toggle('on', j === k));
          }
        },
        onStop: () => { playing = false; btn.textContent = '▶ Tocar'; cells.forEach((x) => x.classList.remove('on')); } });
    };
    return h('div', { class: 'strum' },
      h('div', { class: 'strum-top' }, chordNow, h('div', { class: 'strum-legend muted small', html: '↓ para baixo · ↑ para cima · · mão passa sem tocar · ✕ abafa com a palma' + (pat.includes('B') ? ' · P polegar no baixo' : '') + (pat.includes('M') ? ' · ↓ sublinhado: palm mute' : '') })),
      seqRow, grid,
      h('div', { class: 'row center' }, h('button', { class: 'ghost', onclick: () => { bpm = Math.max(40, bpm - 5); val.textContent = bpm; } }, '−'), val, h('span', { class: 'muted' }, 'bpm'),
        h('button', { class: 'ghost', onclick: () => { bpm = Math.min(200, bpm + 5); val.textContent = bpm; } }, '+'), btn,
        h('label', { class: 'small' }, withClick, ' metrônomo')));
  }

  // ---------- Tablatura (dedilhado, riffs, escalas) ----------
  // tokens: "5:3" corda:casa · "5:3+1:0" juntas · "." pausa · "|" barra · sufixos h p / b (técnica)
  // em dedilhados: "p5", "i3", "pB" (baixo do acorde), "pA" (baixo alternado), "p5+a1"
  function parseTab(src, chords) {
    const cols = []; let bar = 0;
    const toks = src.trim().split(/\s+/);
    const rounds = chords && chords.length ? chords : [null];
    rounds.forEach((ch) => {
      toks.forEach((tk) => {
        if (tk === '|') { if (cols.length) cols[cols.length - 1].barEnd = true; bar++; return; }
        if (tk === '.') { cols.push({ notes: [], chord: ch }); return; }
        const notes = tk.split('+').map((p) => {
          let m = /^([pima])([1-6BA])$/.exec(p);
          if (m) {
            const ci = ch ? chordInfo(ch) : null;
            const s = m[2] === 'B' ? ci.bass : m[2] === 'A' ? ci.alt : +m[2];
            const f = !ci ? 0 : (m[2] === 'A' && ci.altFret != null) ? ci.altFret : ci.frets[6 - s];
            return { string: s, fret: f == null ? 0 : f, finger: m[1] };
          }
          m = /^([1-6]):(\d+)([hp\/b~]?)$/.exec(p); if (!m) throw new Error('token de tab inválido: ' + p);
          return { string: +m[1], fret: +m[2], tech: m[3] || '' };
        });
        cols.push({ notes, chord: ch });
      });
      if (cols.length) cols[cols.length - 1].barEnd = true;
    });
    return cols;
  }
  function tabWidget(st) {
    const cols = parseTab(st.tab || st.pattern, st.chords);
    const sub = st.sub || 2; let bpm = st.bpm || 70;
    const wrap = h('div', { class: 'tab-wrap' });
    const table = h('div', { class: 'tab', style: `grid-template-columns: 34px repeat(${cols.length}, minmax(26px, 1fr))` });
    const colEls = cols.map(() => []);
    const labels = ['e', 'B', 'G', 'D', 'A', 'E'];
    const showFingers = cols.some((c) => c.notes.some((n) => n.finger));
    const showChord = st.chords && st.chords.length > 0;
    if (showChord) { table.append(h('div', { class: 'tab-lab' }, '')); cols.forEach((c, i) => { const el = h('div', { class: 'tab-ch' }, i === 0 || cols[i - 1].chord !== c.chord ? chordLabel(c.chord) : ''); colEls[i].push(el); table.append(el); }); }
    const anyTech = cols.some((c) => c.notes.some((n) => n.tech));
    if (anyTech) { table.append(h('div', { class: 'tab-lab' }, '')); cols.forEach((c, i) => { const t = c.notes.map((n) => n.tech).filter(Boolean).join(''); const el = h('div', { class: 'tab-tech' }, t === '/' ? '/' : t === 'b' ? '↗' : t); colEls[i].push(el); table.append(el); }); }
    for (let s = 1; s <= 6; s++) {
      table.append(h('div', { class: 'tab-lab' }, labels[s - 1]));
      cols.forEach((c, i) => {
        const n = c.notes.find((x) => x.string === s);
        const el = h('div', { class: 'tab-cell' + (c.barEnd ? ' bar' : '') }, n ? h('span', {}, String(n.fret)) : '');
        colEls[i].push(el); table.append(el);
      });
    }
    if (showFingers) { table.append(h('div', { class: 'tab-lab' }, 'dedo')); cols.forEach((c, i) => { const el = h('div', { class: 'tab-fing' }, c.notes.map((n) => n.finger).filter(Boolean).join('+')); colEls[i].push(el); table.append(el); }); }
    wrap.append(table);
    const val = h('b', {}, String(bpm)); const btn = h('button', { class: 'primary' }, '▶ Tocar');
    const loop = h('input', { type: 'checkbox', checked: st.loop ? true : null });
    let playing = false;
    btn.onclick = () => {
      if (playing) return stopSeq();
      playing = true; btn.textContent = '■ Parar';
      playSeq({ bpm: () => bpm, sub, total: loop.checked ? null : cols.length, steps: cols.length,
        onEvent: (i, b, t) => cols[i].notes.forEach((n) => pluck(midiAt(n.string, n.fret), t, { string: n.string, gain: 0.38, bend: n.tech === 'b' ? 2 : 0 })),
        onVisual: (i) => { colEls.forEach((els, k) => els.forEach((e) => e.classList.toggle('on', k === i))); const el = colEls[i][colEls[i].length - 1]; if (el && wrap.scrollWidth > wrap.clientWidth) { if (i === 0) wrap.scrollLeft = 0; else if (el.offsetLeft + el.offsetWidth > wrap.scrollLeft + wrap.clientWidth - 20) wrap.scrollLeft = el.offsetLeft - 60; } },
        onStop: () => { playing = false; btn.textContent = '▶ Tocar'; colEls.forEach((els) => els.forEach((e) => e.classList.remove('on'))); } });
    };
    return h('div', { class: 'tabbox' }, st.chords && st.chords.length ? h('div', { class: 'chord-row' }, ...[...new Set(st.chords)].map((c) => chordCard(c))) : null, wrap,
      h('div', { class: 'row center' }, h('button', { class: 'ghost', onclick: () => { bpm = Math.max(30, bpm - 5); val.textContent = bpm; } }, '−'), val, h('span', { class: 'muted' }, 'bpm'),
        h('button', { class: 'ghost', onclick: () => { bpm = Math.min(220, bpm + 5); val.textContent = bpm; } }, '+'), btn, h('label', { class: 'small' }, loop, ' repetir')),
      h('p', { class: 'muted small' }, 'Linhas = cordas (e = 1ª, Mi aguda, em cima; E = 6ª, Mi grave, embaixo). Números = casa (0 = corda solta).' + (showFingers ? ' p = polegar, i = indicador, m = médio, a = anelar.' : '')));
  }

  // ---------- Melodia (sax) ----------
  // tokens: "G4" (1 tempo) · "G4:2" (2 tempos) · "R:1" pausa · "|" barra
  function parseMelody(src) {
    return src.trim().split(/\s+/).filter((t) => t !== '|').map((t) => { const [n, d] = t.split(':'); return { note: n === 'R' ? null : n, beats: d ? eval_(d) : 1 }; });
  }
  function eval_(d) { if (d.includes('/')) { const [a, b] = d.split('/'); return +a / +b; } return +d; }
  const FRAC = { 0.25: '¼', 0.5: '½', 0.75: '¾', 1.5: '1½', 2.5: '2½', 3.5: '3½' };
  function beatsLabel(x) { const r = Math.round(x * 1000) / 1000; if (FRAC[r]) return FRAC[r]; if (Math.abs(r - 1 / 3) < 0.01) return '⅓'; if (Math.abs(r - 2 / 3) < 0.01) return '⅔'; return String(r); }
  function melodyWidget(st) {
    const notes = parseMelody(st.notes); let bpm = st.bpm || 72;
    const diagram = h('div', { class: 'mel-diagram', html: saxSVG(notes.find((n) => n.note).note) });
    const label = h('div', { class: 'mel-now' }, '');
    const chips = notes.map((n) => h('button', { class: 'mel-chip' + (n.note ? '' : ' rest'), onclick: () => { if (n.note) { diagram.innerHTML = saxSVG(n.note); label.textContent = `${ptName(n.note)} (${pretty(n.note)})`; playSax(n.note, 0.6); } } },
      h('b', {}, n.note ? ptName(n.note) : '𝄽'), h('small', {}, n.note ? pretty(n.note) : 'pausa'), h('i', {}, beatsLabel(n.beats))));
    const val = h('b', {}, String(bpm)); const btn = h('button', { class: 'primary' }, '▶ Ouvir');
    const withClick = h('input', { type: 'checkbox', checked: true });
    let playing = false;
    btn.onclick = () => {
      if (playing) return stopSeq();
      playing = true; btn.textContent = '■ Parar';
      // contagem de 1 compasso antes
      const count = withClick.checked ? 4 : 0;
      playSeq({ bpm: () => bpm, total: notes.length + count, dur: (i) => (i < count ? 1 : notes[i - count].beats),
        onEvent: (i, b, t, len) => { if (i < count) { click(t, i === 0); return; } const n = notes[i - count]; if (n.note) horn(concertOf(n.note), t, len * 0.92); },
        onVisual: (i) => { const k = i - count; chips.forEach((c, j) => c.classList.toggle('on', j === k)); const n = notes[k]; if (n && n.note) { diagram.innerHTML = saxSVG(n.note); label.textContent = `${ptName(n.note)} (${pretty(n.note)})`; } else if (k < 0) label.textContent = `contagem: ${i + 1}`; },
        onStop: () => { playing = false; btn.textContent = '▶ Ouvir'; chips.forEach((c) => c.classList.remove('on')); } });
    };
    return h('div', { class: 'melody' }, h('div', { class: 'mel-top' }, diagram, h('div', {}, label, h('div', { class: 'mel-chips' }, ...chips))),
      h('div', { class: 'row center' }, h('button', { class: 'ghost', onclick: () => { bpm = Math.max(30, bpm - 5); val.textContent = bpm; } }, '−'), val, h('span', { class: 'muted' }, 'bpm'),
        h('button', { class: 'ghost', onclick: () => { bpm = Math.min(220, bpm + 5); val.textContent = bpm; } }, '+'), btn, h('label', { class: 'small' }, withClick, ' contar 4 antes')),
      h('p', { class: 'muted small' }, 'O número embaixo de cada nota é a duração em tempos (1 = semínima, 2 = mínima, 4 = semibreve, ½ = colcheia). Toque numa nota para ver a digitação e ouvir. Notas escritas para sax alto.'));
  }

  // ---------- Curso de música (registro, estado, telas) ----------
  function makeCourse(def) {
    const CID = def.id; const isSax = def.instrument === 'sax';
    const blank = () => ({ done: {}, history: [], settings: {}, started: today() });
    let state = blank();
    const load = () => { try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(Plat.courseKey(CID)) || '{}')); } catch { state = blank(); } };
    const save = () => localStorage.setItem(Plat.courseKey(CID), JSON.stringify(state));
    const go = (v) => { location.hash = `#${CID}/${v}`; };
    const LESSONS = [];
    def.levels.forEach((lv) => { lv.lessons.forEach((L) => { L.level = lv; LESSONS.push(L); L.day = LESSONS.length; }); });
    const TOTAL = LESSONS.length;
    const doneCount = () => LESSONS.filter((L) => state.done[L.id]).length;
    const pctDone = () => Math.round((doneCount() / TOTAL) * 1000) / 10;
    const nextLesson = () => LESSONS.find((L) => !state.done[L.id]);
    const levelPct = (lv) => Math.round((lv.lessons.filter((L) => state.done[L.id]).length / lv.lessons.length) * 100);
    function streak() {
      const days = new Set(state.history.map((x) => x.date)); let s = 0; const d = new Date();
      if (!days.has(today())) d.setDate(d.getDate() - 1);
      while (days.has(d.toISOString().slice(0, 10))) { s++; d.setDate(d.getDate() - 1); }
      return s;
    }
    function ring(pct) {
      const r = 60, c = 2 * Math.PI * r;
      return h('div', { class: 'ring', html: `<svg viewBox="0 0 150 150" width="150" height="150"><circle cx="75" cy="75" r="${r}" class="ring-bg"/><circle cx="75" cy="75" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg><div class="ring-label"><b>${pct}%</b><small>do curso</small></div>` });
    }

    // Execução da aula
    let run = null; let timerInt = null;
    function startLesson(L) { run = { L, i: 0, ok: 0, total: 0, start: Date.now(), wrong: [] }; if (location.hash !== `#${CID}/aula`) go('aula'); else renderRun(); }
    function cleanup() { clearInterval(timerInt); stopSeq(); stopTuner(); }
    function renderRun() {
      const main = document.getElementById('main'); main.innerHTML = ''; cleanup();
      if (!run) return go('hoje');
      const { L, i } = run; const steps = L.steps;
      main.append(h('div', { class: 'lesson-head' }, h('small', {}, `Aula ${L.day} · ${L.level.title}`), h('h2', {}, L.title)),
        h('div', { class: 'runbar' }, h('button', { class: 'ghost', onclick: () => { if (confirm('Sair da aula? O resultado desta aula não será salvo.')) { run = null; go('hoje'); } } }, '✕'),
          h('div', { class: 'progress' }, h('div', { style: `width:${(i / steps.length) * 100}%` })), h('span', { class: 'timer', id: 'timer' }, '0:00')));
      const tick = () => { const s = Math.floor((Date.now() - run.start) / 1000); const el = document.getElementById('timer'); if (el) el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / 15:00`; };
      tick(); timerInt = setInterval(tick, 1000);
      const card = h('div', { class: 'card step' }); main.append(card);
      if (i >= steps.length) return renderResult(card);
      const next = (graded, correct, info) => { stopSeq(); stopTuner(); if (graded) { run.total++; if (correct) run.ok++; else if (info) run.wrong.push(info); } run.i++; renderRun(); window.scrollTo(0, 0); };
      const st = steps[i];
      (STEP[st.t] || STEP.text)(card, st, next);
    }
    const cont = (fn, label = 'Continuar →') => h('button', { class: 'primary', onclick: fn }, label);
    const selfRate = (card, st, next, label) => card.append(h('div', { class: 'fb' }, h('p', {}, label || 'Como foi?'),
      h('div', { class: 'row' }, h('button', { class: 'primary', onclick: () => next(true, true) }, '✔ Consegui'), h('button', { class: 'ghost', onclick: () => next(true, false, { q: st.title || 'Prática', a: 'repetir com calma' }) }, '✘ Preciso treinar mais'))));
    const STEP = {
      text(card, st, next) { card.append(h('h3', {}, st.title || ''), h('div', { class: 'theory', html: st.html || '' }), cont(() => next(false))); },
      chords(card, st, next) {
        card.append(h('h3', {}, st.title || 'Acordes'), st.html ? h('div', { class: 'theory', html: st.html }) : null,
          h('div', { class: 'chord-row' }, ...st.chords.map((c) => h('div', { class: 'chord-wrap' }, chordCard(c), h('div', { class: 'row center tight' },
            h('button', { class: 'icon', onclick: () => playChord(c) }, '↓ batida'), h('button', { class: 'icon', onclick: () => arpeggio(c, ac().currentTime + 0.02) }, '♪ nota a nota'))))),
          h('p', { class: 'muted small' }, 'Números = dedos da mão esquerda (1 indicador, 2 médio, 3 anelar, 4 mínimo). ○ = corda solta, × = não tocar. Barra = pestana.'),
          cont(() => next(false)));
      },
      strum(card, st, next) { card.append(h('h3', {}, '🥁 ' + (st.title || 'Ritmo')), st.html ? h('div', { class: 'theory', html: st.html }) : null, strumWidget(st), cont(() => next(false), 'Treinei, continuar →')); },
      tab(card, st, next) { card.append(h('h3', {}, '🎼 ' + (st.title || 'Tablatura')), st.html ? h('div', { class: 'theory', html: st.html }) : null, tabWidget(st), cont(() => next(false), 'Treinei, continuar →')); },
      pick(card, st, next) { card.append(h('h3', {}, '🖐️ ' + (st.title || 'Dedilhado')), st.html ? h('div', { class: 'theory', html: st.html }) : null, tabWidget(st), cont(() => next(false), 'Treinei, continuar →')); },
      tuner(card, st, next) { card.append(h('h3', {}, '🎚️ ' + (st.title || 'Afinador')), st.html ? h('div', { class: 'theory', html: st.html }) : null, tunerWidget(def.instrument, { target: st.target }), cont(() => next(false))); },
      fingering(card, st, next) {
        card.append(h('h3', {}, '🎷 ' + (st.title || 'Digitação')), st.html ? h('div', { class: 'theory', html: st.html }) : null,
          h('div', { class: 'finger-row' }, ...st.notes.map((n) => fingerCard(n))),
          h('p', { class: 'muted small' }, 'Círculos cheios = chaves apertadas. 1-2-3 = mão esquerda (indicador, médio, anelar); 4-5-6 = mão direita. 8va = chave de oitava (polegar esquerdo). Toque num diagrama para ouvir.'),
          cont(() => next(false)));
      },
      melody(card, st, next) { card.append(h('h3', {}, '🎶 ' + (st.title || 'Melodia')), st.html ? h('div', { class: 'theory', html: st.html }) : null, melodyWidget(st), cont(() => next(false), 'Treinei, continuar →')); },
      practice(card, st, next) {
        let left = Math.round((st.minutes || 3) * 60); let iv = null;
        const clock = h('div', { class: 'practice-clock' }, `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`);
        const startBtn = h('button', { class: 'ghost', onclick: () => {
          if (iv) { clearInterval(iv); iv = null; startBtn.textContent = '▶ Retomar'; return; }
          startBtn.textContent = '⏸ Pausar';
          iv = setInterval(() => { left--; clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; if (left <= 0) { clearInterval(iv); iv = null; clock.textContent = '✔ Tempo!'; click(ac().currentTime, true); } }, 1000);
        } }, '▶ Iniciar cronômetro');
        card.append(h('h3', {}, '⏱️ ' + (st.title || 'Prática')), h('div', { class: 'theory', html: st.html || '' }), h('div', { class: 'row center' }, clock, startBtn));
        if (st.bpm) card.append(h('p', { class: 'muted small' }, 'Metrônomo:'), metronomeWidget(st.bpm, { compact: true }));
        if (st.chords) card.append(h('div', { class: 'chord-row' }, ...st.chords.map((c) => chordCard(c))));
        if (st.notes) card.append(h('div', { class: 'finger-row' }, ...st.notes.map((n) => fingerCard(n))));
        const orig = next; selfRate(card, st, (...a) => { clearInterval(iv); orig(...a); }, 'Quando terminar, avalie com sinceridade:');
      },
      quiz(card, st, next) {
        card.append(h('p', { class: 'prompt' }, st.title || 'Pergunta'), h('div', { class: 'big' }, st.q));
        let play = null;
        if (st.play) {
          play = () => { const p = st.play; const t = ac().currentTime + 0.05;
            if (p.chord) strumChord(p.chord, t, 'D', { gap: 0.03 });
            if (p.chords) p.chords.forEach((c, k) => strumChord(c, t + k * 1.1, 'D', { gap: 0.03 }));
            if (p.note) (isSax ? horn(concertOf(p.note), t, 1.2) : pluck(midiOf(p.note), t, { gain: 0.4 }));
            if (p.notes) p.notes.forEach((n, k) => (isSax ? horn(concertOf(n), t + k * 0.6, 0.55) : pluck(midiOf(n), t + k * 0.5, { gain: 0.4 })));
            if (p.concert) { const off = p.notes ? p.notes.length * 0.6 + 0.4 : 0; p.concert.forEach((n, k) => horn(midiOf(n), t + off + k * 0.6, 0.55)); }
          };
          card.append(h('div', { class: 'row center' }, h('button', { class: 'big-btn', onclick: play }, '🔊 Ouvir')));
        }
        if (st.chord) card.append(h('div', { class: 'chord-row' }, h('div', { html: chordSVG(st.chord) })));
        if (st.sax) card.append(h('div', { class: 'finger-row' }, h('div', { html: saxSVG(st.sax) })));
        const answer = st.opts[0]; const opts = h('div', { class: 'opts' });
        (st.keep ? st.opts : shuffle(st.opts)).forEach((o) => opts.append(h('button', { class: 'opt', onclick: (e) => {
          [...opts.children].forEach((b) => { b.disabled = true; if (b.textContent === answer) b.classList.add('right'); });
          const ok = o === answer; if (!ok) e.target.classList.add('wrong');
          card.append(h('div', { class: 'fb ' + (ok ? 'ok' : 'bad') }, h('div', { html: (ok ? '✔ Isso!' : `✘ Resposta certa: <b>${answer}</b>.`) + (st.why ? `<p class="small">${st.why}</p>` : '') }), cont(() => next(true, ok, { q: st.q, a: answer }))));
        } }, o)));
        card.append(opts);
      }
    };
    function renderResult(card) {
      clearInterval(timerInt);
      const { L, ok, total, start, wrong } = run;
      const pct = total ? Math.round((ok / total) * 100) : 100; const mins = Math.max(1, Math.round((Date.now() - start) / 60000)); const passed = pct >= 60;
      if (passed) { const prev = state.done[L.id]; state.done[L.id] = { score: Math.max(pct, prev ? prev.score : 0), date: prev ? prev.date : today(), last: today(), times: (prev ? prev.times : 0) + 1 }; }
      state.history.unshift({ date: today(), id: L.id, title: L.title, score: pct, mins, passed }); save();
      card.append(h('div', { class: 'result' }, h('div', { class: 'big-emoji' }, passed ? '🎉' : '💪'),
        h('h3', {}, passed ? 'Muito bem! Aula concluída.' : 'Quase! Treine mais um pouco e refaça a aula.'),
        h('p', {}, `Resultado: ${ok} de ${total} (${pct}%) · Tempo: ${mins} min`), h('p', {}, `Progresso do curso: ${pctDone()}%`),
        L.homework ? h('div', { class: 'review' }, h('b', {}, '📝 Para treinar até a próxima aula: '), L.homework) : null,
        wrong.length ? h('div', { class: 'review' }, h('b', {}, 'Para revisar:'), h('ul', {}, ...wrong.map((w) => h('li', {}, `${w.q} → `, h('b', {}, w.a))))) : null,
        h('div', { class: 'row center' }, !passed ? h('button', { class: 'primary', onclick: () => startLesson(L) }, 'Refazer') : null,
          h('button', { class: passed ? 'primary' : 'ghost', onclick: () => { run = null; go('hoje'); } }, 'Voltar ao início'))));
    }
    function lessonBtn(L) {
      const d = state.done[L.id]; const nx = nextLesson();
      return h('button', { class: 'lesson' + (d ? ' done' : '') + (nx === L ? ' next' : ''), onclick: () => startLesson(L) },
        h('span', {}, L.icon || def.icon), h('span', {}, L.title), h('small', {}, d ? `✓ ${d.score}%` : `Aula ${L.day}`));
    }
    const stat = (v, l) => h('div', { class: 'stat' }, h('b', {}, String(v)), h('small', {}, l));

    const VIEWS = {
      hoje() {
        const nx = nextLesson(); const left = TOTAL - doneCount();
        const end = new Date(); end.setDate(end.getDate() + left);
        return [
          h('section', { class: 'card hero' }, ring(pctDone()), h('div', {}, h('h2', {}, def.headline),
            h('p', {}, `${doneCount()} de ${TOTAL} aulas concluídas · faltam ${left}.`),
            h('p', {}, `🔥 Sequência: ${streak()} dia(s)`),
            left ? h('p', { class: 'muted' }, `Com 1 aula de 15 min por dia (mais o tempo de prática livre), você termina por volta de ${end.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}.`) : h('p', {}, '🏆 Curso completo!'))),
          nx ? h('section', { class: 'card today' }, h('small', {}, `Aula de hoje · ${nx.day} de ${TOTAL} · ${nx.level.title}`),
            h('h3', {}, `${nx.icon || def.icon} ${nx.title}`), h('p', { class: 'muted' }, nx.goal || ''),
            h('button', { class: 'primary big-btn', onclick: () => startLesson(nx) }, '▶ Começar a aula')) : null,
          h('section', { class: 'card' }, h('h3', {}, 'Progresso por nível'),
            ...def.levels.map((lv) => h('div', { class: 'lvbar' }, h('span', { class: 'lvname' }, lv.short), h('div', { class: 'progress' }, h('div', { style: `width:${levelPct(lv)}%` })), h('span', {}, levelPct(lv) + '%')))),
          h('section', { class: 'card' }, h('h3', {}, 'Ferramentas'), h('div', { class: 'row' },
            h('button', { class: 'ghost', onclick: () => go('afinador') }, '🎚️ Afinador'),
            h('button', { class: 'ghost', onclick: () => go('metronomo') }, '🥁 Metrônomo'),
            h('button', { class: 'ghost', onclick: () => go(isSax ? 'digitacao' : 'acordes') }, isSax ? '🎷 Tabela de digitação' : '🎸 Dicionário de acordes')),
            def.tip ? h('p', { class: 'muted small' }, def.tip) : null)
        ];
      },
      curso() {
        return [h('h2', {}, 'Mapa do curso'), h('p', { class: 'muted' }, def.mapIntro),
          ...def.levels.map((lv) => h('section', { class: 'card' }, h('h3', {}, `${lv.title} — ${levelPct(lv)}%`), h('p', { class: 'muted' }, lv.desc),
            h('div', { class: 'lessons' }, ...lv.lessons.map(lessonBtn))))];
      },
      afinador() {
        return [h('h2', {}, '🎚️ Afinador'), h('section', { class: 'card' }, tunerWidget(def.instrument)),
          isSax ? null : h('section', { class: 'card' }, h('h3', {}, 'Afinar de ouvido (sem microfone)'), h('div', { class: 'theory', html: def.earTuning || '' }))];
      },
      metronomo() { return [h('h2', {}, '🥁 Metrônomo'), h('section', { class: 'card' }, metronomeWidget(state.settings.bpm || 80)), h('section', { class: 'card theory', html: METRO_TIPS })]; },
      acordes() {
        const groups = def.chordGroups || [];
        return [h('h2', {}, '🎸 Dicionário de acordes'), h('p', { class: 'muted' }, 'Toque num acorde para ouvir. Os números indicam os dedos da mão esquerda.'),
          ...groups.map(([title, list]) => h('section', { class: 'card' }, h('h3', {}, title), h('div', { class: 'chord-row' }, ...list.map((c) => chordCard(c)))))];
      },
      digitacao() {
        const notes = Object.keys(SAX_FING);
        return [h('h2', {}, '🎷 Tabela de digitação · sax alto'), h('p', { class: 'muted' }, 'Notas escritas (as da partitura do sax alto). Toque para ouvir o som real. O sax alto é afinado em Mi♭: o Dó escrito soa Mi♭.'),
          h('section', { class: 'card' }, h('h3', {}, 'Registro grave e médio'), h('div', { class: 'finger-row' }, ...notes.slice(0, 16).map((n) => fingerCard(n)))),
          h('section', { class: 'card' }, h('h3', {}, 'Registro agudo (com a chave de oitava) e chaves de palma'), h('div', { class: 'finger-row' }, ...notes.slice(16).map((n) => fingerCard(n))))];
      },
      historico() {
        const mins = state.history.reduce((a, x) => a + (x.mins || 0), 0);
        return [h('h2', {}, '📈 Progresso'),
          h('section', { class: 'card stats' }, stat(pctDone() + '%', 'do curso'), stat(doneCount() + '/' + TOTAL, 'aulas'), stat(streak(), 'dias seguidos'), stat(Math.round(mins / 60 * 10) / 10 + ' h', 'em aula')),
          h('section', { class: 'card' }, h('h3', {}, 'Aulas feitas'),
            state.history.length ? h('table', { class: 'hist' }, h('tr', {}, h('th', {}, 'Data'), h('th', {}, 'Aula'), h('th', {}, 'Nota'), h('th', {}, 'Min')),
              ...state.history.slice(0, 200).map((x) => h('tr', { class: x.passed ? '' : 'fail' }, h('td', {}, new Date(x.date + 'T12:00:00').toLocaleDateString('pt-BR')), h('td', {}, x.title), h('td', {}, x.score + '%'), h('td', {}, x.mins)))) : h('p', { class: 'muted' }, 'Nenhuma aula ainda. Comece pela aula de hoje!')),
          h('section', { class: 'card' }, h('h3', {}, 'Backup'), h('p', { class: 'muted' }, 'O backup de todos os seus cursos fica no seu perfil.'),
            h('div', { class: 'row' }, h('a', { href: '#perfil', class: 'btnlike' }, '👤 Abrir meu perfil'),
              h('button', { class: 'ghost danger', onclick: () => { if (confirm(`Apagar o progresso de ${def.title}?`)) { state = blank(); save(); Plat.render(); } } }, 'Zerar este curso')))];
      }
    };
    Plat.register({
      id: CID, title: def.title, icon: def.icon, color: def.color, desc: def.desc,
      brand: h('span', {}, def.brandName, ' ', h('b', {}, def.brandSub)),
      nav: [['hoje', 'Hoje'], ['curso', 'Curso'], ['afinador', 'Afinador'], ['metronomo', 'Metrônomo'], isSax ? ['digitacao', 'Digitação'] : ['acordes', 'Acordes'], ['historico', 'Progresso']],
      init: load,
      leave: () => { cleanup(); run = null; },
      render(view, main) {
        cleanup();
        if (view === 'aula') { if (run) renderRun(); else go('hoje'); return; }
        run = null; main.innerHTML = '';
        (VIEWS[view] || VIEWS.hoje)().forEach((el) => el && main.append(el));
      },
      summary: () => ({ pct: Math.round(pctDone()), done: doneCount(), total: TOTAL })
    });
  }

  const METRO_TIPS = `<h3>Como estudar com metrônomo</h3><ul>
<li>Comece <b>devagar</b>, num andamento em que você erra pouco. Velocidade vem da repetição limpa.</li>
<li>Quando tocar 3 vezes seguidas sem erro, suba <b>5 bpm</b>.</li>
<li>Toque junto com o clique: a batida para baixo (ou a nota) cai exatamente no “tic”.</li>
<li>Use o <b>Tap</b> para descobrir o andamento de uma música: toque no botão no ritmo dela.</li></ul>`;

  window.Music = { makeCourse, midiOf, chordSVG, saxSVG, SAX_FING };
})();
