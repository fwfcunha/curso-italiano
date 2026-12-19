/* Plataforma de cursos: usuários (perfis neste aparelho), catálogo de cursos e roteamento.
   Cada curso se registra com Plat.register({...}) e recebe as rotas #<curso>/<tela>. */
(function () {
  'use strict';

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
  const today = () => new Date().toISOString().slice(0, 10);
  function toast(msg) {
    const t = h('div', { class: 'toast' }, msg); document.body.append(t);
    setTimeout(() => t.remove(), 4000);
  }

  // ---------- Armazenamento ----------
  const USERS_KEY = 'plataforma-usuarios-v1';
  const CURRENT_KEY = 'plataforma-usuario-atual';
  const LEGACY_IT_KEY = 'curso-italiano-v1'; // progresso salvo antes de existirem usuários
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  let users = read(USERS_KEY, []);
  const saveUsers = () => write(USERS_KEY, users);
  const currentId = () => localStorage.getItem(CURRENT_KEY);
  const currentUser = () => users.find((u) => u.id === currentId()) || null;
  const courseKey = (courseId, uid = currentId()) => `plataforma:${uid}:${courseId}`;

  async function hashPin(pin) {
    const data = 'plataforma-pin:' + pin;
    if (window.crypto && crypto.subtle && window.isSecureContext !== false) {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
        return 's256:' + [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch { /* cai no hash simples abaixo */ }
    }
    let x = 5381; for (const c of data) x = ((x * 33) ^ c.charCodeAt(0)) >>> 0;
    return 'djb:' + x.toString(16);
  }

  function login(u) { localStorage.setItem(CURRENT_KEY, u.id); location.hash = '#inicio'; location.reload(); }
  function logout() { localStorage.removeItem(CURRENT_KEY); location.hash = ''; location.reload(); }

  // ---------- Cursos ----------
  const COURSES = [];
  const register = (c) => COURSES.push(c);
  let inited = false;

  // ---------- Telas da plataforma ----------
  const AVATARS = ['🙂', '😎', '🦊', '🐼', '🐱', '🐶', '🦁', '🐸', '🌻', '🚀', '🎸', '🎷', '📚', '⚽'];

  function loginView() {
    const out = [h('section', { class: 'card hero-login' },
      h('h2', {}, 'Quem vai estudar agora?'),
      h('p', { class: 'muted' }, 'Cada pessoa tem o seu perfil, com progresso, histórico e configurações separados em todos os cursos.'))];
    if (users.length) {
      out.push(h('section', { class: 'profiles' }, ...users.map((u) => h('button', { class: 'profile', onclick: () => enter(u) },
        h('span', { class: 'avatar' }, u.avatar || '🙂'), h('b', {}, u.name), h('small', { class: 'muted' }, u.pin ? '🔒 com PIN' : 'sem PIN')))));
    }
    out.push(newUserForm());
    if (users.length) out.push(h('p', { class: 'muted small' }, 'Os perfis ficam salvos neste navegador. Para continuar em outro aparelho, use “Exportar meus dados” no menu do seu perfil e importe lá.'));
    return out;
  }

  function enter(u) {
    if (!u.pin) return login(u);
    const card = h('section', { class: 'card' });
    const inp = h('input', { type: 'password', inputmode: 'numeric', class: 'answer', placeholder: 'PIN', autocomplete: 'off', maxlength: 8 });
    const go = async () => { if ((await hashPin(inp.value)) === u.pin) login(u); else { inp.value = ''; inp.classList.add('wrong'); toast('PIN incorreto.'); } };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    card.append(h('h3', {}, `${u.avatar} ${u.name}`), h('p', { class: 'muted' }, 'Digite o seu PIN:'), inp,
      h('div', { class: 'row' }, h('button', { class: 'primary', onclick: go }, 'Entrar'), h('button', { class: 'ghost', onclick: render }, 'Voltar')));
    const main = $('#main'); main.innerHTML = ''; main.append(card); inp.focus();
  }

  function newUserForm() {
    let avatar = AVATARS[users.length % AVATARS.length];
    const name = h('input', { type: 'text', class: 'answer', placeholder: 'Nome', maxlength: 30, autocomplete: 'off' });
    const pin = h('input', { type: 'password', inputmode: 'numeric', class: 'answer', placeholder: 'PIN de 4 a 8 dígitos (opcional)', maxlength: 8, autocomplete: 'new-password' });
    const avBox = h('div', { class: 'avatars' });
    const drawAv = () => { avBox.innerHTML = ''; AVATARS.forEach((a) => avBox.append(h('button', { class: 'av' + (a === avatar ? ' sel' : ''), type: 'button', onclick: () => { avatar = a; drawAv(); } }, a))); };
    drawAv();
    const legacy = localStorage.getItem(LEGACY_IT_KEY) && !read('plataforma-legado-migrado', false);
    const mig = legacy ? h('input', { type: 'checkbox', checked: true }) : null;
    const create = async () => {
      const n = name.value.trim();
      if (!n) { toast('Digite um nome.'); name.focus(); return; }
      if (users.some((u) => u.name.toLowerCase() === n.toLowerCase())) { toast('Já existe um perfil com esse nome.'); return; }
      if (pin.value && !/^\d{4,8}$/.test(pin.value)) { toast('O PIN deve ter de 4 a 8 números.'); return; }
      const u = { id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: n, avatar, created: today(), pin: pin.value ? await hashPin(pin.value) : null };
      users.push(u); saveUsers();
      if (mig && mig.checked) { localStorage.setItem(courseKey('italiano', u.id), localStorage.getItem(LEGACY_IT_KEY)); write('plataforma-legado-migrado', true); }
      login(u);
    };
    name.addEventListener('keydown', (e) => { if (e.key === 'Enter') create(); });
    return h('section', { class: 'card' }, h('h3', {}, users.length ? '➕ Novo usuário' : '➕ Crie o primeiro usuário'),
      name, h('p', { class: 'muted small' }, 'Escolha um avatar:'), avBox, pin,
      h('p', { class: 'muted small' }, 'O PIN evita que outra pessoa entre no seu perfil por engano neste aparelho. Não é uma senha forte.'),
      mig ? h('label', { class: 'check' }, mig, ' Trazer o progresso de italiano que já está salvo neste navegador') : null,
      h('button', { class: 'primary', onclick: create }, 'Criar e entrar'));
  }

  function homeView() {
    const u = currentUser();
    return [
      h('h2', {}, `Olá, ${u.name}! ${u.avatar}`),
      h('p', { class: 'muted' }, 'Escolha um curso. Cada um guarda o seu progresso separadamente.'),
      h('section', { class: 'courses' }, ...COURSES.map((c) => {
        const s = c.summary();
        return h('article', { class: 'card course-card', style: `--accent:${c.color}` },
          h('div', { class: 'course-icon' }, c.icon),
          h('h3', {}, c.title), h('p', { class: 'muted' }, c.desc),
          h('div', { class: 'lvbar' }, h('div', { class: 'progress' }, h('div', { style: `width:${s.pct}%` })), h('span', {}, s.pct + '%')),
          h('p', { class: 'small' }, `${s.done} de ${s.total} aulas concluídas`),
          h('button', { class: 'primary', onclick: () => { location.hash = `#${c.id}/hoje`; } }, s.done ? '▶ Continuar' : '▶ Começar'));
      }))
    ];
  }

  function accountView() {
    const u = currentUser();
    const out = [h('h2', {}, `${u.avatar} Meu perfil: ${u.name}`)];
    out.push(h('section', { class: 'card stats' }, ...COURSES.map((c) => { const s = c.summary(); return h('div', { class: 'stat' }, h('b', {}, s.pct + '%'), h('small', {}, c.title)); })));
    out.push(h('section', { class: 'card' }, h('h3', {}, 'Backup de todos os cursos'),
      h('p', { class: 'muted' }, 'Exporte um arquivo com o seu progresso em todos os cursos para guardar ou continuar em outro aparelho.'),
      h('div', { class: 'row' },
        h('button', { class: 'ghost', onclick: exportAll }, '⬇ Exportar meus dados'),
        h('label', { class: 'ghost btnlike' }, '⬆ Importar meus dados', h('input', { type: 'file', accept: '.json', hidden: true, onchange: importAll })))));
    out.push(h('section', { class: 'card' }, h('h3', {}, 'PIN'),
      h('p', { class: 'muted' }, u.pin ? 'Seu perfil tem PIN.' : 'Seu perfil não tem PIN.'),
      h('div', { class: 'row' }, h('button', { class: 'ghost', onclick: changePin }, u.pin ? 'Trocar ou remover PIN' : 'Criar PIN'))));
    out.push(h('section', { class: 'card' }, h('h3', {}, 'Sair ou excluir'),
      h('div', { class: 'row' },
        h('button', { class: 'ghost', onclick: logout }, '↩ Trocar de usuário'),
        h('button', { class: 'ghost danger', onclick: deleteMe }, '🗑 Excluir meu perfil e progresso'))));
    return out;
  }

  async function changePin() {
    const u = currentUser();
    if (u.pin) { const old = prompt('Digite o PIN atual:'); if (old == null) return; if ((await hashPin(old)) !== u.pin) return toast('PIN incorreto.'); }
    const p = prompt('Novo PIN (4 a 8 números). Deixe vazio para ficar sem PIN:');
    if (p == null) return;
    if (p && !/^\d{4,8}$/.test(p)) return toast('O PIN deve ter de 4 a 8 números.');
    u.pin = p ? await hashPin(p) : null; saveUsers(); toast(p ? 'PIN salvo.' : 'PIN removido.'); render();
  }
  async function deleteMe() {
    const u = currentUser();
    if (!confirm(`Excluir o perfil “${u.name}” e TODO o progresso dele neste aparelho? Não dá para desfazer.`)) return;
    if (u.pin) { const p = prompt('Digite o PIN para confirmar:'); if (p == null || (await hashPin(p)) !== u.pin) return toast('PIN incorreto.'); }
    COURSES.forEach((c) => localStorage.removeItem(courseKey(c.id, u.id)));
    users = users.filter((x) => x.id !== u.id); saveUsers(); logout();
  }
  function exportAll() {
    const u = currentUser();
    const data = { formato: 'plataforma-cursos-v1', usuario: { name: u.name, avatar: u.avatar }, exportado: today(), cursos: {} };
    COURSES.forEach((c) => { const v = localStorage.getItem(courseKey(c.id)); if (v) data.cursos[c.id] = JSON.parse(v); });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    h('a', { href: URL.createObjectURL(blob), download: `progresso-${u.name.replace(/\W+/g, '-').toLowerCase()}-${today()}.json` }).click();
  }
  function importAll(e) {
    const f = e.target.files[0]; if (!f) return;
    f.text().then((t) => {
      try {
        const d = JSON.parse(t);
        if (d.formato !== 'plataforma-cursos-v1') { // backup antigo do curso de italiano
          if (d.done && d.history) { localStorage.setItem(courseKey('italiano'), JSON.stringify(d)); toast('Progresso de italiano importado!'); return location.reload(); }
          throw new Error('formato');
        }
        if (!confirm('Substituir o seu progresso pelos dados do arquivo?')) return;
        Object.entries(d.cursos || {}).forEach(([cid, v]) => localStorage.setItem(courseKey(cid), JSON.stringify(v)));
        toast('Dados importados!'); location.reload();
      } catch { toast('Arquivo inválido.'); }
    });
  }

  // ---------- Cabeçalho e roteamento ----------
  function header(course, view) {
    const u = currentUser();
    const brand = $('#brand'); const nav = $('#nav'); const box = $('#userbox');
    brand.innerHTML = '';
    brand.append(h('a', { href: '#inicio', class: 'brand-link' }, course ? h('span', { class: 'brand-icon' }, course.icon) : h('span', { class: 'brand-icon' }, '🎓'),
      course ? course.brand : h('span', {}, 'Plataforma de ', h('b', {}, 'Cursos'))));
    nav.innerHTML = '';
    if (course) {
      nav.append(h('a', { href: '#inicio', title: 'Todos os cursos' }, '⌂'));
      course.nav.forEach(([v, label]) => nav.append(h('a', { href: `#${course.id}/${v}`, class: v === view ? 'active' : '' }, label)));
    }
    box.innerHTML = '';
    if (u) box.append(h('a', { href: '#perfil', class: 'userchip' + (view === 'perfil' ? ' active' : ''), title: 'Meu perfil' }, h('span', {}, u.avatar), h('span', {}, u.name)));
    document.documentElement.style.setProperty('--verde', course ? course.color : '#009246');
    $('#footer').innerHTML = '';
    $('#footer').append(u ? h('span', {}, `Perfil: ${u.name} · progresso salvo neste navegador · `, h('a', { href: '#perfil' }, 'backup e troca de usuário')) : 'Plataforma de Cursos');
  }

  function render() {
    const main = $('#main');
    const route = (location.hash || '').slice(1);
    if (!currentUser()) {
      header(null, null); main.innerHTML = ''; loginView().forEach((el) => main.append(el)); return;
    }
    if (!inited) { inited = true; COURSES.forEach((c) => c.init && c.init()); }
    const old = COURSES.find((c) => (c.legacyRoutes || []).includes(route)); // links antigos (#hoje, #curso…)
    if (old) { location.replace(`#${old.id}/${route}`); return; }
    const [cid, view] = route.split('/');
    const course = COURSES.find((c) => c.id === cid);
    if (course) {
      header(course, view || 'hoje');
      if (course.render(view || 'hoje', main) !== 'keep') window.scrollTo(0, 0);
      return;
    }
    COURSES.forEach((c) => c.leave && c.leave());
    header(null, route);
    main.innerHTML = '';
    (route === 'perfil' ? accountView() : homeView()).forEach((el) => el && main.append(el));
    window.scrollTo(0, 0);
  }

  function start() {
    window.addEventListener('hashchange', render);
    render();
  }

  window.Plat = { h, $, toast, today, register, start, render, courseKey, currentUser, read, write };
})();
