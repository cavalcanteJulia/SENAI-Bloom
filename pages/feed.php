<!-- ══════════════════════════════════════
     SEÇÃO — Feed
══════════════════════════════════════ -->
<section id="sec-feed" class="section on">

  <div class="section-head">
    <div>
      <div class="section-title">Feed</div>
      <div class="section-sub">O que está acontecendo no SENAI Bloom</div>
    </div>
  </div>

  <!-- Stories -->
  <div class="stories-row" id="stories-container"></div>

  <!-- Composer -->
  <div class="composer">
    <div class="composer-top">
      <div class="av av40" id="composer-av"></div>
      <textarea class="composer-textarea"
                id="composer-text"
                placeholder="Compartilhe algo com sua turma..."
                rows="3"></textarea>
    </div>
    <div class="composer-divider"></div>
    <div class="composer-bottom">
      <div class="composer-actions">
        <button class="composer-act" onclick="addPostTag('📚 Estudo')"    title="Estudo">📚</button>
        <button class="composer-act" onclick="addPostTag('💻 Projeto')"   title="Projeto">💻</button>
        <button class="composer-act" onclick="addPostTag('🎉 Evento')"    title="Evento">🎉</button>
        <button class="composer-act" onclick="addPostTag('❓ Dúvida')"    title="Dúvida">❓</button>
        <button class="composer-act" onclick="addPostTag('🏆 Conquista')" title="Conquista">🏆</button>
      </div>
      <button class="btn btn-primary sm" onclick="publishPost()">Publicar</button>
    </div>
    <div id="tag-preview-row" class="tag-preview-row"></div>
  </div>

  <!-- Abas do feed -->
  <div class="feed-tabs">
    <button class="feed-tab on" onclick="setFeedFilter('all',      this)">Para você</button>
    <button class="feed-tab"    onclick="setFeedFilter('following', this)">Seguindo</button>
    <button class="feed-tab"    onclick="setFeedFilter('projetos',  this)">Projetos</button>
    <button class="feed-tab"    onclick="setFeedFilter('duvidas',   this)">Dúvidas</button>
    <button class="feed-tab"    onclick="setFeedFilter('eventos',   this)">Eventos</button>
  </div>

  <!-- Posts renderizados via JS -->
  <div id="feed-container"></div>

</section>