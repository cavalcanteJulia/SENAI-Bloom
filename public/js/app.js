/* ════════════════════════════════════════
   SENAI Connect — app.js
   Lógica principal do front-end.
   DB em memória (Map), renderização dinâmica.
════════════════════════════════════════ */


/* ════════════════════════════════════════
   UTILITÁRIOS
════════════════════════════════════════ */

function sanitize(s) {
  if (typeof s !== 'string') return '';
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
          .replace(/"/g,'&quot;').replace(/'/g,'&#x27;').trim();
}
function validateEmail(e)    { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function validatePassword(p) { return typeof p === 'string' && p.length >= 6; }

function timeAgo(ts) {
  const d = Date.now() - ts, m = Math.floor(d/60000), h = Math.floor(d/3600000), days = Math.floor(d/86400000);
  if (m < 1)    return 'agora';
  if (m < 60)   return m + 'min';
  if (h < 24)   return h + 'h';
  if (days < 7) return days + 'd';
  return new Date(ts).toLocaleDateString('pt-BR', { day:'2-digit', month:'short' });
}

const COLORS = ['#be123c','#1d4ed8','#15803d','#6d28d9','#c2410c','#0f766e','#334155','#9d174d','#0369a1','#4d7c0f'];
function colorFromStr(s) {
  let h = 0;
  for (const c of s) h = c.charCodeAt(0) + ((h << 5) - h);
  return COLORS[Math.abs(h) % COLORS.length];
}

function makeAv(u, size = 'av44', onClick = '') {
  const bg  = u.photo ? '' : `background:${colorFromStr(u.name)}`;
  const img = u.photo ? `<img src="${u.photo}" alt="${sanitize(u.name)}" loading="lazy"/>` : sanitize(u.name.charAt(0));
  const cl  = onClick ? `onclick="${onClick}"` : '';
  return `<div class="av ${size}" style="${bg}" ${cl}>${img}</div>`;
}
function makeAvWrap(u, size = 'av44', online = false, onClick = '') {
  return `<div class="av-wrap">${makeAv(u,size,onClick)}${online?'<div class="av-online"></div>':''}</div>`;
}


/* ════════════════════════════════════════
   BANCO DE DADOS EM MEMÓRIA
════════════════════════════════════════ */

const DB = {
  users: new Map(), posts: new Map(), projects: new Map(),
  notifications: new Map(), follows: new Map(), messages: new Map(),
};

const AVATAR_PHOTOS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
];
const POST_IMAGES = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=380&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&h=380&fit=crop',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&h=380&fit=crop',
  'https://images.unsplash.com/photo-1561835491-ed55060b6b44?w=700&h=380&fit=crop',
  'https://images.unsplash.com/photo-1581092921461-7031e8fbc93e?w=700&h=380&fit=crop',
];

/* Seed: Usuários */
[
  {id:'u1',name:'Carlos Mendes', email:'carlos@senai.br',course:'Análise e Dev. de Sistemas',turma:'ADS-2A',bio:'Desenvolvedor full stack ☕ | React · Node.js · MongoDB · Docker',  photo:AVATAR_PHOTOS[0],followers:142,following:87},
  {id:'u2',name:'Ana Lima',      email:'ana@senai.br',   course:'Design Gráfico',             turma:'DG-1B', bio:'UX/UI Designer 🎨 | Figma · Prototipagem · Design System',           photo:AVATAR_PHOTOS[1],followers:238,following:120},
  {id:'u3',name:'Pedro Souza',   email:'pedro@senai.br', course:'Redes de Computadores',      turma:'RD-3A', bio:'Network Engineer 🌐 | pfSense · Cisco · Linux',                      photo:AVATAR_PHOTOS[2],followers:89, following:65},
  {id:'u4',name:'Juliana Costa', email:'ju@senai.br',    course:'Eletrotécnica',              turma:'ET-2B', bio:'Energia e inovação ⚡ | Automação · SPDA',                            photo:AVATAR_PHOTOS[3],followers:176,following:93},
  {id:'u5',name:'Rafael Torres', email:'rafa@senai.br',  course:'Automação Industrial',       turma:'AI-1A', bio:'Robótica 🤖 | Arduino · Python · CAD/CAM',                            photo:AVATAR_PHOTOS[4],followers:67, following:44},
  {id:'u6',name:'Maria Oliveira',email:'maria@senai.br', course:'Administração',              turma:'ADM-2A',bio:'Gestão · RH · Logística 📊',                                          photo:AVATAR_PHOTOS[5],followers:195,following:148},
].forEach(u => DB.users.set(u.id, u));

