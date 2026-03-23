<!-- ══════════════════════════════════════
     AUTH — Login / Cadastro
══════════════════════════════════════ -->
<div id="page-auth">

  <!-- Painel esquerdo (hero) -->
  <div class="auth-left">
    <div class="auth-left-accent"></div>
    <div class="auth-left-accent2"></div>

    <div class="auth-brand">
      <div class="auth-brand-mark">S</div>
      <div class="auth-brand-name">
        SENAI <span style="color:rgba(255,255,255,.4)">Bloom</span>
      </div>
    </div>

    <div class="auth-left-body">
      <div class="auth-eyebrow">Rede social profissional</div>
      <div class="auth-headline">
        Conecte.<br>Aprenda.<br><span class="hl">Evolua.</span>
      </div>
      <div class="auth-desc">
        A rede dos futuros profissionais do Brasil. Compartilhe projetos,
        tire dúvidas e construa seu portfólio dentro da comunidade SENAI Bloom.
      </div>
      <div class="auth-features">
        <div class="auth-feature">
          <div class="auth-feature-dot"></div>
          <span><strong>Portfólio coletivo</strong> — publique e descubra projetos</span>
        </div>
        <div class="auth-feature">
          <div class="auth-feature-dot"></div>
          <span><strong>Comunidade ativa</strong> — dúvidas, eventos e conquistas</span>
        </div>
        <div class="auth-feature">
          <div class="auth-feature-dot"></div>
          <span><strong>Networking real</strong> — conecte-se com colegas e turmas</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Painel direito (formulário) -->
  <div class="auth-right">
    <div class="auth-form-box">
      <div class="auth-form-title" id="auth-heading">Bem-vindo de volta</div>
      <div class="auth-form-sub"  id="auth-sub">Entre na sua conta para continuar</div>

      <!-- Abas Login / Cadastro -->
      <div class="auth-tabs">
        <button class="auth-tab on" id="tab-login" onclick="authSwitch('login')">Entrar</button>
        <button class="auth-tab"    id="tab-reg"   onclick="authSwitch('reg')">Criar conta</button>
      </div>

      <!-- Formulário: Login -->
      <div id="form-login" class="auth-form">
        <div class="field">
          <label>E-mail institucional</label>
          <input type="email" id="l-email"
                 placeholder="nome@senai.br"
                 onkeydown="if(event.key==='Enter') doLogin()"/>
        </div>
        <div class="field">
          <label>Senha</label>
          <input type="password" id="l-pass"
                 placeholder="••••••••"
                 onkeydown="if(event.key==='Enter') doLogin()"/>
        </div>
        <button class="btn btn-primary auth-btn" onclick="doLogin()">
          Entrar na rede
        </button>
        <div class="auth-hint">
          Demo: qualquer e-mail válido + senha mín. 6 caracteres
        </div>
      </div>

      <!-- Formulário: Cadastro -->
      <div id="form-reg" class="auth-form hidden">
        <div class="fields-2">
          <div class="field">
            <label>Nome</label>
            <input type="text" id="r-name" placeholder="Seu nome"/>
          </div>
          <div class="field">
            <label>Turma</label>
            <input type="text" id="r-turma" placeholder="ADS-2A"/>
          </div>
        </div>
        <div class="field">
          <label>E-mail</label>
          <input type="email" id="r-email" placeholder="nome@senai.br"/>
        </div>
        <div class="field">
          <label>Curso</label>
          <select id="r-course">
            <option value="">Selecione seu curso</option>
            <option>Análise e Desenvolvimento de Sistemas</option>
            <option>Redes de Computadores</option>
            <option>Mecânica Industrial</option>
            <option>Eletrotécnica</option>
            <option>Automação Industrial</option>
            <option>Design Gráfico</option>
            <option>Logística</option>
            <option>Administração</option>
            <option>Segurança do Trabalho</option>
            <option>Qualidade</option>
          </select>
        </div>
        <div class="field">
          <label>Senha</label>
          <input type="password" id="r-pass" placeholder="Mínimo 6 caracteres"/>
        </div>
        <button class="btn btn-primary auth-btn" onclick="doRegister()">
          Criar minha conta
        </button>
      </div>

    </div>
  </div>

</div>