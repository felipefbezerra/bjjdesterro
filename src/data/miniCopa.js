/*
 * Configurações da Mini Copa 2027.
 * Tudo o que muda de um ano para o outro fica aqui.
 */
export const miniCopa = {
  nome: 'Mini Copa Jiu-Jitsu Desterro 2027',

  /* Ano usado para calcular a idade e a categoria do atleta */
  anoReferencia: 2027,

  data: 'Data a definir',
  local: 'Desterro · PB',

  /* false fecha o formulário e mostra o aviso de inscrições encerradas */
  inscricoesAbertas: true,

  /*
   * Taxa de inscrição, paga por Pix depois do envio.
   * Para inscrição gratuita, troque o bloco inteiro por: taxa: null,
   * e mude COBRAR_TAXA para false no script da planilha.
   */
  taxa: {
    valor: 'R$ 00,00', // PROVISÓRIO: trocar pelo valor definido
    recebedor: 'Associação Jiu-Jitsu — Disciplina e Educação para a Vida',
    qrCode: '/img/qr_pix_associacao.png',
    chavePix: '', // opcional: aparece com botão de copiar

    /*
     * WhatsApp que recebe os comprovantes, só números com DDI e DDD.
     * Ex.: '5583900000000'. Vazio esconde o botão.
     */
    whatsappComprovante: '',
  },

  /*
   * Endereço do script do Google que grava as inscrições na planilha.
   * Fica na variável VITE_INSCRICAO_URL (veja scripts/inscricao-mini-copa.gs).
   */
  urlInscricao: import.meta.env.VITE_INSCRICAO_URL || '',
}

/* Idade no ano de referência = categoria (regra por ano de nascimento) */
export const categorias = [
  { nome: 'Infantil', idadeMin: 4, idadeMax: 12 },
  { nome: 'Infantojuvenil / Juvenil', idadeMin: 13, idadeMax: 17 },
]

export const faixas = [
  'Branca',
  'Cinza',
  'Amarela',
  'Laranja',
  'Verde',
  'Azul',
  'Roxa',
]

/* Graduações aceitas para o professor responsável pela equipe */
export const graduacoesProfessor = [
  'Faixa preta',
  'Faixa preta 1º grau',
  'Faixa preta 2º grau',
  'Faixa preta 3º grau',
  'Faixa preta 4º grau',
  'Faixa preta 5º grau',
  'Faixa preta 6º grau',
  'Faixa coral',
]

export function categoriaPorNascimento(dataNascimento) {
  if (!dataNascimento) return null

  const ano = Number(dataNascimento.slice(0, 4))
  const idade = miniCopa.anoReferencia - ano

  const categoria = categorias.find(
    (item) => idade >= item.idadeMin && idade <= item.idadeMax,
  )

  return { idade, categoria: categoria || null }
}

/*
 * Monta a chave eliminatória a partir da ordem do sorteio.
 * A mesma regra está no painel (scripts/painel-mini-copa/Painel.html):
 * se mudar aqui, mude lá também.
 *
 * Devolve as rodadas; cada luta tem dois lados, e cada lado é
 * um atleta, "Vencedor da luta N" ou null (passa direto).
 */
export function montarChave(atletas) {
  if (atletas.length < 2) return []

  let tamanho = 2
  while (tamanho < atletas.length) tamanho *= 2

  // Ordem clássica dos cabeças de chave: 1 e 2 só se encontram na final
  let ordem = [1, 2]
  while (ordem.length < tamanho) {
    const total = ordem.length * 2 + 1
    ordem = ordem.flatMap((semente) => [semente, total - semente])
  }

  const rodadas = []
  let numero = 0

  let lados = ordem.map((semente) =>
    atletas[semente - 1] ? { atleta: atletas[semente - 1] } : null,
  )

  while (lados.length > 1) {
    const lutas = []
    const proximos = []

    for (let i = 0; i < lados.length; i += 2) {
      const [a, b] = [lados[i], lados[i + 1]]

      if (a && b) {
        numero += 1
        lutas.push({ numero, a, b })
        proximos.push({ vencedorDe: numero })
      } else {
        // Sem adversário: o atleta passa direto para a próxima rodada
        lutas.push({ numero: null, a: a || b, b: null })
        proximos.push(a || b)
      }
    }

    rodadas.push(lutas)
    lados = proximos
  }

  return rodadas
}

export function nomeDaRodada(indice, total) {
  const faltam = total - indice
  if (faltam === 1) return 'Final'
  if (faltam === 2) return 'Semifinal'
  if (faltam === 3) return 'Quartas de final'
  return `${indice + 1}ª rodada`
}
