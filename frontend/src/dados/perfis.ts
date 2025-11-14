import type { Perfil } from "../tipos/perfil"

export const perfis: Perfil[] = [
  {
    id: 1,
    nome: "Ana Ribeiro",
    foto: "https://i.pravatar.cc/300?img=12",
    cargo: "Designer de Produto",
    resumo: "Explora jornadas digitais inclusivas e acessíveis.",
    localizacao: "São Paulo/SP",
    area: "Design",
    habilidadesTecnicas: ["Figma", "Design System", "Research"],
    softSkills: ["Empatia", "Facilitação"],
    experiencias: [
      {
        empresa: "Fluxo Criativo",
        cargo: "Product Designer Sr.",
        inicio: "2022-03",
        fim: "Atual",
        descricao: "Lidera discovery para squads de educação digital.",
      },
    ],
    formacao: [
      { curso: "Design Digital", instituicao: "FIAP", ano: 2020 },
    ],
    projetos: [
      {
        titulo: "Rede Viva",
        link: "https://example.com/redeviva",
        descricao: "Portal colaborativo sobre trabalho saudável.",
      },
    ],
    certificacoes: ["UX-PM 2"],
    idiomas: [
      { idioma: "Inglês", nivel: "Avançado" },
      { idioma: "Espanhol", nivel: "Intermediário" },
    ],
    areaInteresses: ["Design regenerativo", "Educação contínua"],
  },
  {
    id: 2,
    nome: "Bruno Nascimento",
    foto: "https://i.pravatar.cc/300?img=33",
    cargo: "Engenheiro de Software",
    resumo: "Cria plataformas escaláveis para impacto social.",
    localizacao: "Campinas/SP",
    area: "Tecnologia",
    habilidadesTecnicas: ["React", "Node.js", "GraphQL"],
    softSkills: ["Comunicação", "Autonomia"],
    experiencias: [
      {
        empresa: "Cubo Tech",
        cargo: "Fullstack Engineer",
        inicio: "2021-01",
        fim: "Atual",
        descricao: "Construiu microsserviços para rotas logísticas inteligentes.",
      },
    ],
    formacao: [
      { curso: "Engenharia da Computação", instituicao: "PUC-Campinas", ano: 2019 },
    ],
    projetos: [
      {
        titulo: "Mentoria Livre",
        link: "https://example.com/mentorialivre",
        descricao: "Portal gratuito para mentorias em tecnologia.",
      },
    ],
    certificacoes: ["AWS Developer Associate"],
    idiomas: [{ idioma: "Inglês", nivel: "Avançado" }],
    areaInteresses: ["IA aplicada", "Cidades inteligentes"],
  },
  {
    id: 3,
    nome: "Camila Azevedo",
    foto: "https://i.pravatar.cc/300?img=5",
    cargo: "Cientista de Dados",
    resumo: "Analisa dados para decisões éticas e transparentes.",
    localizacao: "Recife/PE",
    area: "Dados",
    habilidadesTecnicas: ["Python", "SQL", "Power BI"],
    softSkills: ["Pensamento crítico", "Colaboração"],
    experiencias: [
      {
        empresa: "Nord Data",
        cargo: "Data Scientist",
        inicio: "2020-06",
        fim: "Atual",
        descricao: "Modelou indicadores de diversidade em escala nacional.",
      },
    ],
    formacao: [
      { curso: "MSc Data Science", instituicao: "UFPE", ano: 2021 },
    ],
    projetos: [
      {
        titulo: "Radar Inclusão",
        link: "https://example.com/radarinclusao",
        descricao: "Dashboard aberto sobre equidade no trabalho.",
      },
    ],
    certificacoes: ["dbt Analytics Engineer"],
    idiomas: [
      { idioma: "Inglês", nivel: "Avançado" },
      { idioma: "Francês", nivel: "Básico" },
    ],
    areaInteresses: ["IA ética", "Governo aberto"],
  },
  {
    id: 4,
    nome: "Diego Martins",
    foto: "https://i.pravatar.cc/300?img=55",
    cargo: "Tech Recruiter",
    resumo: "Conecta talentos diversos a oportunidades remotas.",
    localizacao: "Curitiba/PR",
    area: "Pessoas",
    habilidadesTecnicas: ["People Analytics", "ATS", "Employer Branding"],
    softSkills: ["Escuta ativa", "Negociação"],
    experiencias: [
      {
        empresa: "Talentos do Sul",
        cargo: "Recruiter Lead",
        inicio: "2019-04",
        fim: "Atual",
        descricao: "Criou programas de aceleração para devs em início de carreira.",
      },
    ],
    formacao: [
      { curso: "Psicologia", instituicao: "UFPR", ano: 2017 },
    ],
    projetos: [
      {
        titulo: "Mosaico",
        link: "https://example.com/mosaico",
        descricao: "Hub de diversidade e workshops sobre trabalho remoto.",
      },
    ],
    certificacoes: ["LinkedIn Recruiter Expert"],
    idiomas: [{ idioma: "Inglês", nivel: "Intermediário" }],
    areaInteresses: ["Upskilling", "Clima organizacional"],
  },
  {
    id: 5,
    nome: "Eduarda Melo",
    foto: "https://i.pravatar.cc/300?img=48",
    cargo: "Gerente de Comunidade",
    resumo: "Facilita redes de aprendizagem em tecnologia verde.",
    localizacao: "Florianópolis/SC",
    area: "Comunidades",
    habilidadesTecnicas: ["Notion", "SEO", "Eventos"],
    softSkills: ["Comunicação", "Planejamento"],
    experiencias: [
      {
        empresa: "Pulse Hub",
        cargo: "Community Manager",
        inicio: "2021-07",
        fim: "Atual",
        descricao: "Organiza desafios climáticos com ecossistema startup.",
      },
    ],
    formacao: [
      { curso: "Publicidade", instituicao: "UFSC", ano: 2018 },
    ],
    projetos: [
      {
        titulo: "Aceleradora Verde",
        link: "https://example.com/aceleradoraverde",
        descricao: "Programa colaborativo para negócios regenerativos.",
      },
    ],
    certificacoes: ["CMX Fundamentals"],
    idiomas: [{ idioma: "Inglês", nivel: "Avançado" }],
    areaInteresses: ["Clima", "Economia criativa"],
  },
  {
    id: 6,
    nome: "Felipe Prado",
    foto: "https://i.pravatar.cc/300?img=23",
    cargo: "Arquiteto de Soluções",
    resumo: "Constrói integrações entre plataformas públicas e privadas.",
    localizacao: "Brasília/DF",
    area: "Tecnologia",
    habilidadesTecnicas: ["Azure", "Kubernetes", "Terraform"],
    softSkills: ["Liderança", "Visão sistêmica"],
    experiencias: [
      {
        empresa: "Civic Cloud",
        cargo: "Solution Architect",
        inicio: "2018-02",
        fim: "Atual",
        descricao: "Desenha pipelines seguros para serviços digitais do governo.",
      },
    ],
    formacao: [
      { curso: "Sistemas de Informação", instituicao: "UnB", ano: 2015 },
    ],
    projetos: [
      {
        titulo: "Cidade Conectada",
        link: "https://example.com/cidadeconectada",
        descricao: "Kit open-source para cidades inteligentes.",
      },
    ],
    certificacoes: ["Azure Solutions Architect"],
    idiomas: [{ idioma: "Inglês", nivel: "Fluente" }],
    areaInteresses: ["GovTech", "Arquiteturas distribuídas"],
  },
  {
    id: 7,
    nome: "Giovana Luz",
    foto: "https://i.pravatar.cc/300?img=42",
    cargo: "Analista de Pessoas e Cultura",
    resumo: "Promove trilhas de desenvolvimento com foco em bem-estar.",
    localizacao: "Belo Horizonte/MG",
    area: "Pessoas",
    habilidadesTecnicas: ["People Analytics", "OKRs", "Facilitação"],
    softSkills: ["Cuidado", "Curiosidade"],
    experiencias: [
      {
        empresa: "Humanize",
        cargo: "HR Business Partner",
        inicio: "2020-08",
        fim: "Atual",
        descricao: "Conduziu squads de cultura híbrida em empresas de varejo.",
      },
    ],
    formacao: [
      { curso: "Administração", instituicao: "UFMG", ano: 2016 },
    ],
    projetos: [
      {
        titulo: "Laboratório de Propósito",
        link: "https://example.com/labproposito",
        descricao: "Programa de mentoria cruzada para líderes comunitários.",
      },
    ],
    certificacoes: ["Agile HR Explorer"],
    idiomas: [{ idioma: "Inglês", nivel: "Intermediário" }],
    areaInteresses: ["Futuro do trabalho", "Saúde mental"],
  },
  {
    id: 8,
    nome: "Hugo Antunes",
    foto: "https://i.pravatar.cc/300?img=18",
    cargo: "Pesquisador de IA",
    resumo: "Explora IA responsável para educação corporativa.",
    localizacao: "Porto Alegre/RS",
    area: "Pesquisa",
    habilidadesTecnicas: ["TensorFlow", "PyTorch", "LangChain"],
    softSkills: ["Pensamento sistêmico", "Comunicação"],
    experiencias: [
      {
        empresa: "Lab Aprender",
        cargo: "Lead AI Researcher",
        inicio: "2022-05",
        fim: "Atual",
        descricao: "Desenvolveu copilotos educacionais para cursos técnicos.",
      },
    ],
    formacao: [
      { curso: "Computação", instituicao: "UFRGS", ano: 2014 },
    ],
    projetos: [
      {
        titulo: "Mentor IA",
        link: "https://example.com/mentoria",
        descricao: "Assistente para orientar carreiras do setor público.",
      },
    ],
    certificacoes: ["DeepLearning.AI - Responsible AI"],
    idiomas: [
      { idioma: "Inglês", nivel: "Fluente" },
      { idioma: "Alemão", nivel: "Básico" },
    ],
    areaInteresses: ["IA ética", "Educação aberta"],
  },
]