/* Seed: Posts */
const now = Date.now();
[
  {id:'p1',authorId:'u1',content:'Finalizei meu TCC! 🚀 Sistema completo de gestão escolar com React, Node.js + Express e MongoDB. Foram 4 meses de trabalho intenso mas ficou exatamente como eu imaginei.\n\nRepositório público no GitHub — link nos comentários. PRs bem-vindos! ⭐',tags:['💻 Projeto','🏆 Conquista'],imageIndex:0,likes:['u2','u3','u4','u6'],comments:[{authorId:'u2',text:'Parabéns! A arquitetura ficou muito limpa 🔥',ts:now-3200000},{authorId:'u3',text:'Cara, que stack! Bora marcar uma call?',ts:now-1800000}],ts:now-7200000},
  {id:'p2',authorId:'u2',content:'Workshop GRATUITO de UX Design amanhã! 🎨\n\nFigma, prototipagem de alta fidelidade e design system do zero. Sala 14B às 19h. Vagas: 20 alunos ✌️',tags:['🎉 Evento'],imageIndex:1,likes:['u1','u5','u6','u3','u4'],comments:[],ts:now-14400000},
  {id:'p3',authorId:'u3',content:'Alguém configurou VPN site-to-site com pfSense e IKEv2? 🙏\n\nFase 1 negocia mas fase 2 cai a cada ~20 minutos. Revisei subnets, MTU, certificados, políticas IPSec... nada resolve.',tags:['❓ Dúvida'],imageIndex:null,likes:['u1'],comments:[{authorId:'u5',text:'Verifica o DPD timeout — coloca 30s e 5 retries!',ts:now-800000}],ts:now-28800000},
  {id:'p4',authorId:'u4',content:'Instalação elétrica entregue com nota máxima! ⚡🏠\n\nTrês meses: quadro DIN, SPDA, circuitos dedicados e automação de iluminação. Toda doc ABNT em dia!',tags:['💻 Projeto','🏆 Conquista'],imageIndex:2,likes:['u1','u2','u3','u5','u6'],comments:[{authorId:'u6',text:'Que orgulho, Ju! 👏',ts:now-43200000}],ts:now-86400000},
  {id:'p5',authorId:'u5',content:'Braço robótico finalizado! 🦾🤖\n\n• 5 DOF com servos MG996R\n• Controle Bluetooth\n• Garra pneumática\n• Precisão ±2mm\n\nFeira de Inovação SENAI em novembro!',tags:['💻 Projeto'],imageIndex:3,likes:['u1','u2','u4'],comments:[],ts:now-172800000},
  {id:'p6',authorId:'u6',content:'Primeira semana como estagiária de RH! 🎉\n\nJá participei de 3 processos seletivos e estruturei uma política de benefícios. SENAI me preparou demais!',tags:['🏆 Conquista'],imageIndex:4,likes:['u1','u2','u3','u4','u5'],comments:[{authorId:'u1',text:'Arrasando! 🥳',ts:now-259000000}],ts:now-259200000},
].forEach(p => DB.posts.set(p.id, p));

/* Seed: Projetos */
[
  {id:'j1',authorId:'u1',name:'GestãoSENAI',   desc:'Sistema web para gestão de alunos, frequência e notas.',          tech:['React','Node.js','MongoDB','Docker'],status:'Em desenvolvimento',ts:now-259200000},
  {id:'j2',authorId:'u2',name:'DesignKit SENAI',desc:'Biblioteca de componentes open-source com identidade SENAI.',     tech:['Figma','Storybook','Tailwind CSS'],  status:'Concluído',          ts:now-518400000},
  {id:'j3',authorId:'u3',name:'NetMonitor Pro', desc:'Dashboard de monitoramento de rede com alertas via WhatsApp.',    tech:['Python','Flask','SNMP','Redis'],     status:'Buscando membros',   ts:now-86400000},
  {id:'j4',authorId:'u5',name:'BraçoRobo v2.0',desc:'Segunda versão com câmera e visão computacional.',                 tech:['Arduino','C++','OpenCV'],           status:'Em desenvolvimento',ts:now-172800000},
  {id:'j5',authorId:'u4',name:'ElétriCAD Web', desc:'Diagramas elétricos com símbolos ABNT e exportação DWG/PDF.',     tech:['TypeScript','Canvas API','SVG'],    status:'Buscando membros',   ts:now-345600000},
  {id:'j6',authorId:'u6',name:'SENAI Jobs',     desc:'Plataforma de estágios exclusiva com matching de competências.',  tech:['Vue.js 3','PHP 8','MySQL'],         status:'Em desenvolvimento',ts:now-432000000},
].forEach(p => DB.projects.set(p.id, p));

/* Seed: Notificações */
[
  {id:'n1',cat:'like',   icon:'❤️',ts:now-1800000, read:false,msg:'<strong>Ana Lima</strong> curtiu sua publicação sobre o TCC'},
  {id:'n2',cat:'comment',icon:'💬',ts:now-3600000, read:false,msg:'<strong>Pedro Souza</strong> comentou: "Cara, que stack! Bora marcar uma call..."'},
  {id:'n3',cat:'follow', icon:'👤',ts:now-7200000, read:false,msg:'<strong>Juliana Costa</strong> começou a te seguir'},
  {id:'n4',cat:'proj',   icon:'🤝',ts:now-14400000,read:false,msg:'<strong>Rafael Torres</strong> te convidou para colaborar no BraçoRobo v2.0'},
  {id:'n5',cat:'event',  icon:'🎉',ts:now-86400000,read:true, msg:'Novo evento: <strong>Semana de Inovação SENAI 2025</strong> — inscrições até 30/10'},
].forEach(n => DB.notifications.set(n.id, n));

