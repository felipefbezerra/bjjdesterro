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
   * Taxa de inscrição. Deixe null para inscrição gratuita.
   * Para cobrar, troque por:
   *   {
   *     valor: 'R$ 30,00',
   *     chavePix: 'chave-pix-da-associacao',
   *     qrCode: '/img/qr_pix_associacao.png',
   *     contatoComprovante: 'WhatsApp (83) 9 0000-0000',
   *   }
   */
  taxa: null,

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
