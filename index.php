<?php
/**
 * SENAI Bloom — index.php
 * Layout renovado: topbar horizontal + feed central
 */
?>
<!DOCTYPE html>
<html lang="pt-BR">
<?php include 'includes/head.php'; ?>
<body>

<?php include 'pages/auth.php'; ?>

<div id="page-app">

  <!-- TOPBAR -->
  <nav id="topbar">
    <div class="tb-brand">
      <div class="tb-brand-mark">S</div>
      <div class="tb-brand-name">SENAI <span>Bloom</span></div>
    </div>

    <div class="tb-nav">
      <div class="tb-item on" id="tb-feed" onclick="navTo('feed', document.getElementById('nav-feed'))">
        <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        <span>Feed</span>
      </div>
      <div class="tb-item" id="tb-explore" onclick="navTo('explore', document.getElementById('nav-explore'))">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span>Explorar</span>
      </div>
      <div class="tb-item" id="tb-projects" onclick="navTo('projects', document.getElementById('nav-projects'))">
        <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        <span>Projetos</span>
      </div>
      <div class="tb-item" id="tb-messages" onclick="navTo('messages', document.getElementById('nav-messages'))">
        <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span>Mensagens</span>
        <span class="tb-count" id="badge-msg">3</span>
      </div>
      <div class="tb-item" id="tb-notifications" onclick="navTo('notifications', document.getElementById('nav-notifications'))">
        <svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        <span>Notificações</span>
        <span class="tb-count" id="badge-notif">5</span>
      </div>
      <div class="tb-item" id="tb-profile" onclick="navTo('profile', document.getElementById('nav-profile'))">
        <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Meu Perfil</span>
      </div>
    </div>

    <div class="tb-right">
      <div class="tb-user" onclick="navTo('profile', document.getElementById('nav-profile'))">
        <div class="av av32" id="tb-av"></div>
        <div class="tb-user-info">
          <div class="tb-user-name" id="tb-user-name">—</div>
          <div class="tb-user-role" id="tb-user-role">—</div>
        </div>
      </div>
      <button class="tb-logout" onclick="doLogout()" title="Sair">↩</button>
    </div>
  </nav>

  <!-- Sidebar oculta mantida para compatibilidade com o JS -->
  <aside class="sidebar" style="display:none!important">
    <div class="sb-brand">
      <div class="sb-brand-mark">S</div>
      <div class="sb-brand-name">SENAI <span>Bloom</span></div>
    </div>
    <nav>
      <div class="sb-item on" id="nav-feed"          onclick="navTo('feed', this)">Feed</div>
      <div class="sb-item"    id="nav-explore"        onclick="navTo('explore', this)">Explorar</div>
      <div class="sb-item"    id="nav-projects"       onclick="navTo('projects', this)">Projetos</div>
      <div class="sb-item"    id="nav-messages"       onclick="navTo('messages', this)">
        Mensagens <span class="sb-item-count" id="badge-msg-sb">3</span>
      </div>
      <div class="sb-item"    id="nav-notifications"  onclick="navTo('notifications', this)">Notificações</div>
      <div class="sb-item"    id="nav-profile"        onclick="navTo('profile', this)">Meu Perfil</div>
    </nav>
    <div class="sb-footer">
      <div class="sb-user-row" id="sb-user-row">
        <div class="av av36" id="sb-av"></div>
        <div class="sb-user-info">
          <div class="sb-user-name"   id="sb-user-name">—</div>
          <div class="sb-user-course" id="sb-user-course">—</div>
        </div>
        <button class="sb-logout" onclick="event.stopPropagation(); doLogout()">↩</button>
      </div>
    </div>
  </aside>

  <!-- Área central -->
  <div class="main">
    <div class="feed-col">
      <?php include 'pages/feed.php'; ?>
      <?php include 'pages/explore.php'; ?>
      <?php include 'pages/projects.php'; ?>
      <?php include 'pages/messages.php'; ?>
      <?php include 'pages/notifications.php'; ?>
      <?php include 'pages/profile.php'; ?>
    </div>

    <?php include 'includes/right-panel.php'; ?>
  </div>

</div>

<?php include 'includes/modals.php'; ?>
<div id="toast"></div>
<script type="module" src="public/js/firebase.js"></script>
<script src="public/js/app.js"></script>
<script src="public/js/app.js"></script>
</body>
</html>