/* Seed: Follows e Mensagens */
DB.follows.set('me', new Set(['u1','u2']));
DB.messages.set('u2',[{from:'u2',text:'Oi! Vi seu projeto de TCC, ficou incrível! Posso contribuir com o design?',ts:now-3600000}]);
DB.messages.set('u3',[{from:'u3',text:'Você manja de Python? Precisando de ajuda no backend do NetMonitor 🙏',ts:now-7200000}]);
DB.messages.set('u4',[{from:'u4',text:'Viu o evento de eletrotécnica semana que vem? Vai ter palestrante da CEMIG!',ts:now-86400000},{from:'me',text:'Ainda não vi! Manda o link?? 👀',ts:now-82800000},{from:'u4',text:'senai.br/eventos — vai ter sorteio de kit de ferramentas 😄',ts:now-79200000},{from:'me',text:'Perfeito! Já me inscrevi. Obrigado!',ts:now-75600000}]);

const CONVERSATIONS = [
  {uid:'u2',preview:'Oi! Vi seu projeto de TCC, ficou incrível!', ts:now-3600000, unread:2},
  {uid:'u3',preview:'Você manja de Python? Precisando de ajuda...',ts:now-7200000, unread:1},
  {uid:'u4',preview:'senai.br/eventos — vai ter sorteio de kit',   ts:now-86400000,unread:0},
];


/* ════════════════════════════════════════
   ESTADO GLOBAL
════════════════════════════════════════ */

let currentUser = null, activeTags = [], feedFilter = 'all', activeChatUID = null, storyTimer = null;


/* ════════════════════════════════════════
   TOAST
════════════════════════════════════════ */

let _tt;
function showToast(msg, type = 'ok') {
  const el = document.getElementById('toast');
  el.innerHTML = `${type==='ok'?'✓':type==='info'?'i':'!'} ${msg}`;
  el.className = `show ${type}`;
  clearTimeout(_tt);
  _tt = setTimeout(() => el.className = '', 3000);
}


/* ════════════════════════════════════════
   AUTENTICAÇÃO
════════════════════════════════════════ */

function authSwitch(tab) {
  document.getElementById('tab-login').classList.toggle('on', tab === 'login');
  document.getElementById('tab-reg').classList.toggle('on', tab === 'reg');
  document.getElementById('form-login').classList.toggle('hidden', tab !== 'login');
  document.getElementById('form-reg').classList.toggle('hidden', tab !== 'reg');
  document.getElementById('auth-heading').textContent = tab === 'login' ? 'Bem-vindo de volta' : 'Crie sua conta';
  document.getElementById('auth-sub').textContent     = tab === 'login' ? 'Entre na sua conta para continuar' : 'Junte-se à comunidade SENAI';
}

function doLogin() {
  const email = document.getElementById('l-email').value;
  const pass  = document.getElementById('l-pass').value;
  if (!email || !pass)         { showToast('Preencha todos os campos','err'); return; }
  if (!validateEmail(email))   { showToast('E-mail inválido','err');          return; }
  if (!validatePassword(pass)) { showToast('Senha: mínimo 6 caracteres','err'); return; }
  let user = [...DB.users.values()].find(u => u.email === email);
  if (!user) {
    const n = email.split('@')[0];
    user = {id:'me',name:n.charAt(0).toUpperCase()+n.slice(1),email:sanitize(email),course:'SENAI',turma:'-',bio:'Olá! Novo no SENAI Connect 👋',photo:null,followers:0,following:0};
    DB.users.set('me', user);
  } else {
    user = {...user, id:'me'};
    DB.users.set('me', user);
  }
  currentUser = user;
  bootApp();
}

function doRegister() {
  const name   = sanitize(document.getElementById('r-name').value);
  const turma  = sanitize(document.getElementById('r-turma').value);
  const email  = sanitize(document.getElementById('r-email').value);
  const course = sanitize(document.getElementById('r-course').value);
  const pass   = document.getElementById('r-pass').value;
  if (!name||!email||!course||!pass) { showToast('Preencha todos os campos','err'); return; }
  if (!validateEmail(email))         { showToast('E-mail inválido','err');           return; }
  if (!validatePassword(pass))       { showToast('Senha: mínimo 6 caracteres','err'); return; }
  currentUser = {id:'me',name,email,course,turma:turma||'-',bio:'Olá! Acabei de entrar no SENAI Connect 🎓',photo:null,followers:0,following:0};
  DB.users.set('me', currentUser);
  showToast('Conta criada! Bem-vindo(a)');
  bootApp();
}

function doLogout() {
  currentUser = null;
  document.getElementById('page-auth').style.display = 'grid';
  document.getElementById('page-app').style.display  = 'none';
  document.getElementById('l-email').value = '';
  document.getElementById('l-pass').value  = '';
  showToast('Até logo!');
}


/* ════════════════════════════════════════
   BOOT DO APP
════════════════════════════════════════ */

