const passwordManagerTechs = [
  {name: "Electron", icon: "fa-square-js", color: "#9FEAF9", link: "https://www.electronjs.org"},
  {name: "React", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
  {name: "TypeScript", icon: "", color: "#3178C6", link: "https://www.typescriptlang.org"},
  {name: "React Native", icon: "fa-react", color: "#58C4DC", link: "https://reactnative.dev"},
];

const echoDeck = {
  id: 7,
  title: "EchoDeck",
  url: "EchoDeck",
  tags: "Software",
  image: "/projects/echodeck/echodeck-poster.webp",
  techs: [
    {name: "Electron", icon: "fa-square-js", color: "#9FEAF9", link: "https://www.electronjs.org"},
    {name: "JavaScript", icon: "fa-js", color: "#F7DF1E", link: "https://developer.mozilla.org/docs/Web/JavaScript"},
  ],
  github: "https://github.com/GuilhermeSchuch/MP3-Player",
};

const audioSlice = {
  id: 8,
  title: "AudioSlice",
  url: "AudioSlice",
  tags: "Software",
  image: "/cards/audioslice.webp",
  techs: [
    {name: "FFmpeg", icon: "", color: "#007808", link: "https://ffmpeg.org"},
    {name: "whisper.cpp", icon: "", color: "#e2a3ea", link: "https://github.com/ggml-org/whisper.cpp"},
    {name: "Electron", icon: "fa-square-js", color: "#9FEAF9", link: "https://www.electronjs.org"},
    {name: "React", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
    {name: "TypeScript", icon: "", color: "#3178C6", link: "https://www.typescriptlang.org"},
  ],
  github: null,
};

const projects = [
  {
    id: 1,
    title: "Jada Mod Manager",
    url: "Jada-Mod-Manager",
    platforms: ["Desktop"],
    summary: "Install and remove mods across your game library.",
    tags: "Software",
    metaTags: {
      title: "Jada Mod Manager",
      description: "Easily manage, install, and uninstall mods for your games with Jada. Simplify your modding experience.",
      keywords: "Jada Mod Manager, Jada, Mod Manager, Mods for games, Mods"
    },
    image: "/projects/jada/jada.webp",
    features: ["Mod management", "Dashboard", "Games presets", "Game management"],
    techs: [
      {name: "React", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
      {name: "Node.js", icon: "fa-node-js", color: "#417E38", link: "https://nodejs.org"},
      {name: "Electron", icon: "fa-square-js", color: "#9FEAF9", link: "https://www.electronjs.org"},
    ],
    github: null
  },
  {
    id: 4,
    title: "Password Manager",
    url: "Password-Manager",
    platforms: ["Desktop", "Mobile"],
    summary: "Keep logins in an encrypted vault and read backups on Android.",
    tags: "Software",
    metaTags: {
      title: "Password Manager",
      description: "Unlock your local vault with a master passphrase to search logins, copy a password, or generate a new one. Export an encrypted backup to read your logins on Android.",
      keywords: "password manager, encrypted vault, Android, Electron"
    },
    image: "/cards/password-manager-demo.webp",
    features: [
      "Encrypted vault with automatic locking",
      "Customizable password generator",
      "Encrypted backups and legacy imports",
      "Read-only Android viewer",
    ],
    techs: passwordManagerTechs,
    github: "https://github.com/GuilhermeSchuch/Password-Manager"
  },
  {
    id: 5,
    title: "Unknown Pixel",
    url: "Unknown-Pixel",
    platforms: ["Web"],
    summary: "Find games by tag or developer and get AI recommendations.",
    tags: "AI, Web App",
    metaTags: {
      title: "Unknown Pixel",
      description: "Find your next favorite game on Unknown Pixel. Search for games by tags, developers, or get personalized AI-powered suggestions.",
      keywords: "games, video games, game finder, game search, AI game suggestions, indie games, game discovery"
    },
    image: "/projects/unknown-pixel/unknown-pixel.webp",
    
    features: [
      "Search for games by tags",
      "Search for games by developers",
      "Personalized AI-powered suggestions",
    ],
    techs: [
      {name: "React", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
      {name: "Hugging Face", icon: "fa-face-smile", color: "#FFD41C", link: "https://huggingface.co"},
    ],
    github: null
  },
  {
    id: 6,
    title: "Violet Player",
    url: "Violet-Player",
    platforms: ["Mobile"],
    summary: "Play local MP3s and build playlists on Android without ads.",
    tags: "Android, Mobile",
    metaTags: {
      title: "Violet Player",
      description: "MP3 Player for Android without ads.",
      keywords: "MP3 Player, mp3, player, android, no ads"
    },
    image: "/projects/violet-player/violet-player.webp",
    features: [
      "Play MP3 files",
      "Create playlists",
    ],
    techs: [
      {name: "React Native", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
    ],
    github: "https://github.com/GuilhermeSchuch/Violet-Player"
  },
  {
    ...echoDeck,
    platforms: ["Desktop"],
    summary: "Follow synced lyrics and share what’s playing on Discord.",
    metaTags: {
      title: "EchoDeck",
      description: "EchoDeck plays your local MP3 collection on Windows. Build playlists, follow lyrics as the music plays, and share your current track on Discord.",
      keywords: "EchoDeck, MP3 player, Windows, playlists, lyrics, Discord Rich Presence",
    },
    features: ["Saved playlists", "Synced lyrics", "Per-song volume", "Discord Rich Presence"],
  },
  {
    ...audioSlice,
    platforms: ["Desktop"],
    summary: "Turn recordings into PDFs with transcripts and screenshots.",
    metaTags: {
      title: "AudioSlice",
      description: "Turn local recordings into a PDF with transcribed speech and timestamped screenshots. Export a complete MP3, or split the audio into shorter parts.",
      keywords: "AudioSlice, local transcription, recordings, PDF report, screenshots, MP3, offline",
    },
    features: [
      "Offline transcription",
      "Combined transcript and screenshot PDF",
      "Complete MP3 export and optional audio splitting",
      "Recording queue and export history",
    ],
  },
]

const projectsBR = [
  {
    id: 1,
    title: "Jada Mod Manager",
    url: "Jada-Mod-Manager",
    tags: "Software",
    metaTags: {
      title: "Jada Mod Manager",
      description: "Gerencie, instale e desinstale mods para seus jogos com facilidade usando o Jada. Simplifique sua experiência com mods.",
      keywords: "Jada Mod Manager, Jada, Gerenciador de Mods, Mods para jogos, Mods"
    },
    image: "/projects/jada/jada.webp",
    features: ["Gerenciamento de mods", "Painel de controle", "Predefinições de jogos", "Gerenciamento de jogos"],
    techs: [
      {name: "React", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
      {name: "Node.js", icon: "fa-node-js", color: "#417E38", link: "https://nodejs.org"},
      {name: "Electron", icon: "fa-square-js", color: "#9FEAF9", link: "https://www.electronjs.org"},
    ],
    github: null
  },
  {
    id: 4,
    title: "Gerenciador de Senhas",
    url: "Password-Manager",
    tags: "Software",
    metaTags: {
      title: "Gerenciador de Senhas",
      description: "Desbloqueie seu cofre local com uma senha mestra para buscar contas, copiar uma senha ou gerar outra. Exporte um backup criptografado para consultar suas contas no Android.",
      keywords: "gerenciador de senhas, cofre criptografado, Android, Electron"
    },
    image: "/cards/password-manager-demo.webp",
    features: [
      "Cofre criptografado com bloqueio automático",
      "Gerador de senhas personalizável",
      "Backups criptografados e importação de dados antigos",
      "Consulta de senhas no Android",
    ],
    techs: passwordManagerTechs,
    github: "https://github.com/GuilhermeSchuch/Password-Manager"
  },
  {
    id: 5,
    title: "Unknown Pixel",
    url: "Unknown-Pixel",
    tags: "Aplicativo Web, IA",
    metaTags: {
      title: "Unknown Pixel",
      description: "Encontre seu próximo jogo favorito no Unknown Pixel. Pesquise jogos por tags, desenvolvedores ou receba sugestões personalizadas com IA.",
      keywords: "jogos, videogames, buscador de jogos, pesquisa de jogos, sugestões de jogos com IA, jogos indie, descoberta de jogos"
    },
    image: "/projects/unknown-pixel/unknown-pixel.webp",
    media: [
      { type: "image", src: "/projects/jada.webp" },
      { type: "image", src: "/projects/unknown-pixel.png" },
    ],
    features: [
      "Pesquisar jogos por tags",
      "Pesquisar jogos por desenvolvedores",
      "Sugestões personalizadas com IA"
    ],
    techs: [
      {name: "React", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
      {name: "Hugging Face", icon: "fa-face-smile", color: "#FFD41C", link: "https://huggingface.co"}
    ],
    github: null
  },
  {
    id: 6,
    title: "Violet Player",
    url: "Violet-Player",
    tags: "Android, Mobile",
    metaTags: {
      title: "Violet Player",
      description: "MP3 Player para Android sem anúncios.",
      keywords: "MP3 Player, mp3, player, android, sem anúncios"
    },
    image: "/projects/violet-player/violet-player.webp",
    features: [
      "Reproduz arquivos MP3",
      "CRUD de playlists",
    ],
    techs: [
      {name: "React Native", icon: "fa-react", color: "#58C4DC", link: "https://react.dev"},
    ],
    github: "https://github.com/GuilhermeSchuch/Violet-Player"
  },
  {
    ...echoDeck,
    metaTags: {
      title: "EchoDeck",
      description: "Com o EchoDeck, você pode ouvir sua coleção de MP3 no Windows, montar playlists, acompanhar as letras e mostrar no Discord a música que está tocando.",
      keywords: "EchoDeck, reprodutor de MP3, Windows, playlists, letras, Discord Rich Presence",
    },
    features: ["Playlists salvas", "Letras sincronizadas", "Volume por faixa", "Integração com o Discord"],
  },
  {
    ...audioSlice,
    metaTags: {
      title: "AudioSlice",
      description: "Transforme gravações locais em um PDF com a transcrição e capturas de tela com marcações de tempo. Exporte um MP3 completo ou divida o áudio em partes menores.",
      keywords: "AudioSlice, transcrição local, gravações, relatório PDF, capturas de tela, MP3, offline",
    },
    features: [
      "Transcrição offline",
      "PDF com transcrição e capturas de tela",
      "Exportação de MP3 completo e divisão opcional do áudio",
      "Fila de gravações e histórico de exportações",
    ],
  },
];

const companies = [
  {
    id: 0,
    name: "Myde",
    image: "/companies/myde.webp",
    link: "https://www.myde.tech",
  },
  {
    id: 1,
    name: "Flanp",
    image: "/companies/flanp-2022.webp",
    link: "https://flanp.com",
  },
  {
    id: 2,
    name: "FCP",
    image: "/companies/FCP.webp",
    link: "http://www.fcp.com.br"
  },
  {
    id: 3,
    name: "800K",
    image: "/companies/800k.png",
    link: "https://www.linkedin.com/company/72642999/",
  },
]

export { projects, projectsBR, companies };
