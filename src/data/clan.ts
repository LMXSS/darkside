// Todo o conteúdo do site fica neste arquivo. Troque os exemplos pelos dados do clã.

export type AvatarTipo =
  | 'capuz' | 'mascara' | 'balaclava' | 'capacete'
  | 'bandana' | 'bone' | 'noturna' | 'ushanka'

export interface Membro {
  nick: string
  cargo: string
  avatar: AvatarTipo
  /** Opcional: caminho de uma imagem em /public. Substitui o avatar desenhado. */
  foto?: string
  vitorias: number
  derrotas: number
}

export interface Evento {
  /** AAAA-MM-DD. O site separa sozinho o que já passou do que vem aí. */
  data: string
  nome: string
  detalhe: string
  resultado?: string
  venceu?: boolean
}

export const cla = {
  nome: 'Darkside',
  lema: 'Quando a noite cai em Chernarus, o mapa é nosso.',
  /** Deixe false quando os textos e números forem os reais. */
  conteudoDeExemplo: true,
  historia: [
    'A Darkside começou com quatro amigos, uma fogueira e uma lata de feijão dividida perto de Zelenogorsk. Morremos muito nas primeiras semanas. Aprendemos a andar juntos, a falar pouco no rádio e a só atirar quando vale a pena.',
    'Hoje somos um grupo fechado que joga quase toda noite. Temos base, rotas de loot e função definida para cada um. Continuamos dividindo o feijão.',
  ],
  regras: [
    ['Ninguém fica para trás', 'Se um caiu, o grupo volta pelo corpo ou decide junto que não dá.'],
    ['Sem cheat, sem exploit', 'Trapaça é expulsão na hora, sem segunda conversa.'],
    ['O loot é do grupo', 'O que entra na base vai para quem mais precisa na próxima saída.'],
    ['Rádio limpo em combate', 'Direção, distância e quantidade. O resto espera.'],
    ['Respeito fora do jogo', 'Rivalidade fica no servidor. Ofensa e preconceito, em lugar nenhum.'],
  ],
  requisitos: [
    'Ter 18 anos ou mais',
    'Pelo menos 200 horas de DayZ no PC',
    'Microfone que funcione e Discord instalado',
    'Jogar com a gente ao menos três noites por semana',
    'Passar por duas saídas de teste com o grupo',
  ],
  email: 'contato@darkside.example',
  links: [
    { nome: 'Discord', url: 'https://discord.com' },
    { nome: 'Steam', url: 'https://steamcommunity.com' },
    { nome: 'YouTube', url: 'https://www.youtube.com' },
  ],
}

export const membros: Membro[] = [
  { nick: 'Corvo', cargo: 'Líder', avatar: 'mascara', vitorias: 48, derrotas: 13 },
  { nick: 'Vésper', cargo: 'Vice-líder', avatar: 'capuz', vitorias: 44, derrotas: 15 },
  { nick: 'Tundra', cargo: 'Sniper', avatar: 'ushanka', vitorias: 51, derrotas: 19 },
  { nick: 'Ferrugem', cargo: 'Construtor de base', avatar: 'bandana', vitorias: 27, derrotas: 21 },
  { nick: 'Sutura', cargo: 'Médica', avatar: 'balaclava', vitorias: 31, derrotas: 12 },
  { nick: 'Breu', cargo: 'Batedor', avatar: 'noturna', vitorias: 39, derrotas: 22 },
  { nick: 'Estopim', cargo: 'Assalto', avatar: 'capacete', vitorias: 36, derrotas: 28 },
  { nick: 'Rota 9', cargo: 'Motorista', avatar: 'bone', vitorias: 22, derrotas: 17 },
]

export const PONTOS_VITORIA = 3
export const PONTOS_DERROTA = -1

export const ranking = membros
  .map((m) => ({
    ...m,
    pontos: m.vitorias * PONTOS_VITORIA + m.derrotas * PONTOS_DERROTA,
  }))
  .sort((a, b) => b.pontos - a.pontos || b.vitorias - a.vitorias)

export const eventos: Evento[] = [
  { data: '2027-01-09', nome: 'Cerco a Tisy', detalhe: 'Invasão à base militar, 10 contra 10, às 21h' },
  { data: '2027-01-23', nome: 'Copa Inverno', detalhe: 'Torneio de esquadrões, 16 clãs, às 20h' },
  { data: '2027-02-06', nome: 'Noite sem lanterna', detalhe: 'Evento interno só de sobrevivência, às 22h' },
  { data: '2026-12-12', nome: 'Batalha do Aeródromo', detalhe: 'Contra o clã Lobos do Norte', resultado: 'Vitória 5 a 3', venceu: true },
  { data: '2026-11-28', nome: 'Torneio Costa Leste', detalhe: 'Esquadrões de quatro, 12 clãs', resultado: '2º lugar', venceu: true },
  { data: '2026-11-07', nome: 'Raid de Chernogorsk', detalhe: 'Contra o clã Ferro Velho', resultado: 'Derrota 2 a 4', venceu: false },
]