function bootApp() {
  document.getElementById('page-auth').style.display = 'none';
  document.getElementById('page-app').style.display  = 'flex';

  const sbAv = document.getElementById('sb-av');
  sbAv.style.background = colorFromStr(currentUser.name);
  sbAv.textContent = currentUser.name.charAt(0);
  if (currentUser.photo) sbAv.innerHTML = `<img src="${currentUser.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>`;

  document.getElementById('sb-user-name').textContent   = currentUser.name;
  document.getElementById('sb-user-course').textContent = currentUser.course;

  const compAv = document.getElementById('composer-av');
  compAv.style.background = colorFromStr(currentUser.name);
  compAv.textContent = currentUser.name.charAt(0);
  if (currentUser.photo) compAv.innerHTML = `<img src="${currentUser.photo}" alt=""/>`;

  renderStories(); renderFeedFirebase(); renderExplore(); renderProjects();
  renderConversations(); renderNotifications(); renderRightPanel();
  navTo('feed', document.getElementById('nav-feed'));
}


/* ════════════════════════════════════════
   NAVEGAÇÃO
════════════════════════════════════════ */

function navTo(section, el) {
  document.querySelectorAll('.sb-item,.tb-item').forEach(i => i.classList.remove('on'));
  document.querySelectorAll('.section').forEach(s => s.classList.remove('on'));
  if (el) el.classList.add('on'); var tbId = el && el.id ? el.id.replace('nav-','tb-') : null; if (tbId) { var tbEl = document.getElementById(tbId); if(tbEl) tbEl.classList.add('on'); }
  document.getElementById(`sec-${section}`).classList.add('on');
  if (section === 'profile') renderProfile('me');
}


/* ════════════════════════════════════════
   STORIES
════════════════════════════════════════ */

function renderStories() {
  const c = document.getElementById('stories-container');
  let h = `<div class="story-item" onclick="showToast('Stories em breve!','info')"><div class="story-add-ring">＋</div><div class="story-label">Seu story</div></div>`;
  [...DB.users.values()].filter(u => u.id !== 'me').slice(0, 8).forEach((u, i) => {
    const inner = u.photo
      ? `<img src="${u.photo}" alt="${sanitize(u.name)}" loading="lazy"/>`
      : `<span style="font-family:var(--font-display);font-size:14px;font-weight:600;color:#fff">${u.name.charAt(0)}</span>`;
    h += `<div class="story-item" onclick="openStory('${u.id}')"><div class="story-ring ${i>3?'seen':''}"><div class="story-ring-inner">${inner}</div></div><div class="story-label">${sanitize(u.name.split(' ')[0])}</div></div>`;
  });
  c.innerHTML = h;
}

function openStory(uid) {
  const user = DB.users.get(uid); if (!user) return;
  const posts = [...DB.posts.values()].filter(p => p.authorId === uid);
  const prev  = posts.length
    ? `<div style="font-size:12.5px;color:var(--t2);line-height:1.6;max-width:270px">${sanitize(posts[0].content).replace(/\n/g,'<br>').substring(0,120)}${posts[0].content.length>120?'...':''}</div>`
    : `<div style="font-size:12.5px;color:var(--t3)">Nenhuma publicação recente</div>`;
  document.getElementById('story-content').innerHTML = `${makeAv(user,'av56')}<div style="font-size:14px;font-weight:600;letter-spacing:-.02em">${sanitize(user.name)}</div><div style="font-size:11.5px;color:var(--blue)">${sanitize(user.course)}</div>${prev}<button class="btn btn-primary xs" onclick="viewProfileFromStory('${uid}')">Ver perfil</button>`;
  document.getElementById('modal-story').classList.add('show');
  let p = 0;
  clearInterval(storyTimer);
  storyTimer = setInterval(() => { p++; document.getElementById('story-progress').style.width = p + '%'; if (p >= 100) closeStory(); }, 50);
}
function viewProfileFromStory(uid) { closeStory(); viewUserProfile(uid); }
function closeStory() { clearInterval(storyTimer); document.getElementById('modal-story').classList.remove('show'); }


/* ════════════════════════════════════════
   COMPOSER
════════════════════════════════════════ */

function addPostTag(tag)    { if (!activeTags.includes(tag)) { activeTags.push(tag); renderTagPreview(); } }
function removePostTag(tag) { activeTags = activeTags.filter(t => t !== tag); renderTagPreview(); }
function renderTagPreview() {
  document.getElementById('tag-preview-row').innerHTML = activeTags
    .map(t => `<span class="tag-pill" style="cursor:pointer" onclick="removePostTag('${t}')">${sanitize(t)} <span style="font-size:10px;opacity:.6">✕</span></span>`)
    .join('');
}
function publishPost() {
  const text = sanitize(document.getElementById('composer-text').value);

  if (!text) {
    showToast('Escreva algo antes!','err');
    return;
  }

  const postsRef = window.ref(window.db, "posts");

  window.push(postsRef, {
    author: currentUser.name,
    content: text,
    ts: Date.now()
  });

  document.getElementById('composer-text').value = '';
  showToast('Publicado!');
}


/* ════════════════════════════════════════
   FEED
════════════════════════════════════════ */

function setFeedFilter(f, btn) {
  feedFilter = f;
  document.querySelectorAll('.feed-tab').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderFeedFirebase();
}

