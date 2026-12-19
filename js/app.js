/* Curso de Italiano A0 → B1 — curso da plataforma, progresso salvo por usuário no navegador (localStorage). */
(function () {
  'use strict';

  // ---------- Utilidades ----------
  const $ = (sel, el = document) => el.querySelector(sel);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const lines = (s) => (s || '').split('\n').map((l) => l.trim()).filter(Boolean);
  const today = () => new Date().toISOString().slice(0, 10);
  const fmtDate = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR');

  const stripAccents = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const norm = (s) => (s || '').toLowerCase().replace(/[’`´]/g, "'").replace(/[.,!?;:"«»()¿¡…-]/g, ' ').replace(/\s+/g, ' ').trim();
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  // Retorna {ok, level: 'exact'|'accent'|'close'|'wrong', best}
  function check(input, answers, { lenient = false } = {}) {
    const ni = norm(input);
    let best = answers[0], bestSim = -1;
    for (const a of answers) {
      const na = norm(a);
      if (ni === na) return { ok: true, level: 'exact', best: a };
      if (stripAccents(ni) === stripAccents(na)) return { ok: true, level: 'accent', best: a };
      const sim = 1 - lev(stripAccents(ni), stripAccents(na)) / Math.max(na.length, 1);
      if (sim > bestSim) { bestSim = sim; best = a; }
    }
    if (lenient && bestSim >= 0.85) return { ok: true, level: 'close', best };
    return { ok: false, level: 'wrong', best };
  }

  // ---------- Voz (síntese e reconhecimento) ----------
  // iOS/Safari: as vozes carregam de forma assíncrona, a primeira fala precisa vir de um toque,
  // cancel() seguido de speak() no mesmo instante pode engolir a fala, e o objeto da fala
  // precisa ficar referenciado até terminar (senão é descartado e fica mudo).
  const synth = window.speechSynthesis || null;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let itVoice = null; let voicesLoaded = false; let unlocked = false;
  const live = new Set();
  function pickVoice() {
    const vs = synth ? synth.getVoices() : [];
    if (vs.length) voicesLoaded = true;
    const it = vs.filter((v) => /^it([-_]|$)/i.test(v.lang));
    itVoice = it.find((v) => /alice|federica|emma|google|luca|elsa|paola/i.test(v.name) && !/eloquence|novelty/i.test(v.voiceURI || '')) || it[0] || null;
  }
  if (synth) {
    pickVoice();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice); else synth.onvoiceschanged = pickVoice;
    // Algumas versões do iOS nunca disparam voiceschanged: tenta de novo algumas vezes.
    let tries = 0; const poll = setInterval(() => { pickVoice(); if (voicesLoaded || ++tries > 20) clearInterval(poll); }, 250);
    // Destrava o áudio no primeiro toque (exigência do iOS).
    const unlock = () => {
      if (unlocked) return; unlocked = true;
      const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.onend = u.onerror = () => {};
      synth.speak(u);
    };
    ['touchend', 'click', 'keydown'].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, once: true }));
  }
  function utter(text, rate) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = itVoice ? itVoice.lang : 'it-IT'; if (itVoice) u.voice = itVoice;
    u.rate = rate || state.settings.rate || 0.95; u.volume = 1;
    live.add(u);
    u.onend = () => live.delete(u);
    u.onerror = (e) => {
      live.delete(u);
      if (e.error === 'interrupted' || e.error === 'canceled') return;
      alertOnce(isIOS ? 'Não consegui tocar o áudio. Tire o iPhone do modo silencioso e confira o volume. Se continuar, baixe a voz italiana em Ajustes › Acessibilidade › Conteúdo Falado › Vozes › Italiano.'
        : 'Não consegui tocar o áudio (' + e.error + '). Verifique o volume e se há uma voz italiana instalada.');
    };
    return u;
  }
  function speakQueue(texts, rate) {
    if (!synth) return alertOnce('Seu navegador não tem síntese de voz. Use Safari, Chrome ou Edge.');
    if (!voicesLoaded) pickVoice();
    if (!itVoice && voicesLoaded) alertOnce(isIOS ? 'Sem voz italiana no iPhone: vá em Ajustes › Acessibilidade › Conteúdo Falado › Vozes › Italiano e baixe uma voz (ex.: Alice).' : 'Nenhuma voz italiana instalada; o áudio pode sair com sotaque errado.');
    const go = () => { texts.forEach((t) => synth.speak(utter(t, rate))); if (synth.paused) synth.resume(); };
    if (live.size) { live.clear(); synth.cancel(); setTimeout(go, isIOS ? 120 : 30); } else go();
  }
  function say(text, rate) { speakQueue([text.replace(/^[^:]{1,20}:\s*/, '')], rate); }
  function stopSpeech() { if (synth) synth.cancel(); }
  let alerted = false;
  function alertOnce(msg) { if (!alerted) { alerted = true; toast(msg); } }
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(onText, btn) {
    if (!Rec) { toast('Reconhecimento de voz indisponível neste navegador (funciona no Chrome/Edge). Digite a resposta.'); return; }
    const r = new Rec(); r.lang = 'it-IT'; r.interimResults = false; r.maxAlternatives = 1;
    btn.classList.add('rec'); btn.textContent = '● Ouvindo…';
    r.onresult = (e) => onText(e.results[0][0].transcript);
    r.onend = () => { btn.classList.remove('rec'); btn.textContent = '🎤 Falar'; };
    r.onerror = () => toast('Não consegui ouvir. Verifique a permissão do microfone.');
    r.start();
  }
  const sayBtn = (text, label = '🔊') => h('button', { class: 'icon', title: 'Ouvir', onclick: (e) => { e.stopPropagation(); say(text); } }, label);

  function toast(msg) {
    const t = h('div', { class: 'toast' }, msg); document.body.append(t);
    setTimeout(() => t.remove(), 4000);
  }

  // ---------- Estado ----------
  const CID = 'italiano';
  const blank = () => ({ done: {}, history: [], settings: { rate: 0.95 }, started: today() });
  let state = blank();
  function load() { try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(Plat.courseKey(CID)) || '{}')); } catch { state = blank(); } }
  const save = () => localStorage.setItem(Plat.courseKey(CID), JSON.stringify(state));
  const go = (view) => { location.hash = `#${CID}/${view}`; };
  const isRoute = (view) => location.hash === `#${CID}/${view}`;

  // ---------- Montagem do curso ----------
  const KINDS = [
    { k: 'vocab', label: 'Vocabulário', icon: '📚', cat: 'vocab' },
    { k: 'grammar', label: 'Gramática', icon: '🧩', cat: 'gramatica' },
    { k: 'talk', label: 'Conversação', icon: '💬', cat: 'conversacao' },
    { k: 'practice', label: 'Prática escrita', icon: '✍️', cat: 'gramatica' },
    { k: 'listen', label: 'Escuta e ditado', icon: '🎧', cat: 'escuta' },
    { k: 'review', label: 'Revisão da unidade', icon: '🔁', cat: 'revisao' }
  ];
  function parseUnit(u) {
    return {
      ...u,
      vocab: lines(u.vocab).map((l) => { const [it, pt] = l.split('|'); return { it, pt }; }),
      ex: lines(u.ex).map((l) => { const [q, a, d] = l.split('|'); return { q, answers: a.split('/'), opts: (d || '').split(',').filter(Boolean) }; }),
      dialogue: lines(u.dialogue).map((l) => { const i = l.indexOf(':'); return { who: l.slice(0, i), text: l.slice(i + 1).trim() }; }),
      talk: lines(u.talk).map((l) => { const [pt, model, keys] = l.split('|'); return { pt, models: model.split('/'), keys: (keys || '').split(',').filter(Boolean) }; }),
      sent: lines(u.sent).map((l) => { const [it, pt] = l.split('|'); return { its: it.split('/'), pt }; })
    };
  }
  const LEVELS = COURSE.levels.map((lv) => ({ ...lv, units: lv.units.map(parseUnit) }));
  const LESSONS = [];
  const UNIT_BY_ID = {};
  LEVELS.forEach((lv) => {
    lv.lessons = [];
    lv.units.forEach((u, ui) => {
      UNIT_BY_ID[u.id] = u; u.level = lv; u.lessons = [];
      KINDS.forEach((kd) => {
        const L = { id: `${u.id}-${kd.k}`, kind: kd.k, kindLabel: kd.label, icon: kd.icon, cat: kd.cat, unit: u, level: lv, title: `${kd.label} · ${u.title}`, short: kd.label };
        LESSONS.push(L); u.lessons.push(L); lv.lessons.push(L);
      });
    });
    const T = { id: `${lv.id.toLowerCase()}-test`, kind: 'test', kindLabel: 'Teste de nível', icon: '🏁', cat: 'revisao', level: lv, title: `Teste de nível ${lv.id}`, short: 'Teste de nível' };
    LESSONS.push(T); lv.lessons.push(T); lv.test = T;
  });
  const MOCKS = EXAM.mocks.map((m) => {
    const L = { id: m.id, kind: 'mock', kindLabel: 'Simulado da prova', icon: '🎓', cat: 'prova', mock: m, title: m.title, short: 'Simulado' };
    LESSONS.push(L); return L;
  });
  LESSONS.forEach((L, i) => { L.day = i + 1; });
  const TOTAL = LESSONS.length;

  // ---------- Geração dos passos de cada lição ----------
  const allVocab = (lv) => (lv ? lv.units : LEVELS.flatMap((l) => l.units)).flatMap((u) => u.vocab);
  function vocabMC(item, pool, reverse) {
    const others = sample(pool.filter((v) => v.it !== item.it), 3);
    return reverse
      ? { t: 'mc', prompt: `Como se diz em italiano: “${item.pt}”?`, opts: shuffle([item.it, ...others.map((o) => o.it)]), answer: item.it, sayAfter: item.it }
      : { t: 'mc', prompt: 'O que significa:', big: item.it, say: item.it, opts: shuffle([item.pt, ...others.map((o) => o.pt)]), answer: item.pt };
  }
  const exMC = (e) => ({ t: 'mc', prompt: 'Complete a frase:', big: e.q, opts: shuffle([e.answers[0], ...e.opts]), answer: e.answers[0], sayAfter: e.q.replace('___', e.answers[0]).replace(/\(.*?\)/g, '') });
  const exType = (e) => ({ t: 'type', prompt: 'Escreva a palavra que falta:', big: e.q, answers: e.answers, hint: `Opções: ${shuffle([e.answers[0], ...e.opts]).join(' · ')}`, sayAfter: e.q.replace('___', e.answers[0]).replace(/\(.*?\)/g, '') });
  const transStep = (s) => ({ t: 'type', prompt: 'Traduza para o italiano:', big: s.pt, answers: s.its, lenient: true, sayAfter: s.its[0] });
  const dictStep = (s) => ({ t: 'dict', text: s.its[0], answers: s.its, pt: s.pt });
  const talkStep = (c) => ({ t: 'speak', ...c });

  function buildSteps(L) {
    const u = L.unit;
    switch (L.kind) {
      case 'vocab': return [
        { t: 'intro', title: u.title, html: `<p><b>Objetivo:</b> ${u.goal}</p><p>Primeiro conheça as ${u.vocab.length} palavras (ouça cada uma e repita em voz alta). Depois, um quiz rápido.</p>` },
        { t: 'flash', items: u.vocab },
        ...sample(u.vocab, 8).map((v) => vocabMC(v, u.vocab.length > 4 ? u.vocab : allVocab(L.level), false))
      ];
      case 'grammar': return [
        { t: 'grammar', title: u.grammar.title, html: u.grammar.explain },
        ...u.ex.slice(0, 6).map(exMC)
      ];
      case 'talk': return [
        { t: 'intro', title: 'Conversação', html: '<p>Ouça o diálogo, leia em voz alta e depois responda às situações <b>falando</b> (botão 🎤) ou escrevendo. Não existe uma única resposta certa: compare com o modelo e avalie você mesmo.</p>' },
        { t: 'dialogue', lines: u.dialogue },
        ...u.talk.map(talkStep)
      ];
      case 'practice': return [
        { t: 'intro', title: 'Prática escrita', html: `<p>Revise a regra: <b>${u.grammar.title}</b>. Agora você escreve as respostas, sem alternativas para clicar.</p>` },
        ...u.ex.slice(6).map(exType),
        ...sample(u.ex.slice(0, 6), 2).map(exType),
        ...sample(u.sent, 4).map(transStep)
      ];
      case 'listen': return [
        { t: 'intro', title: 'Escuta e ditado', html: '<p>Ouça cada frase (pode repetir e ouvir devagar 🐢) e escreva exatamente o que ouviu. Acentos ajudam, mas não são obrigatórios.</p>' },
        ...u.sent.map(dictStep),
        ...sample(u.vocab, 4).map((v) => vocabMC(v, u.vocab, true))
      ];
      case 'review': return shuffle([
        ...sample(u.vocab, 3).map((v) => vocabMC(v, u.vocab, Math.random() < 0.5)),
        ...sample(u.ex, 3).map(exType),
        ...sample(u.sent, 2).map(dictStep),
        transStep(sample(u.sent, 1)[0]),
      ]).concat(sample(u.talk, 2).map(talkStep));
      case 'test': {
        const steps = [{ t: 'intro', title: L.title, html: `<p>Teste com todas as unidades do nível ${L.level.id}. Faça sem consultar. Você precisa de <b>60%</b> para concluir.</p>` }];
        L.level.units.forEach((un) => {
          const pick = shuffle(['ex', 'vocab', 'dict']).slice(0, 2);
          pick.forEach((p) => {
            if (p === 'ex') steps.push(exType(sample(un.ex, 1)[0]));
            if (p === 'vocab') steps.push(vocabMC(sample(un.vocab, 1)[0], un.vocab, true));
            if (p === 'dict') steps.push(dictStep(sample(un.sent, 1)[0]));
          });
        });
        return steps;
      }
      case 'mock': return mockSteps(L.mock);
    }
    return L.steps || [];
  }
  function mockSteps(m) {
    return [
      { t: 'intro', title: m.title, html: '<p>Simulado curto no formato da prova B1 Cittadinanza: <b>escuta</b>, <b>leitura</b>, <b>reflexão sobre a língua</b>, <b>produção escrita</b> e <b>produção oral</b>. Esta lição pode levar um pouco mais de 15 minutos.</p>' },
      { t: 'listening', text: m.listening.text },
      ...m.listening.questions.map((q) => ({ t: 'mc', prompt: 'Ascolto — ' + q.q, opts: q.opts, answer: q.opts[q.a], keepOrder: true })),
      { t: 'reading', text: m.reading.text },
      ...m.reading.questions.map((q) => ({ t: 'mc', prompt: 'Lettura — ' + q.q, opts: q.opts, answer: q.opts[q.a], keepOrder: true, context: m.reading.text })),
      { t: 'cloze', text: m.cloze.text, answers: m.cloze.answers },
      { t: 'write', prompt: m.writing },
      ...m.speaking.map((s) => ({ t: 'speak', pt: s, models: [], keys: [], open: true }))
    ];
  }

  // ---------- Execução de uma lição ----------
  let run = null; let timerInt = null;
  function startLesson(L) {
    run = { L, steps: buildSteps(L), i: 0, ok: 0, total: 0, start: Date.now(), wrong: [] };
    if (!isRoute('licao')) go('licao'); else renderRun();
  }
  function renderRun() {
    const main = $('#main'); main.innerHTML = '';
    clearInterval(timerInt);
    if (!run) { go('hoje'); return; }
    const { L, steps, i } = run;
    const bar = h('div', { class: 'runbar' },
      h('button', { class: 'ghost', onclick: () => { if (confirm('Sair da lição? O progresso desta lição será perdido.')) { run = null; go('hoje'); } } }, '✕'),
      h('div', { class: 'progress' }, h('div', { style: `width:${(i / steps.length) * 100}%` })),
      h('span', { class: 'timer', id: 'timer' }, '0:00'));
    main.append(h('div', { class: 'lesson-head' }, h('small', {}, `${L.day ? 'Dia ' + L.day + ' · ' : ''}${L.level ? L.level.id + ' · ' : ''}${L.kindLabel}`), h('h2', {}, L.unit ? L.unit.title : L.title)), bar);
    const tick = () => { const s = Math.floor((Date.now() - run.start) / 1000); const el = $('#timer'); if (el) { el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / 15:00`; el.classList.toggle('over', s > 900); } };
    tick(); timerInt = setInterval(tick, 1000);
    const card = h('div', { class: 'card step' });
    main.append(card);
    if (i >= steps.length) return renderResult(card);
    const st = steps[i];
    const next = (graded, correct, info) => {
      if (graded) { run.total++; if (correct) run.ok++; else if (info) run.wrong.push(info); }
      run.i++; renderRun(); window.scrollTo(0, 0);
    };
    (RENDER[st.t] || RENDER.intro)(card, st, next);
  }

  const contBtn = (fn, label = 'Continuar →') => h('button', { class: 'primary', onclick: fn }, label);
  function feedback(card, ok, msg, onNext) {
    const fb = h('div', { class: 'fb ' + (ok ? 'ok' : 'bad') }, h('div', { html: msg }), contBtn(onNext));
    card.append(fb); fb.querySelector('button').focus();
  }

  const RENDER = {
    intro(card, st, next) {
      card.append(h('h3', {}, st.title || ''), h('div', { html: st.html || '' }), contBtn(() => next(false)));
    },
    grammar(card, st, next) {
      card.append(h('h3', {}, '🧩 ' + st.title), h('div', { class: 'grammar', html: st.html }), contBtn(() => next(false), 'Entendi, vamos praticar →'));
    },
    flash(card, st, next) {
      let k = 0;
      const box = h('div');
      card.append(h('h3', {}, '📚 Vocabulário novo'), box);
      const draw = () => {
        box.innerHTML = '';
        const v = st.items[k];
        const back = h('div', { class: 'flash-back hidden' }, v.pt);
        const front = h('div', { class: 'flash', onclick: () => { back.classList.remove('hidden'); } }, h('div', { class: 'flash-it' }, v.it), back, h('small', { class: 'muted' }, 'toque para ver a tradução'));
        box.append(h('div', { class: 'muted' }, `${k + 1} / ${st.items.length}`), front,
          h('div', { class: 'row' }, sayBtn(v.it, '🔊 Ouvir'), h('button', { class: 'icon', onclick: () => say(v.it, 0.6) }, '🐢 Devagar'),
            k > 0 ? h('button', { class: 'ghost', onclick: () => { k--; draw(); } }, '← Anterior') : null,
            k < st.items.length - 1 ? h('button', { class: 'primary', onclick: () => { k++; draw(); } }, 'Próxima →') : contBtn(() => next(false), 'Fazer o quiz →')));
        say(v.it);
      };
      draw();
    },
    mc(card, st, next) {
      card.append(h('p', { class: 'prompt' }, st.prompt));
      if (st.context) card.append(h('details', {}, h('summary', {}, 'Ver o texto'), h('div', { class: 'readtext' }, st.context)));
      if (st.big) card.append(h('div', { class: 'big' }, st.big, st.say ? sayBtn(st.say) : null));
      if (st.say) say(st.say);
      const opts = h('div', { class: 'opts' });
      st.opts.forEach((o) => {
        opts.append(h('button', { class: 'opt', onclick: (e) => {
          [...opts.children].forEach((b) => { b.disabled = true; if (b.textContent === st.answer) b.classList.add('right'); });
          const ok = o === st.answer;
          if (!ok) e.target.classList.add('wrong');
          if (st.sayAfter) say(st.sayAfter);
          feedback(card, ok, ok ? '✔ Corretto!' : `✘ A resposta certa é <b>${st.answer}</b>.`, () => next(true, ok, { q: st.big || st.prompt, a: st.answer }));
        } }, o));
      });
      card.append(opts);
    },
    type(card, st, next) {
      card.append(h('p', { class: 'prompt' }, st.prompt), h('div', { class: 'big' }, st.big));
      textAnswer(card, st, next);
    },
    dict(card, st, next) {
      card.append(h('p', { class: 'prompt' }, '🎧 Ouça e escreva o que você ouviu:'),
        h('div', { class: 'row center' }, h('button', { class: 'big-btn', onclick: () => say(st.text) }, '🔊 Ouvir'), h('button', { class: 'big-btn', onclick: () => say(st.text, 0.6) }, '🐢 Devagar')));
      setTimeout(() => say(st.text), 300);
      textAnswer(card, { ...st, lenient: true, showPt: true }, next);
    },
    dialogue(card, st, next) {
      card.append(h('h3', {}, '💬 Diálogo'), h('div', { class: 'row' }, h('button', { class: 'icon', onclick: () => playAll(st.lines) }, '▶ Ouvir tudo'), h('button', { class: 'icon', onclick: stopSpeech }, '■ Parar')));
      const box = h('div', { class: 'dialogue' });
      st.lines.forEach((l, idx) => box.append(h('div', { class: 'line ' + (idx % 2 ? 'b' : 'a') }, h('b', {}, l.who + ': '), l.text, ' ', sayBtn(l.text))));
      card.append(box, h('p', { class: 'muted' }, 'Dica: leia em voz alta cada fala, imitando a entonação. Depois, faça o papel do Filipe sozinho.'), contBtn(() => next(false), 'Responder às situações →'));
    },
    listening(card, st, next) {
      card.append(h('h3', {}, '🎧 Ascolto'), h('p', {}, 'Ouça o áudio (até duas vezes, como na prova) e depois responda às perguntas.'),
        h('div', { class: 'row center' }, h('button', { class: 'big-btn', onclick: () => say(st.text, 0.9) }, '🔊 Ouvir áudio')),
        h('details', {}, h('summary', {}, 'Mostrar transcrição (só depois de responder!)'), h('p', { class: 'readtext' }, st.text)),
        contBtn(() => next(false), 'Ir para as perguntas →'));
    },
    reading(card, st, next) {
      card.append(h('h3', {}, '📖 Lettura'), h('div', { class: 'readtext' }, st.text), contBtn(() => next(false), 'Responder →'));
    },
    cloze(card, st, next) {
      card.append(h('h3', {}, '🧩 Riflessione sulla lingua'), h('p', { class: 'prompt' }, 'Complete os espaços:'));
      const parts = st.text.split('___'); const inputs = [];
      const p = h('p', { class: 'cloze' });
      parts.forEach((part, idx) => { p.append(part); if (idx < parts.length - 1) { const inp = h('input', { type: 'text', size: 10, autocapitalize: 'off', autocomplete: 'off' }); inputs.push(inp); p.append(inp); } });
      card.append(p);
      const btn = h('button', { class: 'primary', onclick: () => {
        btn.disabled = true; let okAll = 0;
        inputs.forEach((inp, idx) => { const r = check(inp.value, st.answers[idx].split('/')); inp.classList.add(r.ok ? 'right' : 'wrong'); if (r.ok) okAll++; else inp.after(h('span', { class: 'fix' }, ' → ' + st.answers[idx])); });
        run.total += inputs.length; run.ok += okAll;
        feedback(card, okAll === inputs.length, `${okAll} de ${inputs.length} corretos.`, () => next(false));
      } }, 'Verificar');
      card.append(btn);
    },
    write(card, st, next) {
      card.append(h('h3', {}, '✍️ Produzione scritta'), h('p', { class: 'prompt' }, st.prompt));
      const ta = h('textarea', { rows: 8, placeholder: 'Scrivi qui…' }); const cnt = h('small', { class: 'muted' }, '0 parole');
      ta.addEventListener('input', () => { cnt.textContent = (ta.value.trim().split(/\s+/).filter(Boolean).length) + ' parole'; });
      card.append(ta, cnt);
      card.append(h('button', { class: 'primary', onclick: (e) => {
        e.target.remove();
        const words = ta.value.trim().split(/\s+/).filter(Boolean).length;
        card.append(h('div', { class: 'fb' }, h('div', { html: `<b>Autoavaliação</b> (${words} palavras). Seu texto tem:<ul><li>saudação e despedida adequadas (formal/informal)?</li><li>todas as informações pedidas no enunciado?</li><li>conectivos (<i>innanzitutto, inoltre, però, quindi</i>)?</li><li>verbos no tempo certo e concordâncias?</li><li>entre 80 e 120 palavras?</li></ul><p class="muted">Dica: cole seu texto em um chat com o Claude e peça uma correção nível B1.</p>` }),
          h('div', { class: 'row' }, h('button', { class: 'primary', onclick: () => { saveWriting(st.prompt, ta.value); next(true, true); } }, '✔ Cumpri os critérios'), h('button', { class: 'ghost', onclick: () => { saveWriting(st.prompt, ta.value); next(true, false, { q: 'Produção escrita', a: 'revisar' }); } }, '✘ Preciso melhorar'))));
      } }, 'Terminei'));
    },
    speak(card, st, next) {
      card.append(h('p', { class: 'prompt' }, st.open ? '🗣️ Produzione orale — responda em voz alta (30–60 segundos):' : '🗣️ Situação:'), h('div', { class: 'big' }, st.pt));
      const ta = h('textarea', { rows: 3, placeholder: st.open ? 'Fale usando o microfone ou anote os pontos principais…' : 'Responda em italiano (fale 🎤 ou digite)…' });
      const mic = h('button', { class: 'icon', onclick: () => listen((t) => { ta.value = (ta.value ? ta.value + ' ' : '') + t; }, mic) }, '🎤 Falar');
      card.append(ta, h('div', { class: 'row' }, mic));
      const btn = h('button', { class: 'primary', onclick: () => {
        btn.remove();
        const n = norm(stripAccents(ta.value));
        const found = st.keys.filter((k) => n.includes(norm(stripAccents(k))));
        const box = h('div', { class: 'fb' });
        if (st.models.length) {
          box.append(h('div', {}, h('b', {}, 'Resposta modelo: '), st.models[0], ' ', sayBtn(st.models[0])));
          if (st.keys.length) box.append(h('div', { class: 'keys' }, 'Palavras-chave: ', ...st.keys.map((k) => h('span', { class: 'chip ' + (found.includes(k) ? 'ok' : '') }, k))));
        } else {
          box.append(h('div', { html: '<b>Autoavaliação:</b> falei sem longas pausas? Usei frases completas, conectivos (<i>perché, però, quindi</i>) e verbos no passado/condicional quando era preciso? Dei exemplos pessoais?' }));
        }
        box.append(h('div', { class: 'row' }, h('button', { class: 'primary', onclick: () => next(true, true) }, '✔ Consegui'), h('button', { class: 'ghost', onclick: () => next(true, false, { q: st.pt, a: st.models[0] || 'treinar' }) }, '✘ Preciso treinar')));
        card.append(box);
      } }, 'Ver modelo e avaliar');
      card.append(btn);
    }
  };
  function textAnswer(card, st, next) {
    const inp = h('input', { type: 'text', class: 'answer', placeholder: 'Sua resposta…', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false' });
    const accents = h('div', { class: 'accents' }, ...['à', 'è', 'é', 'ì', 'ò', 'ù'].map((c) => h('button', { class: 'acc', onclick: () => { inp.value += c; inp.focus(); } }, c)));
    const btn = h('button', { class: 'primary' }, 'Verificar');
    const go = () => {
      if (btn.disabled) return; btn.disabled = true; inp.disabled = true;
      const r = check(inp.value, st.answers, { lenient: !!st.lenient });
      if (st.sayAfter) say(st.sayAfter);
      const msgs = { exact: '✔ Perfetto!', accent: `✔ Certo! Atenção aos acentos: <b>${r.best}</b>`, close: `≈ Quase! Forma correta: <b>${r.best}</b>`, wrong: `✘ Resposta: <b>${r.best}</b>` };
      let msg = msgs[r.level];
      if (st.showPt) msg += `<br><span class="muted">(${st.pt})</span>`;
      feedback(card, r.ok, msg, () => next(true, r.ok, { q: st.big || st.text, a: r.best }));
    };
    btn.onclick = go;
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const fbBtn = card.querySelector('.fb button'); if (fbBtn) fbBtn.click(); else go(); } });
    card.append(inp, accents, st.hint ? h('details', { class: 'hint' }, h('summary', {}, 'Dica'), st.hint) : null, btn);
    setTimeout(() => inp.focus(), 50);
  }
  function playAll(ls) { speakQueue(ls.map((l) => l.text), state.settings.rate); }
  function saveWriting(prompt, text) {
    if (!text.trim()) return;
    state.writings = state.writings || [];
    state.writings.unshift({ date: today(), prompt, text }); save();
  }
  function renderResult(card) {
    clearInterval(timerInt);
    const { L, ok, total, start, wrong } = run;
    const pct = total ? Math.round((ok / total) * 100) : 100;
    const mins = Math.max(1, Math.round((Date.now() - start) / 60000));
    const passed = pct >= 60;
    if (!L.adhoc) {
      const prev = state.done[L.id];
      if (passed) state.done[L.id] = { score: Math.max(pct, prev ? prev.score : 0), date: prev ? prev.date : today(), last: today(), times: (prev ? prev.times : 0) + 1 };
    }
    state.history.unshift({ date: today(), id: L.id, title: L.title, cat: L.cat, score: pct, mins, passed });
    save();
    card.append(h('div', { class: 'result' },
      h('div', { class: 'big-emoji' }, passed ? '🎉' : '💪'),
      h('h3', {}, passed ? 'Bravo! Lição concluída.' : 'Quase lá! Faça de novo para concluir.'),
      h('p', {}, `Acertos: ${ok} de ${total} (${pct}%) · Tempo: ${mins} min`),
      !L.adhoc ? h('p', {}, `Progresso do curso: ${pctDone()}%`) : null,
      wrong.length ? h('div', { class: 'review' }, h('b', {}, 'Para revisar:'), h('ul', {}, ...wrong.map((w) => h('li', {}, `${w.q} → `, h('b', {}, w.a))))) : null,
      h('div', { class: 'row center' },
        !passed ? h('button', { class: 'primary', onclick: () => startLesson(L) }, 'Tentar de novo') : null,
        h('button', { class: passed ? 'primary' : 'ghost', onclick: () => { run = null; go('hoje'); } }, 'Voltar ao início'))));
  }

  // ---------- Métricas ----------
  const doneCount = () => LESSONS.filter((L) => state.done[L.id]).length;
  const pctDone = () => Math.round((doneCount() / TOTAL) * 1000) / 10;
  const nextLesson = () => LESSONS.find((L) => !state.done[L.id]);
  function streak() {
    const days = new Set(state.history.map((x) => x.date));
    let s = 0; const d = new Date();
    if (!days.has(today())) d.setDate(d.getDate() - 1);
    while (days.has(d.toISOString().slice(0, 10))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }
  const levelPct = (lv) => Math.round((lv.lessons.filter((L) => state.done[L.id]).length / lv.lessons.length) * 100);
  function ring(pct, size = 150) {
    const r = 60, c = 2 * Math.PI * r;
    return h('div', { class: 'ring', html: `<svg viewBox="0 0 150 150" width="${size}" height="${size}"><circle cx="75" cy="75" r="${r}" class="ring-bg"/><circle cx="75" cy="75" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg><div class="ring-label"><b>${pct}%</b><small>do curso</small></div>` });
  }

  // ---------- Telas ----------
  const VIEWS = {
    hoje() {
      const nx = nextLesson(); const left = TOTAL - doneCount();
      const end = new Date(); end.setDate(end.getDate() + left);
      const doneToday = state.history.filter((x) => x.date === today() && x.passed).length;
      return [
        h('section', { class: 'card hero' },
          ring(pctDone()),
          h('div', {},
            h('h2', {}, 'Caminho para o B1 da cidadania'),
            h('p', {}, `${doneCount()} de ${TOTAL} lições concluídas · faltam ${left}.`),
            h('p', {}, `🔥 Sequência: ${streak()} dia(s) · Hoje: ${doneToday} lição(ões)`),
            left ? h('p', { class: 'muted' }, `Com 1 lição de 15 min por dia, você termina por volta de ${end.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}.`) : h('p', {}, '🏆 Curso completo! Agende sua prova.'))),
        nx ? h('section', { class: 'card today' },
          h('small', {}, `Lição de hoje · Dia ${nx.day} de ${TOTAL}`),
          h('h3', {}, `${nx.icon} ${nx.kindLabel}`),
          h('p', {}, nx.unit ? nx.unit.title : nx.title),
          nx.unit ? h('p', { class: 'muted' }, nx.unit.goal) : null,
          h('button', { class: 'primary big-btn', onclick: () => startLesson(nx) }, '▶ Começar (15 min)')) : null,
        h('section', { class: 'card' }, h('h3', {}, 'Progresso por nível'),
          ...LEVELS.map((lv) => h('div', { class: 'lvbar' }, h('span', {}, lv.id), h('div', { class: 'progress' }, h('div', { style: `width:${levelPct(lv)}%` })), h('span', {}, levelPct(lv) + '%'))),
          h('div', { class: 'lvbar' }, h('span', {}, 'Prova'), h('div', { class: 'progress' }, h('div', { style: `width:${Math.round(MOCKS.filter((m) => state.done[m.id]).length / MOCKS.length * 100)}%` })), h('span', {}, MOCKS.filter((m) => state.done[m.id]).length + '/' + MOCKS.length))),
        h('section', { class: 'card' }, h('h3', {}, 'Treino extra (não conta no progresso)'),
          h('div', { class: 'row' },
            h('button', { class: 'ghost', onclick: () => quickVocab() }, '📚 10 palavras aleatórias'),
            h('button', { class: 'ghost', onclick: () => freeTalk() }, '💬 Conversação livre'),
            h('button', { class: 'ghost', onclick: () => quickDict() }, '🎧 Ditado rápido')))
      ];
    },
    curso() {
      const out = [h('h2', {}, 'Mapa do curso'), h('p', { class: 'muted' }, 'Siga a ordem sugerida, mas você pode abrir qualquer lição. Cada unidade tem 6 lições de ~15 minutos; cada nível termina com um teste.')];
      LEVELS.forEach((lv) => {
        const sec = h('section', { class: 'card' }, h('h3', {}, `${lv.title} — ${levelPct(lv)}%`), h('p', { class: 'muted' }, lv.desc));
        lv.units.forEach((u, ui) => {
          const n = u.lessons.filter((L) => state.done[L.id]).length;
          const nx = nextLesson();
          const det = h('details', { class: 'unit', open: nx && nx.unit === u ? true : null },
            h('summary', {}, h('span', {}, `${ui + 1}. ${u.title}`), h('span', { class: 'badge' + (n === 6 ? ' ok' : '') }, `${n}/6`)),
            h('p', { class: 'muted' }, u.goal),
            h('div', { class: 'lessons' }, ...u.lessons.map(lessonBtn)));
          sec.append(det);
        });
        sec.append(h('div', { class: 'lessons' }, lessonBtn(lv.test)));
        out.push(sec);
      });
      out.push(h('section', { class: 'card' }, h('h3', {}, '🎓 Fase final: simulados da prova'), h('div', { class: 'lessons' }, ...MOCKS.map(lessonBtn))));
      return out;
    },
    conversacao() {
      const talkLs = LESSONS.filter((L) => L.kind === 'talk');
      const n = talkLs.filter((L) => state.done[L.id]).length;
      return [
        h('h2', {}, '💬 Conversação'),
        h('section', { class: 'card' }, h('p', {}, `Você concluiu ${n} de ${talkLs.length} lições de conversação. Use o microfone 🎤 (Chrome/Edge) para responder falando: o navegador transcreve e você compara com o modelo.`),
          h('div', { class: 'row' }, h('button', { class: 'primary', onclick: () => freeTalk() }, 'Conversação livre (situações das unidades já estudadas)'), h('button', { class: 'ghost', onclick: () => oralExam() }, 'Treinar prova oral'))),
        ...LEVELS.map((lv) => h('section', { class: 'card' }, h('h3', {}, lv.title), h('div', { class: 'lessons' }, ...lv.units.map((u) => lessonBtn(u.lessons[2], u.title)))))
      ];
    },
    gramatica() {
      return [h('h2', {}, '🧩 Gramática'), h('p', { class: 'muted' }, 'Consulte as regras quando quiser e pratique os exercícios de cada unidade.'),
        ...LEVELS.map((lv) => h('section', { class: 'card' }, h('h3', {}, lv.title),
          ...lv.units.map((u) => h('details', { class: 'unit' },
            h('summary', {}, h('span', {}, u.grammar.title), h('span', { class: 'badge' + (state.done[u.id + '-grammar'] && state.done[u.id + '-practice'] ? ' ok' : '') }, (state.done[u.id + '-grammar'] ? '✓' : '·') + (state.done[u.id + '-practice'] ? '✓' : '·'))),
            h('div', { class: 'grammar', html: u.grammar.explain }),
            h('div', { class: 'row' }, lessonBtn(u.lessons[1]), lessonBtn(u.lessons[3]),
              h('button', { class: 'ghost', onclick: () => adhoc(`Treino: ${u.grammar.title}`, 'gramatica', shuffle(u.ex).map(exType)) }, '🔁 Treino livre (10 exercícios)'))))))];
    },
    prova() {
      return [h('h2', {}, '🎓 A prova B1 para cidadania'),
        h('section', { class: 'card' }, h('h3', {}, 'Simulados'), h('p', { class: 'muted' }, 'Faça os simulados depois do Teste de nível B1. Eles fazem parte dos 100% do curso.'), h('div', { class: 'lessons' }, ...MOCKS.map(lessonBtn))),
        h('section', { class: 'card info', html: EXAM.info })];
    },
    historico() {
      const byCat = {};
      state.history.forEach((x) => { byCat[x.cat] = (byCat[x.cat] || 0) + 1; });
      const mins = state.history.reduce((a, x) => a + (x.mins || 0), 0);
      const catNames = { vocab: 'Vocabulário', gramatica: 'Gramática', conversacao: 'Conversação', escuta: 'Escuta', revisao: 'Revisão/Testes', prova: 'Simulados' };
      return [h('h2', {}, '📈 Progresso e atividades'),
        h('section', { class: 'card stats' },
          stat(pctDone() + '%', 'do curso'), stat(doneCount() + '/' + TOTAL, 'lições'), stat(streak(), 'dias seguidos'), stat(Math.round(mins / 60 * 10) / 10 + ' h', 'estudadas'),
          ...Object.entries(catNames).map(([k, n]) => stat(byCat[k] || 0, n))),
        h('section', { class: 'card' }, h('h3', {}, 'Atividades feitas'),
          state.history.length ? h('table', { class: 'hist' }, h('tr', {}, h('th', {}, 'Data'), h('th', {}, 'Atividade'), h('th', {}, 'Nota'), h('th', {}, 'Min')),
            ...state.history.slice(0, 200).map((x) => h('tr', { class: x.passed ? '' : 'fail' }, h('td', {}, fmtDate(x.date)), h('td', {}, x.title), h('td', {}, x.score + '%'), h('td', {}, x.mins)))) : h('p', { class: 'muted' }, 'Nenhuma atividade ainda. Comece pela lição de hoje!')),
        (state.writings && state.writings.length) ? h('section', { class: 'card' }, h('h3', {}, 'Seus textos escritos'), ...state.writings.map((w) => h('details', {}, h('summary', {}, fmtDate(w.date) + ' — ' + w.prompt.slice(0, 60) + '…'), h('p', { class: 'readtext' }, w.text)))) : null,
        h('section', { class: 'card' }, h('h3', {}, 'Backup e configurações'),
          h('p', { class: 'muted' }, 'O progresso fica salvo neste navegador. Exporte um arquivo de backup para não perder nada ou para continuar em outro aparelho.'),
          h('div', { class: 'row' },
            h('button', { class: 'ghost', onclick: exportData }, '⬇ Exportar progresso'),
            h('label', { class: 'ghost btnlike' }, '⬆ Importar progresso', h('input', { type: 'file', accept: '.json', hidden: true, onchange: importData })),
            h('button', { class: 'ghost danger', onclick: () => { if (confirm('Apagar TODO o progresso?')) { state = blank(); save(); Plat.render(); } } }, 'Zerar progresso')),
          h('button', { class: 'ghost', onclick: () => say('Ciao! Se mi senti, l\'audio funziona.') }, '🔊 Testar áudio'), ' ', h('label', {}, 'Velocidade da voz: ', h('input', { type: 'range', min: 0.5, max: 1.2, step: 0.05, value: state.settings.rate, onchange: (e) => { state.settings.rate = +e.target.value; save(); say('Ciao, come stai?'); } })),
          h('p', { class: 'muted' }, itVoice ? `Voz italiana: ${itVoice.name}` : (isIOS ? 'Nenhuma voz italiana encontrada. No iPhone: Ajustes › Acessibilidade › Conteúdo Falado › Vozes › Italiano. Desative também o modo silencioso.' : 'Nenhuma voz italiana encontrada. No Windows/Mac instale a voz "Italiano" nas configurações de fala do sistema, ou use o Chrome.')))];
    }
  };
  const stat = (v, l) => h('div', { class: 'stat' }, h('b', {}, String(v)), h('small', {}, l));
  function lessonBtn(L, label) {
    const d = state.done[L.id]; const nx = nextLesson();
    return h('button', { class: 'lesson' + (d ? ' done' : '') + (nx === L ? ' next' : ''), onclick: () => startLesson(L) },
      h('span', {}, L.icon), h('span', {}, label || L.short), h('small', {}, d ? `✓ ${d.score}%` : `Dia ${L.day}`));
  }
  function adhoc(title, cat, steps) { startLesson({ id: 'treino', adhoc: true, title, kindLabel: 'Treino extra', cat, steps }); }
  const studiedUnits = () => { const us = LEVELS.flatMap((l) => l.units).filter((u) => u.lessons.some((L) => state.done[L.id])); return us.length ? us : [LEVELS[0].units[0]]; };
  function quickVocab() { const pool = studiedUnits().flatMap((u) => u.vocab); adhoc('10 palavras aleatórias', 'vocab', sample(pool, 10).map((v) => vocabMC(v, pool, Math.random() < 0.5))); }
  function quickDict() { adhoc('Ditado rápido', 'escuta', sample(studiedUnits().flatMap((u) => u.sent), 6).map(dictStep)); }
  function freeTalk() { adhoc('Conversação livre', 'conversacao', sample(studiedUnits().flatMap((u) => u.talk), 6).map(talkStep)); }
  function oralExam() { adhoc('Treino da prova oral', 'conversacao', sample(EXAM.mocks.flatMap((m) => m.speaking), 4).map((s) => ({ t: 'speak', pt: s, models: [], keys: [], open: true }))); }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: `progresso-italiano-${today()}.json` }); a.click();
  }
  function importData(e) {
    const f = e.target.files[0]; if (!f) return;
    f.text().then((t) => { try { state = Object.assign(blank(), JSON.parse(t)); save(); toast('Progresso importado!'); Plat.render(); } catch { toast('Arquivo inválido.'); } });
  }

  // ---------- Registro na plataforma ----------
  function render(route, main) {
    if (route === 'licao') { if (run) renderRun(); else go('hoje'); return; }
    clearInterval(timerInt); run = null;
    main.innerHTML = '';
    (VIEWS[route] || VIEWS.hoje)().forEach((el) => el && main.append(el));
  }
  Plat.register({
    id: CID, title: 'Italiano A0 → B1', icon: '🇮🇹', color: '#009246',
    brand: h('span', {}, 'Italiano ', h('b', {}, 'A0 → B1')),
    desc: 'Do zero ao B1 da cidadania italiana, com uma lição de 15 minutos por dia.',
    nav: [['hoje', 'Hoje'], ['curso', 'Curso'], ['conversacao', 'Conversação'], ['gramatica', 'Gramática'], ['prova', 'Prova B1'], ['historico', 'Progresso']],
    legacyRoutes: ['hoje', 'curso', 'conversacao', 'gramatica', 'prova', 'historico', 'licao'],
    init: load,
    leave: () => { clearInterval(timerInt); run = null; stopSpeech(); },
    render,
    summary: () => ({ pct: Math.round(pctDone()), done: doneCount(), total: TOTAL })
  });
})();
