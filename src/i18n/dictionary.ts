export type Lang = "en" | "pt";

const en = {
  nav: {
    home: "Home",
    about: "About",
    work: "Work",
    contact: "Contact",
    resume: "Resume",
    resumeSoon: "Resume coming soon",
  },
  hero: {
    hello: "Hi, I'm",
    role: "Software Developer",
    tagline:
      "I build real products from the first doc to the last deploy. Typed, secure and made to last.",
    cta: "Get in touch",
    more: "Learn more",
    available: "Open to jobs & freelance projects",
  },
  about: {
    title: "Code with purpose,",
    titleAccent: "documentation first.",
    bio: [
      "I'm Erick: married, Christian, and passionate about turning real-world problems into software that people actually use.",
      "Today I work as a PHP developer at an ERP company, I hold a degree in Data Science and I'm starting a postgraduate program in Software Engineering.",
      "Outside office hours I build my own products from scratch and take them to production: from a barbershop management system with AI on WhatsApp to remote PC access written in Python. I pick the technology to fit the problem. The method stays the same: documentation before code, clean architecture and data security from the very first commit.",
    ],
    stats: [
      { value: 7, suffix: "", label: "products built" },
      { value: 9, suffix: "+", label: "technologies in daily use" },
    ],
    facts: [
      { k: "Now", v: "PHP Developer · ERP" },
      { k: "Degree", v: "Data Science" },
      { k: "Studying", v: "Postgrad in Software Engineering" },
      { k: "Based in", v: "Brazil" },
    ],
    processTitle: "How I work",
    process: [
      {
        t: "Document",
        d: "PRD, data modeling, architecture and technical decisions.",
      },
      { t: "Architect", d: "Layer separation, structure and planning." },
      { t: "Protect", d: "RLS, tenant isolation and security best practices." },
      { t: "Build", d: "Clean, typed and testable code, guided by the docs." },
      { t: "Ship", d: "Deploy, monitor and evolve based on real usage." },
    ],
  },
  work: {
    title: "Products I built",
    titleAccent: "and real people use.",
    live: "Live site",
    code: "Code",
    status: {
      production: "In production",
      live: "Live",
      daily: "Daily use",
      weekly: "Used every week",
      custom: "Custom-built",
      opensource: "Open source",
    },
    projects: {
      barber: {
        tagline: "Barbershop management system with an AI attendant on WhatsApp.",
        desc: "I built the system barbershops use to run their schedule, orders, stock, commissions and membership club. On WhatsApp, an AI attendant books, moves and cancels appointments by checking the schedule, and staff can take over the chat. Closing an order updates the stock, works out the commission and records the sale. The database blocks double bookings and isolates each barbershop's data. In production with real customers.",
      },
      finance: {
        tagline: "Real financial control, battle-tested daily.",
        desc: "Born from my own need to organize money, it evolved into a full finance tool with AI-powered insights. Clarity on where every cent goes.",
      },
      remote: {
        tagline: "A home-made AnyDesk: control my PC from the browser.",
        desc: "A Python server on the Windows PC streams the screen over WebSocket and drives mouse and keyboard through the Win32 API. Any browser, including a phone, connects through Tailscale, with no ports opened on the router. Touch gestures, multiple monitors, text paste with accents and password login with scrypt and lockout.",
      },
      despesas: {
        tagline: "Go to the market with your list ready and budget in check.",
        desc: "Plan your shopping list before leaving home, track spending in real time and get AI-powered product suggestions. Budget, purchase history and spending insights included.",
      },
      board: {
        tagline: "From a Trello clone to my command center.",
        desc: "Started as a Kanban study and became the tool that organizes my projects and routines every day. Built it, used it, kept improving it.",
        highlights: ["Boards, lists and drag-and-drop cards", "Authentication with Better Auth", "Tested with Vitest"],
      },
      church: {
        tagline: "From first visit to cell group member.",
        desc: "Management system for a church: deacons register visitors, the app finds the nearest cell group by address and notifies the leader on WhatsApp, leaders track attendance and the pastor gets a dashboard with members, absences and finances. Combinable roles, audit log and LGPD consent.",
        highlights: ["Nearest cell group within 3 km of the address", "WhatsApp welcome and leader alerts", "Roles, audit log and LGPD consent"],
      },
      pelada: {
        tagline: "Sign-ups and team draw for the weekly church football.",
        desc: "Players sign up through a link, pay via Pix and, at the set time, the app draws up to 4 teams and the first match on its own. Waitlist with automatic replacement, \"winner stays\" queue, win tracking and an admin panel for payments and attendance.",
      },
    },
  },
  contact: {
    title: "Let's build",
    titleAccent: "something great.",
    sub: "Got an opportunity, a project or just want to talk tech? Send a message and it goes straight to my WhatsApp.",
    name: "Your name",
    phone: "Phone",
    message: "What would you like to talk about?",
    send: "Send via WhatsApp",
    greeting: "Hi Erick! I came from your portfolio.",
    labels: { name: "Name", phone: "Phone", message: "Message" },
    errors: {
      name: "Tell me your name",
      phone: "Enter a valid phone",
      message: "Write a short message",
    },
    or: "or reach me directly",
    copied: "Email copied!",
  },
  footer: { made: "Designed & built by", rights: "All rights reserved." },
  palette: {
    placeholder: "Type a command or search…",
    empty: "Nothing found.",
    groups: { nav: "Navigate", actions: "Actions", links: "Links" },
    toggleLang: "Mudar para Português",
    copyEmail: "Copy email",
    terminal: "Open terminal",
    whatsapp: "Message on WhatsApp",
  },
  terminal: {
    welcome: "Welcome to erick.sh. Type `help` to see commands.",
    help: "Available commands",
    notFound: "command not found",
  },
};