function renderFeedFirebase() {
  let posts = [...DB.posts.values()].sort((a,b) => b.ts - a.ts);
  if (feedFilter === 'following')   { const fl = DB.follows.get('me')||new Set(); posts = posts.filter(p => fl.has(p.authorId)); }
  else if (feedFilter === 'projetos') posts = posts.filter(p => p.tags.some(t => t.includes('Projeto')));
  else if (feedFilter === 'duvidas')  posts = posts.filter(p => p.tags.some(t => t.includes('Dúvida')));
  else if (feedFilter === 'eventos')  posts = posts.filter(p => p.tags.some(t => t.includes('Evento')));
  const c = document.getElementById('feed-container');
  if (!posts.length) { c.innerHTML = `<div class="empty-state"><svg width="40" height="40" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><p>Nenhuma publicação nesta categoria</p></div>`; return; }
  c.innerHTML = posts.map(renderPost).join('');
}

function renderPost(post) {
  const author  = DB.users.get(post.authorId) || {name:'Usuário',photo:null,course:'SENAI'};
  const liked   = post.likes.includes('me');
  const imgHtml = post.imageIndex !== null && POST_IMAGES[post.imageIndex] ? `<img class="post-media" src="${POST_IMAGES[post.imageIndex]}" alt="" loading="lazy"/>` : '';
  const tagsHtml = post.tags.map(t => `<span class="tag-pill">${sanitize(t)}</span>`).join('');
  const commHtml = post.comments.slice(0,3).map(c => {
    const ca = DB.users.get(c.authorId) || {name:'?',photo:null};
    return `<div class="comment-item">${makeAv(ca,'av28')}<div class="comment-body"><div class="comment-name">${sanitize(ca.name)}</div><div class="comment-text">${sanitize(c.text)}</div></div></div>`;
  }).join('');
  return `<div class="post" id="post-${post.id}">
    <div class="post-inner">
      <div class="post-header">
        ${makeAvWrap(author,'av40',true,`viewUserProfile('${post.authorId}')`)}
        <div class="post-meta">
          <span class="post-author" onclick="viewUserProfile('${post.authorId}')">${sanitize(author.name)}</span>
          <div class="post-meta-row">
            <span class="post-course-tag">${sanitize(author.course)}</span>
            <span class="post-time">${timeAgo(post.ts)}</span>
          </div>
        </div>
        <button class="btn-icon" onclick="showToast('Opções em breve','info')"><svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/></svg></button>
      </div>
      <div class="post-text">${sanitize(post.content).replace(/\n/g,'<br>')}</div>
      ${post.tags.length ? `<div class="post-tags-row">${tagsHtml}</div>` : ''}
    </div>
    ${imgHtml}
    <div class="post-actions-bar">
      <button class="post-action ${liked?'liked':''}" id="like-btn-${post.id}" onclick="toggleLike('${post.id}')"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>${post.likes.length}</button>
      <button class="post-action" onclick="toggleComments('${post.id}')"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>${post.comments.length}</button>
      <button class="post-action" onclick="showToast('Link copiado!','info')"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>Compartilhar</button>
      <button class="post-action ml-auto" id="save-btn-${post.id}" onclick="this.classList.toggle('saved');showToast(this.classList.contains('saved')?'Salvo!':'Removido dos salvos','info')"><svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>
    </div>
    <div class="comments-panel" id="comments-${post.id}">
      <div class="comments-list">${commHtml}</div>
      <div class="comment-input-row">
        ${makeAv(currentUser||{name:'?',photo:null},'av28')}
        <input class="comment-input" id="comment-input-${post.id}" placeholder="Escreva um comentário..." onkeydown="if(event.key==='Enter') submitComment('${post.id}')"/>
        <button class="comment-send" onclick="submitComment('${post.id}')">Enviar</button>
      </div>
    </div>
  </div>`;
}

