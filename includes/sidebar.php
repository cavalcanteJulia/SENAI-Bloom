<aside class="sidebar">

  <!-- Brand -->
  <div class="sb-brand">
    <div class="sb-brand-mark">S</div>
    <div class="sb-brand-name">SENAI <span>Bloom</span></div>
  </div>

  <!-- Nav principal -->
  <div class="sb-section-label">Principal</div>
  <nav>
    <div class="sb-item on" id="nav-feed" onclick="navTo('feed', this)">
      <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      Feed
    </div>
    <div class="sb-item" id="nav-explore" onclick="navTo('explore', this)">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      Explorar
    </div>
    <div class="sb-item" id="nav-projects" onclick="navTo('projects', this)">
      <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
      Projetos
    </div>
  </nav>

  <!-- Nav social -->
  <div class="sb-section-label">Social</div>
  <nav>
    <div class="sb-item" id="nav-messages" onclick="navTo('messages', this)">
      <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      Mensagens
      <span class="sb-item-count" id="badge-msg">3</span>
    </div>
    <div class="sb-item" id="nav-notifications" onclick="navTo('notifications', this)">
      <svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
      Notificações
      <span class="sb-item-count" id="badge-notif">5</span>
    </div>
    <div class="sb-item" id="nav-profile" onclick="navTo('profile', this)">
      <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      Meu Perfil
    </div>
  </nav>

  <!-- Footer: usuário logado + logout -->
  <div class="sb-footer">
    <div class="sb-user-row"
         onclick="navTo('profile', document.getElementById('nav-profile'))"
         id="sb-user-row">
      <div class="av av36" id="sb-av"></div>
      <div class="sb-user-info">
        <div class="sb-user-name"   id="sb-user-name">—</div>
        <div class="sb-user-course" id="sb-user-course">—</div>
      </div>
      <button class="sb-logout"
              onclick="event.stopPropagation(); doLogout()"
              title="Sair">↩</button>
    </div>
  </div>

</aside>