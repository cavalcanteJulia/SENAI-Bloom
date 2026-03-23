<!-- ══════════════════════════════════════
     SEÇÃO — Explorar
══════════════════════════════════════ -->
<section id="sec-explore" class="section">

  <div class="section-head">
    <div class="section-title">Explorar</div>
  </div>

  <div class="search-box">
    <svg viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
    <input class="search-input"
           id="explore-search"
           placeholder="Buscar alunos por nome, curso ou turma..."
           oninput="renderExplore(this.value)"/>
  </div>

  <div class="user-cards-grid" id="explore-grid"></div>

</section>