function toggleLike(postId) {
  const post = DB.posts.get(postId); if (!post) return;
  const idx  = post.likes.indexOf('me');
  if (idx === -1) post.likes.push('me'); else post.likes.splice(idx, 1);
  const btn = document.getElementById(`like-btn-${postId}`);
  if (btn) { btn.className = `post-action ${post.likes.includes('me')?'liked':''}`; btn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>${post.likes.length}`; }
}

function toggleComments(postId) {
  const p = document.getElementById(`comments-${postId}`); if (!p) return;
  p.classList.toggle('open');
  if (p.classList.contains('open')) { const i = document.getElementById(`comment-input-${postId}`); if (i) i.focus(); }
}

function submitComment(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  const text  = sanitize(input.value); if (!text) return;
  const post  = DB.posts.get(postId);  if (!post) return;
  post.comments.push({authorId:'me', text, ts:Date.now()});
  input.value = '';
  renderFeedFirebase();
  setTimeout(() => { const p = document.getElementById(`comments-${postId}`); if (p) p.classList.add('open'); }, 30);
}


/* ════════════════════════════════════════
   EXPLORAR
════════════════════════════════════════ */

function renderExplore(query = '') {
  let users = [...DB.users.values()].filter(u => u.id !== 'me');
  if (query) {
    const q = query.toLowerCase();
    users = users.filter(u => u.name.toLowerCase().includes(q) || u.course.toLowerCase().includes(q) || (u.turma||'').toLowerCase().includes(q));
  }
  const grid = document.getElementById('explore-grid');
  if (!users.length) { grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p>Nenhum resultado para "${sanitize(query)}"</p></div>`; return; }
  grid.innerHTML = users.map(u => {
    const following = DB.follows.get('me')?.has(u.id);
    return `<div class="user-card" onclick="viewUserProfile('${u.id}')">
      <div style="display:flex;justify-content:center"><div class="av-wrap">${makeAv(u,'av80')}<div class="av-online"></div></div></div>
      <div class="uc-name">${sanitize(u.name)}</div>
      <div class="uc-course">${sanitize(u.course)}</div>
      <div class="uc-turma">${sanitize(u.turma||'')}</div>
      <div class="uc-stats"><div class="uc-stat"><strong>${u.followers}</strong><span>Seguidores</span></div><div class="uc-stat"><strong>${u.following}</strong><span>Seguindo</span></div></div>
      <button class="btn btn-outline ${following?'active':''}" onclick="event.stopPropagation();toggleFollow('${u.id}',this)">${following?'✓ Seguindo':'+ Seguir'}</button>
    </div>`;
  }).join('');
}

function toggleFollow(uid, btn) {
  const f = DB.follows.get('me') || new Set();
  if (f.has(uid)) { f.delete(uid); btn.textContent='+ Seguir'; btn.classList.remove('active'); showToast('Deixou de seguir'); }
  else            { f.add(uid);    btn.textContent='✓ Seguindo'; btn.classList.add('active');   showToast('Seguindo!'); }
  DB.follows.set('me', f);
}


/* ════════════════════════════════════════
   PROJETOS
════════════════════════════════════════ */

function renderProjects() {
  document.getElementById('projects-grid').innerHTML = [...DB.projects.values()].sort((a,b) => b.ts-a.ts).map(p => {
    const author = DB.users.get(p.authorId) || {name:'?',photo:null};
    const sc = p.status==='Concluído' ? 'st-done' : p.status==='Buscando membros' ? 'st-team' : 'st-dev';
    return `<div class="project-card"><div class="proj-top"></div><div class="proj-body">
      <span class="proj-status ${sc}">${sanitize(p.status)}</span>
      <div class="proj-title">${sanitize(p.name)}</div>
      <div class="proj-desc">${sanitize(p.desc)}</div>
      <div class="proj-chips">${p.tech.map(t=>`<span class="chip">${sanitize(t)}</span>`).join('')}</div>
      <div class="proj-footer">${makeAv(author,'av28')}<span>${sanitize(author.name)}</span><span>${timeAgo(p.ts)}</span></div>
    </div></div>`;
  }).join('');
}

function openProjectModal()  { document.getElementById('modal-project').classList.add('show'); }
function closeProjectModal() { document.getElementById('modal-project').classList.remove('show'); }

function submitProject() {
  const name   = sanitize(document.getElementById('proj-name').value);
  const desc   = sanitize(document.getElementById('proj-desc').value);
  const tech   = sanitize(document.getElementById('proj-tech').value);
  const status = document.getElementById('proj-status').value;
  if (!name || !desc) { showToast('Nome e descrição obrigatórios','err'); return; }
  const id = 'proj_' + Date.now();
  DB.projects.set(id, {id, authorId:'me', name, desc, tech:tech.split(',').map(t=>t.trim()).filter(Boolean), status, ts:Date.now()});
  closeProjectModal(); renderProjects();
  showToast('Projeto publicado!');
  ['proj-name','proj-desc','proj-tech'].forEach(x => document.getElementById(x).value = '');
}


/* ════════════════════════════════════════
   MENSAGENS
════════════════════════════════════════ */

function renderConversations() {
  document.getElementById('conv-list-items').innerHTML = CONVERSATIONS.map(conv => {
    const user = DB.users.get(conv.uid) || {name:'?',photo:null,course:''};
    return `<div class="conv-item" id="conv-${conv.uid}" onclick="openChat('${conv.uid}',this)">
      ${makeAvWrap(user,'av40',conv.unread>0)}
      <div class="conv-info"><div class="conv-name">${sanitize(user.name)}</div><div class="conv-preview">${sanitize(conv.preview)}</div></div>
      <div class="conv-meta"><span class="conv-time">${timeAgo(conv.ts)}</span>${conv.unread>0?`<span class="badge">${conv.unread}</span>`:''}</div>
    </div>`;
  }).join('');
}