export type Dict = typeof en;

const pt: Dict = {
  nav: {
    home: "Início",
    about: "Sobre",
    work: "Projetos",
    contact: "Contato",
    resume: "Currículo",
    resumeSoon: "Currículo em breve",
  },
  hero: {
    hello: "Olá, eu sou",
    role: "Software Developer",
    tagline:
      "Construo produtos reais do primeiro documento ao último deploy. Tipados, seguros e feitos para durar.",
    cta: "Fale comigo",
    more: "Saiba mais",
    available: "Disponível para vagas e projetos freelance",
  },
  about: {
    title: "Código com propósito,",
    titleAccent: "documentação primeiro.",
    bio: [
      "Sou o Erick: casado, cristão e apaixonado por transformar problemas reais em software que as pessoas de fato usam.",
      "Hoje atuo como desenvolvedor PHP em uma empresa de ERP, sou graduado em Ciência de Dados e estou iniciando uma pós-graduação em Engenharia de Software.",
      "Fora do expediente, crio produtos próprios do zero e levo até a produção: de um sistema de gestão para barbearias com IA no WhatsApp a um acesso remoto ao PC feito em Python. Escolho a tecnologia de acordo com o problema. O método é sempre o mesmo: documentação antes do código, arquitetura limpa e segurança de dados desde o primeiro commit.",
    ],
    stats: [
      { value: 7, suffix: "", label: "produtos construídos" },
      { value: 9, suffix: "+", label: "tecnologias no dia a dia" },
    ],
    facts: [
      { k: "Agora", v: "Dev PHP · ERP" },
      { k: "Formação", v: "Ciência de Dados" },
      { k: "Estudando", v: "Pós em Engenharia de Software" },
      { k: "Onde", v: "Brasil" },
    ],
    processTitle: "Como eu trabalho",
    process: [
      {
        t: "Documentar",
        d: "PRD, modelagem de dados, arquitetura e decisões técnicas.",
      },
      {
        t: "Arquitetar",
        d: "Separação de camadas, organização e planejamento.",
      },
      {
        t: "Proteger",
        d: "RLS, isolamento por tenant e boas práticas de segurança.",
      },
      {
        t: "Implementar",
        d: "Código limpo, tipado e testável, guiado pela documentação.",
      },
      {
        t: "Entregar",
        d: "Deploy, acompanhamento e evolução com base no uso real.",
      },
    ],
  },
  work: {
    title: "Produtos que construí",
    titleAccent: "e que estão em uso.",
    live: "Ver online",
    code: "Código",
    status: {
      production: "Em produção",
      live: "No ar",
      daily: "Uso diário",
      weekly: "Uso semanal",
      custom: "Sob medida",
      opensource: "Código aberto",
    },
    projects: {
      barber: {
        tagline: "Sistema de gestão para barbearias, com atendente de IA no WhatsApp.",
        desc: "Desenvolvi o sistema que barbearias usam para organizar agenda, comandas, estoque, comissões e clube de assinatura. No WhatsApp, um atendente de IA marca, troca e cancela horários consultando a agenda, e a equipe pode assumir a conversa. Ao fechar a comanda, o estoque baixa, a comissão é calculada e a venda entra no financeiro. O banco bloqueia horários duplicados e isola os dados de cada barbearia. Em produção, com clientes reais.",
      },
      finance: {
        tagline: "Controle financeiro de verdade, testado no dia a dia.",
        desc: "Nasceu da minha própria necessidade de organizar o dinheiro e evoluiu para uma solução completa com insights por IA. Clareza sobre para onde cada centavo vai.",
      },
      remote: {
        tagline: "Um AnyDesk caseiro: controlo meu PC pelo navegador.",
        desc: "Um servidor em Python no PC Windows transmite a tela por WebSocket e controla mouse e teclado pela API do Windows. Qualquer navegador, inclusive o do celular, acessa pelo Tailscale, sem abrir portas no roteador. Gestos de toque, vários monitores, envio de texto com acentos e login com senha (scrypt e bloqueio após tentativas erradas).",
      },
      despesas: {
        tagline: "Vá ao mercado com a lista pronta e o orçamento sob controle.",
        desc: "Monte a lista de compras antes de sair de casa, acompanhe os gastos em tempo real e receba sugestões de produtos com IA. Orçamento, histórico de compras e indicadores de gastos inclusos.",
      },
      board: {
        tagline: "Do clone do Trello ao meu centro de comando.",
        desc: "Começou como um estudo de Kanban e virou a ferramenta que organiza meus projetos e rotinas todos os dias. Construí, usei e fui melhorando.",
        highlights: ["Quadros, listas e cards com arrastar e soltar", "Autenticação com Better Auth", "Testado com Vitest"],
      },
      church: {
        tagline: "Do primeiro visitante ao membro de célula.",
        desc: "Sistema de gestão para igreja: diáconos cadastram visitantes, o app encontra a célula mais próxima pelo endereço e avisa o líder no WhatsApp, líderes marcam presença e o pastor tem um painel com membros, faltas e financeiro. Papéis combináveis, auditoria e consentimento LGPD.",
        highlights: ["Célula mais próxima em até 3 km do endereço", "Boas-vindas e aviso ao líder pelo WhatsApp", "Papéis, auditoria e consentimento LGPD"],
      },
      pelada: {
        tagline: "Inscrição e sorteio dos times da pelada semanal da igreja.",
        desc: "Os jogadores se inscrevem pelo link, pagam no Pix e, na hora marcada, o app sorteia sozinho até 4 times e o primeiro confronto. Lista de espera com substituição automática, fila de \"quem ganha fica\", contagem de vitórias e painel admin para pagamentos e presença.",
      },
    },
  },
  contact: {
    title: "Vamos construir",
    titleAccent: "algo incrível.",
    sub: "Tem uma oportunidade, um projeto ou só quer conversar sobre tecnologia? Mande uma mensagem e ela chega direto no meu WhatsApp.",
    name: "Seu nome",
    phone: "Telefone",
    message: "Sobre o que você quer conversar?",
    send: "Enviar pelo WhatsApp",
    greeting: "Olá Erick! Vim pelo seu portfólio.",
    labels: { name: "Nome", phone: "Telefone", message: "Mensagem" },
    errors: {
      name: "Diga seu nome",
      phone: "Informe um telefone válido",
      message: "Escreva uma mensagem curta",
    },
    or: "ou fale direto comigo",
    copied: "E-mail copiado!",
  },
  footer: {
    made: "Desenhado e desenvolvido por",
    rights: "Todos os direitos reservados.",
  },
  palette: {
    placeholder: "Digite um comando ou busque…",
    empty: "Nada encontrado.",
    groups: { nav: "Navegar", actions: "Ações", links: "Links" },
    toggleLang: "Switch to English",
    copyEmail: "Copiar e-mail",
    terminal: "Abrir terminal",
    whatsapp: "Conversar no WhatsApp",
  },
  terminal: {
    welcome: "Bem-vindo ao erick.sh. Digite `help` para ver os comandos.",
    help: "Comandos disponíveis",
    notFound: "comando não encontrado",
  },
};

export const dictionaries: Record<Lang, Dict> = { en, pt };
