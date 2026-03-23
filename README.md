# SENAI Connect

Rede social profissional para alunos SENAI.

## Estrutura do Projeto

```
senai-connect/
│
├── index.php               ← Ponto de entrada principal
│
├── includes/               ← Componentes PHP reutilizáveis
│   ├── head.php            ← <head> com meta tags e links de CSS
│   ├── sidebar.php         ← Sidebar de navegação
│   ├── right-panel.php     ← Painel direito (tendências, sugestões)
│   └── modals.php          ← Modais (projeto, story)
│
├── pages/                  ← Seções do app (incluídas pelo index)
│   ├── auth.php            ← Tela de login e cadastro
│   ├── feed.php            ← Feed principal
│   ├── explore.php         ← Explorar alunos
│   ├── projects.php        ← Projetos
│   ├── messages.php        ← Mensagens
│   ├── notifications.php   ← Notificações
│   └── profile.php         ← Perfil do usuário
│
├── public/                 ← Assets estáticos
│   ├── css/
│   │   └── style.css       ← Estilos completos (organizados por seção)
│   └── js/
│       └── app.js          ← Lógica JavaScript completa
│
└── assets/                 ← Imagens, ícones, etc. (vazio por enquanto)
```

## Como rodar

1. Instale o PHP (>= 7.4) ou XAMPP/Laragon
2. Na pasta raiz do projeto, rode:
   ```bash
   php -S localhost:8000
   ```
3. Acesse `http://localhost:8000`

## Tecnologias

- **PHP** — renderização server-side dos templates
- **CSS puro** — design tokens via variáveis CSS, sem framework
- **JavaScript vanilla** — lógica do app (DB em memória, renderização dinâmica)
- **Google Fonts** — Plus Jakarta Sans + Sora