function openChat(uid, el) {
  document.querySelectorAll('.conv-item').forEach(i => i.classList.remove('on'));
  if (el) el.classList.add('on'); var tbId = el && el.id ? el.id.replace('nav-','tb-') : null; if (tbId) { var tbEl = document.getElementById(tbId); if(tbEl) tbEl.classList.add('on'); }
  activeChatUID = uid;
  const user = DB.users.get(uid); if (!user) return;
  if (!DB.messages.has(uid)) DB.messages.set(uid, []);
  document.getElementById('chat-area').innerHTML = `
    <div class="chat-header">${makeAvWrap(user,'av40',true)}<div><div class="chat-user-name">${sanitize(user.name)}</div><div class="chat-user-status">● Online agora · ${sanitize(user.course)}</div></div></div>
    <div class="chat-messages" id="chat-msgs">${renderBubbles(uid)}</div>
    <div class="chat-input-area">
      <button class="chat-emoji-btn" onclick="showToast('Emojis em breve','info')">😊</button>
      <input class="chat-text-input" id="chat-input" placeholder="Digite uma mensagem..." onkeydown="if(event.key==='Enter') sendMessage('${uid}')"/>
      <button class="chat-send-btn" onclick="sendMessage('${uid}')">Enviar</button>
    </div>`;
  const msgs = document.getElementById('chat-msgs');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
  document.getElementById('badge-msg').style.display = 'none';
}

function renderBubbles(uid) {
  return (DB.messages.get(uid)||[]).map(m =>
    `<div class="msg-group ${m.from==='me'?'mine':'theirs'}"><div class="bubble ${m.from==='me'?'mine':'theirs'}">${sanitize(m.text)}</div><div class="bubble-time">${timeAgo(m.ts)}</div></div>`
  ).join('');
}

function sendMessage(uid) {
  const input = document.getElementById('chat-input');
  const text  = sanitize(input.value); if (!text) return;
  const msgs  = DB.messages.get(uid) || [];
  msgs.push({from:'me', text, ts:Date.now()});
  DB.messages.set(uid, msgs);
  input.value = '';
  const area = document.getElementById('chat-msgs');
  area.innerHTML = renderBubbles(uid);
  area.scrollTop = area.scrollHeight;
  const R = ['Boa! Vou ver isso mais tarde 👍','Entendido! Te respondo em breve.','Que interessante!','É verdade!','Ótima ideia!','Combinado ✅','Obrigado!'];
  setTimeout(() => { msgs.push({from:uid, text:R[Math.floor(Math.random()*R.length)], ts:Date.now()}); DB.messages.set(uid,msgs); area.innerHTML=renderBubbles(uid); area.scrollTop=area.scrollHeight; }, 1000 + Math.random()*1200);
}


/* ════════════════════════════════════════
   NOTIFICAÇÕES
════════════════════════════════════════ */

function renderNotifications() {
  document.getElementById('notif-list').innerHTML = [...DB.notifications.values()]
    .sort((a,b) => b.ts-a.ts)
    .map(n => `<div class="notif-item ${n.read?'':'unread'}" onclick="readNotif('${n.id}',this)">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-body"><div class="notif-text">${n.msg}</div><div class="notif-time-txt">${timeAgo(n.ts)}</div></div>
      ${!n.read ? '<div class="notif-dot"></div>' : `<span style="font-size:11px;color:var(--t3)">${timeAgo(n.ts)}</span>`}
    </div>`).join('');
  updateNotifBadge();
}
function readNotif(id, el) { const n = DB.notifications.get(id); if(n) n.read=true; el.classList.remove('unread'); el.querySelector('.notif-dot')?.remove(); updateNotifBadge(); }
function markAllNotifRead() { DB.notifications.forEach(n => n.read=true); renderNotifications(); showToast('Tudo lido'); }
function updateNotifBadge() { const u=[...DB.notifications.values()].filter(n=>!n.read).length; const b=document.getElementById('badge-notif'); b.textContent=u; b.style.display=u?'':'none'; }


/* ════════════════════════════════════════
   PERFIL
════════════════════════════════════════ */

function viewUserProfile(uid) { navTo('profile', document.getElementById('nav-profile')); renderProfile(uid); }

function renderProfile(uid = 'me') {
  const user      = DB.users.get(uid) || currentUser; if (!user) return;
  const isMe      = uid === 'me';
  const userPosts = [...DB.posts.values()].filter(p => p.authorId === uid);
  const following = DB.follows.get('me')?.has(uid);
  const actionBtns = isMe
    ? `<button class="btn btn-outline sm" onclick="showToast('Editar perfil em breve','info')">Editar Perfil</button>`
    : `<div style="display:flex;gap:7px"><button class="btn btn-ghost" style="border:1px solid var(--border)" onclick="openChatFromProfile('${uid}')">💬 Mensagem</button><button class="btn btn-outline sm ${following?'active':''}" id="follow-btn-profile" onclick="followFromProfile('${uid}')">${following?'✓ Seguindo':'+ Seguir'}</button></div>`;
  const badges = ['🎓 SENAI', `📍 ${sanitize(user.course)}`, ...(userPosts.length>=3?['✍️ Criador']:[]), ...((user.followers||0)>=100?['⭐ Popular']:[])];
  document.getElementById('profile-content').innerHTML = `
    <div class="profile-cover"><div class="profile-cover-lines"></div><div class="profile-cover-accent"></div></div>
    <div class="profile-info-card">
      <div class="profile-av-row"><div class="profile-av-border">${makeAv(user,'av100')}</div>${actionBtns}</div>
      <div class="profile-name">${sanitize(user.name)}</div>
      <div class="profile-handle">${sanitize(user.course)} · Turma ${sanitize(user.turma||'-')}</div>
      <div class="profile-bio">${sanitize(user.bio||'')}</div>
      <div class="profile-stats">
        <div class="profile-stat"><strong>${userPosts.length}</strong><span>Posts</span></div>
        <div class="profile-stat"><strong>${user.followers||0}</strong><span>Seguidores</span></div>
        <div class="profile-stat"><strong>${user.following||0}</strong><span>Seguindo</span></div>
      </div>
      <div class="profile-badges-row">${badges.map(b=>`<span class="profile-badge">${b}</span>`).join('')}</div>
    </div>
    <div class="profile-posts-title">Publicações</div>
    ${userPosts.length ? userPosts.sort((a,b)=>b.ts-a.ts).map(renderPost).join('') : '<div class="empty-state"><p>Nenhuma publicação ainda</p></div>'}`;
}

