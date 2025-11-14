export type Experiencia = {
  empresa: string
  cargo: string
  inicio: string
  fim: string
  descricao: string
}

export type Formacao = {
  curso: string
  instituicao: string
  ano: number
}

export type Projeto = {
  titulo: string
  link: string
  descricao: string
}

export type Idioma = {
  idioma: string
  nivel: string
}

export type Perfil = {
  id: number
  nome: string
  foto: string
  cargo: string
  resumo: string
  localizacao: string
  area: string
  habilidadesTecnicas: string[]
  softSkills: string[]
  experiencias: Experiencia[]
  formacao: Formacao[]
  projetos: Projeto[]
  certificacoes: string[]
  idiomas: Idioma[]
  areaInteresses: string[]
}
