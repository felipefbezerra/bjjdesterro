/*
 * Resultados e notícias do projeto, do mais recente para o mais antigo.
 *
 * Para publicar um novo, acrescente-o no TOPO da lista. Os itens com
 * `link` são notícias: as 3 primeiras aparecem automaticamente na
 * página inicial, e a primeira vira o "Destaque recente" em Resultados.
 *
 * `data` (AAAA-MM-DD) é opcional e mostra o dia e o mês no destaque.
 * Sem `imagem`, o cartão mostra a logo do projeto.
 */
export const resultados = [
  {
    id: 'graduacao-2026',
    data: '2026-12-05',
    ano: '2026',
    tipo: 'Graduação',
    titulo: 'Cerca de 50 alunos graduados',
    resumo:
      'Em 5 de dezembro, a cerimônia de graduação do projeto reuniu cerca de 200 pessoas em Desterro e marcou a entrega da faixa preta ao professor Ademar.',
    local: 'Desterro · PB',
    imagem: '/img/graduacoes/grad2026-graduados-kids-adultos.jpeg',
    link: '/noticias/graduacao-jiu-jitsu-desterro-2026',
  },

  {
    id: 'copa-sertao-2026',
    data: '2026-09-20',
    ano: '2026',
    tipo: 'Competição',
    titulo: '16 medalhas na Copa Sertão',
    resumo:
      'O projeto conquistou 16 medalhas na Copa Sertão de Jiu-Jitsu, em Patos: 11 de ouro, 4 de prata e 1 de bronze.',
    local: 'Patos · PB',
    imagem: '/img/campeonatos/equipemedalhista-1600.jpg',
    link: '/noticias/copa-sertao-jiu-jitsu-patos-2026',
  },

  {
    id: 'mocao-camara-2026',
    data: '2026-06-13',
    ano: '2026',
    tipo: 'Institucional',
    titulo: 'Moção de Apoio da Câmara Municipal',
    resumo:
      'O projeto recebeu reconhecimento do Poder Legislativo municipal e apresentou sua trajetória e atuação à população de Desterro.',
    local: 'Desterro · PB',
    imagem: '/img/midia/mocaodeapoio2026.jpeg',
    link: '/noticias/mocao-de-apoio-camara-desterro-2026',
  },

  {
    id: 'paraibano-2026-ramon',
    ano: '2026',
    tipo: 'Competição',
    titulo: '3º lugar no Paraibano de Jiu-Jitsu',
    resumo:
      'O professor Ramon Cleber representou o projeto no Campeonato Paraibano de Jiu-Jitsu de 2026 e conquistou o 3º lugar.',
    local: 'Paraíba',
    imagem: '/img/campeonatos/ramonparaibano2026.jpg',
  },

  {
    id: 'open-itapetim-2026',
    ano: '2026',
    tipo: 'Competição',
    titulo: 'Participação no Open Itapetim',
    resumo:
      'Atletas do Projeto Jiu-Jitsu Desterro participaram do Open Itapetim 2026, em Pernambuco, com registros de atletas medalhistas na competição.',
    local: 'Itapetim · PE',
    imagem: '/img/campeonatos/laisdebora.jpg',
  },

  {
    id: 'paraibano-pombal-2023',
    ano: '2023',
    tipo: 'Competição',
    titulo: 'Campeonato Paraibano em Pombal',
    resumo:
      'O Projeto Jiu-Jitsu Desterro esteve presente no Campeonato Paraibano realizado em Pombal, representando o município em competição estadual.',
    local: 'Pombal · PB',
    imagem: '/img/campeonatos/campeonatopombal2023.jpeg',
  },

  {
    id: 'open-patos-2023',
    ano: '2023',
    tipo: 'Competição',
    titulo: 'Participação no Open Patos',
    resumo:
      'A equipe também participou do Open Patos, ampliando a presença do projeto em eventos de jiu-jitsu realizados na região.',
    local: 'Patos · PB',
    imagem: '/img/campeonatos/openpatos.jpeg',
  },
]

/* Só os itens com página de notícia, na mesma ordem da lista */
export const noticias = resultados.filter((item) => item.link)

const MESES = [
  'JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN',
  'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ',
]

/* '2026-06-13' -> { dia: '13', mes: 'JUN' } */
export function partesDaData(data) {
  if (!data) return null

  const [, mes, dia] = data.split('-')

  return { dia, mes: MESES[Number(mes) - 1] }
}