function followFromProfile(uid) {
  const f=DB.follows.get('me')||new Set(), btn=document.getElementById('follow-btn-profile');
  if (f.has(uid)) { f.delete(uid); if(btn){btn.textContent='+ Seguir';btn.classList.remove('active');} showToast('Deixou de seguir'); }
  else            { f.add(uid);    if(btn){btn.textContent='✓ Seguindo';btn.classList.add('active');}  showToast('Seguindo!'); }
  DB.follows.set('me', f);
}
function openChatFromProfile(uid) { navTo('messages', document.getElementById('nav-messages')); setTimeout(()=>{ const el=document.getElementById(`conv-${uid}`); openChat(uid, el||null); }, 60); }


/* ════════════════════════════════════════
   PAINEL DIREITO
════════════════════════════════════════ */

function renderRightPanel() {
  document.getElementById('rp-trends').innerHTML = [
    {tag:'💻 #ProjetoTCC',count:42},{tag:'🎉 #SemanaInovação',count:38},
    {tag:'📚 #ADS2025',count:31},{tag:'🤖 #AutomaçãoSENAI',count:24},{tag:'❓ #DúvidasRedes',count:18},
  ].map(t => `<div class="trend-item"><span class="trend-name">${t.tag}</span><span class="trend-count">${t.count}</span></div>`).join('');

  document.getElementById('rp-suggestions').innerHTML = [...DB.users.values()].filter(u=>u.id!=='me').slice(0,4).map(u => {
    const following = DB.follows.get('me')?.has(u.id);
    return `<div class="sug-item">${makeAv(u,'av36')}<div class="sug-info"><div class="sug-name">${sanitize(u.name)}</div><div class="sug-course">${sanitize(u.course)}</div></div><button class="btn btn-outline xs ${following?'active':''}" id="rp-follow-${u.id}" onclick="toggleRpFollow('${u.id}')">${following?'✓':'Seguir'}</button></div>`;
  }).join('');
}

function toggleRpFollow(uid) {
  const f=DB.follows.get('me')||new Set(), btn=document.getElementById(`rp-follow-${uid}`);
  if (f.has(uid)) { f.delete(uid); if(btn){btn.textContent='Seguir';btn.classList.remove('active');} showToast('Deixou de seguir'); }
  else            { f.add(uid);    if(btn){btn.textContent='✓';btn.classList.add('active');}         showToast('Seguindo!'); }
  DB.follows.set('me', f);
}


/* ════════════════════════════════════════
   ATALHOS DE TECLADO
════════════════════════════════════════ */

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeProjectModal(); closeStory(); }
});

/* ── Topbar: preenche info do usuário ── */
(function patchBootForTopbar() {
  const _orig = bootApp;
  // bootApp already runs; hook via DOMContentLoaded override not needed —
  // we override the sb-av / sb-user elements with topbar equivalents below.
  // The topbar elements are filled after bootApp calls renderStories etc.
  document.addEventListener('DOMContentLoaded', function() {
    const _boot = window.bootApp;
    window.bootApp = function() {
      _boot();
      fillTopbarUser();
    };
  });
})();

function fillTopbarUser() {
  if (!currentUser) return;
  const el = document.getElementById('tb-user-name');
  const el2 = document.getElementById('tb-user-role');
  const av = document.getElementById('tb-av');
  if (el)  el.textContent  = currentUser.name;
  if (el2) el2.textContent = currentUser.course || 'SENAI Bloom';
  if (av) {
    av.style.background = colorFromStr(currentUser.name);
    av.textContent = currentUser.name.charAt(0);
    if (currentUser.photo) av.innerHTML = `<img src="${currentUser.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>`;
  }
}

function renderFeedFirebase() {
  const container = document.getElementById('feed-container');
  const postsRef = window.ref(window.db, "posts");

  window.onValue(postsRef, (snapshot) => {
    container.innerHTML = "";

    snapshot.forEach((item) => {
      const post = item.val();

      container.innerHTML += `
        <div class="post">
          <div class="post-inner">
            <strong>${post.author}</strong>
            <p>${post.content}</p>
            <span style="font-size:12px;color:gray">${timeAgo(post.ts)}</span>
          </div>
        </div>
      `;
    });
  });
}