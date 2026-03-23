<!-- ══════════════════════════════════════
     SEÇÃO — Mensagens
══════════════════════════════════════ -->
<section id="sec-messages" class="section">

  <div class="section-head">
    <div class="section-title">Mensagens</div>
  </div>

  <div class="messages-layout">

    <!-- Lista de conversas -->
    <div class="conv-list">
      <div class="conv-list-head">
        Conversas
        <span style="font-size:11px; color:var(--red); font-weight:600">3 novas</span>
      </div>
      <div id="conv-list-items"></div>
    </div>

    <!-- Área do chat (preenchida via JS ao selecionar conversa) -->
    <div class="chat-area" id="chat-area">
      <div class="chat-placeholder">
        <svg width="44" height="44" viewBox="0 0 24 24">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <p style="font-size:13px; color:var(--t3)">Selecione uma conversa</p>
      </div>
    </div>

  </div>

</section>