<!-- ══════════════════════════════════════
     MODAL — Novo Projeto
══════════════════════════════════════ -->
<div class="modal-overlay" id="modal-project">
  <div class="modal-bg" onclick="closeProjectModal()" style="position:absolute;inset:0"></div>
  <div class="modal-box">
    <div class="modal-head">
      <div class="modal-title">Novo Projeto</div>
      <button class="modal-close" onclick="closeProjectModal()">✕</button>
    </div>

    <div class="field">
      <label>Nome do Projeto</label>
      <input type="text" id="proj-name" placeholder="Ex: Sistema de Gestão Escolar"/>
    </div>

    <div class="field">
      <label>Descrição</label>
      <textarea id="proj-desc" rows="3" placeholder="Objetivo e funcionalidades..."></textarea>
    </div>

    <div class="fields-2">
      <div class="field">
        <label>Tecnologias</label>
        <input type="text" id="proj-tech" placeholder="React, Node.js..."/>
      </div>
      <div class="field">
        <label>Status</label>
        <select id="proj-status">
          <option>Em desenvolvimento</option>
          <option>Concluído</option>
          <option>Buscando membros</option>
        </select>
      </div>
    </div>

    <button class="btn btn-primary"
            style="width:100%; padding:11px; font-size:13.5px; border-radius:var(--r8)"
            onclick="submitProject()">
      Publicar Projeto
    </button>
  </div>
</div>

<!-- ══════════════════════════════════════
     MODAL — Story
══════════════════════════════════════ -->
<div class="modal-overlay" id="modal-story">
  <div class="modal-bg" onclick="closeStory()" style="position:absolute;inset:0"></div>
  <div id="story-viewer" style="
    position: relative; z-index: 1;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--r16);
    width: 340px; max-width: 95vw;
    overflow: hidden;
    animation: slideUp .25s ease;
    box-shadow: var(--sh-md);
  ">
    <!-- Barra de progresso -->
    <div style="height:2px; background:var(--bg3); position:relative">
      <div id="story-progress"
           style="height:100%; background:var(--t1); width:0%; transition:width .05s linear">
      </div>
    </div>

    <!-- Conteúdo preenchido via JS -->
    <div id="story-content" style="
      padding: 22px; min-height: 260px;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 12px; text-align: center;
    "></div>

    <button onclick="closeStory()" style="
      position: absolute; top: 11px; right: 11px;
      background: var(--bg2); color: var(--t2);
      border-radius: var(--r6);
      width: 24px; height: 24px;
      font-size: 11px;
      display: flex; align-items: center; justify-content: center;
    ">✕</button>
  </div>
</div>