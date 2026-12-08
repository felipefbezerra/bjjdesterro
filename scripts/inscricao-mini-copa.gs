/**
 * Recebe os cadastros de equipes e as inscrições de atletas da
 * Mini Copa 2027 enviados pelo site e grava tudo na planilha.
 *
 * COMO INSTALAR (uma vez só):
 *
 * 1. Crie uma planilha no Google Sheets (ex.: "Mini Copa 2027")
 *    com a conta da organização.
 * 2. Na planilha: Extensões → Apps Script. Apague o conteúdo que aparecer
 *    e cole este arquivo inteiro. Salve.
 * 3. Clique em Implantar → Nova implantação → tipo "App da Web":
 *      - Executar como: Eu (a conta da organização)
 *      - Quem pode acessar: Qualquer pessoa
 *    Autorize o acesso quando o Google pedir.
 * 4. Copie a "URL do app da Web" (termina em /exec).
 * 5. No Vercel: Settings → Environment Variables, crie
 *      VITE_INSCRICAO_URL = (a URL copiada)
 *    e faça um novo deploy. Para testar no computador, crie o arquivo
 *    .env.local na raiz do projeto com a mesma linha.
 *
 * COMO FUNCIONA:
 *
 * - Aba "Equipes": cada professor cadastra a equipe em
 *   /mini-copa-2027/equipe. O cadastro entra com Status "Pendente".
 *   Confira os dados e mude o Status para "Aprovada" (lista na própria
 *   célula). Só equipes aprovadas aparecem no formulário dos atletas.
 *   "Recusada" tira a equipe da lista.
 * - Aba "Inscrições": cada atleta vira uma linha, ligada ao código da
 *   equipe. Nome da equipe, professor e cidade vêm da aba "Equipes".
 * - Pagamento: cada inscrição entra como "Pendente" (ou "Isento", se
 *   COBRAR_TAXA for false). Ao receber o comprovante, marque
 *   "Confirmado" no painel ou na própria planilha. Só atletas com
 *   pagamento Confirmado ou Isento entram nas chaves.
 * - Aba "Chaves públicas": escrita pelo painel da organização
 *   (scripts/painel-mini-copa) ao publicar as chaves. O site lê só esta
 *   aba em /mini-copa-2027/chaves.
 *
 * As abas e os cabeçalhos são criados no primeiro envio.
 * Ao alterar este script, publique de novo em
 * Implantar → Gerenciar implantações → editar → Nova versão
 * (assim a URL continua a mesma).
 */

// Com taxa, cada inscrição entra com Pagamento "Pendente";
// sem taxa, entra como "Isento". Deve combinar com taxa em src/data/miniCopa.js.
const COBRAR_TAXA = true

const PAGAMENTO = {
  pendente: 'Pendente',
  confirmado: 'Confirmado',
  isento: 'Isento',
}

const STATUS = {
  pendente: 'Pendente',
  aprovada: 'Aprovada',
  recusada: 'Recusada',
}

const EQUIPES = {
  aba: 'Equipes',
  colunas: [
    ['codigo', 'Código'],
    ['recebidoEm', 'Recebido em'],
    ['status', 'Status'],
    ['equipe', 'Equipe'],
    ['cidade', 'Cidade / UF'],
    ['professor', 'Professor'],
    ['professorGraduacao', 'Graduação'],
    ['professorWhatsapp', 'WhatsApp'],
    ['professorEmail', 'E-mail'],
    ['aceitaDados', 'Aceita uso dos dados'],
  ],
  obrigatorios: [
    'equipe',
    'cidade',
    'professor',
    'professorGraduacao',
    'professorWhatsapp',
  ],
}

const INSCRICOES = {
  aba: 'Inscrições',
  colunas: [
    ['protocolo', 'Protocolo'],
    ['recebidoEm', 'Recebido em'],
    ['categoria', 'Categoria'],
    ['atletaNome', 'Atleta'],
    ['atletaNascimento', 'Nascimento'],
    ['atletaIdade', 'Idade no ano do evento'],
    ['atletaSexo', 'Sexo'],
    ['atletaFaixa', 'Faixa'],
    ['atletaPeso', 'Peso (kg)'],
    ['equipeCodigo', 'Código da equipe'],
    ['equipe', 'Equipe'],
    ['professor', 'Professor'],
    ['cidade', 'Cidade / UF'],
    ['responsavelNome', 'Responsável'],
    ['responsavelParentesco', 'Parentesco'],
    ['responsavelWhatsapp', 'WhatsApp'],
    ['responsavelEmail', 'E-mail'],
    ['autorizaParticipacao', 'Autoriza participação'],
    ['aceitaDados', 'Aceita uso dos dados'],
    ['autorizaDivulgacao', 'Ciente da divulgação nas chaves'],
    ['autorizaImagem', 'Autoriza imagem'],
    ['pagamento', 'Pagamento'],
  ],
  obrigatorios: [
    'equipeCodigo',
    'atletaNome',
    'atletaNascimento',
    'atletaSexo',
    'atletaFaixa',
    'atletaPeso',
    'responsavelNome',
    'responsavelParentesco',
    'responsavelWhatsapp',
  ],
}

function doPost(e) {
  const lock = LockService.getScriptLock()

  try {
    const dados = JSON.parse(e.postData.contents)

    // Armadilha para robôs: o campo "site" só é preenchido por spam.
    if (dados.site) {
      return responder({ ok: true, protocolo: 'MC27-0000', codigo: 'EQ-000' })
    }

    lock.waitLock(10000)

    return responder(
      dados.tipo === 'equipe' ? cadastrarEquipe(dados) : inscreverAtleta(dados),
    )
  } catch (erro) {
    return responder({ ok: false, erro: 'Erro ao registrar. Tente novamente.' })
  } finally {
    lock.releaseLock()
  }
}

// ?acao=equipes devolve as equipes aprovadas (sem contatos).
// ?acao=chaves devolve as chaves publicadas pelo painel (só nome e equipe).
// Sem parâmetro, abrir a URL /exec no navegador mostra {"ok":true}.
function doGet(e) {
  const acao = e && e.parameter ? e.parameter.acao : ''

  if (acao === 'chaves') {
    return responder(lerChavesPublicas())
  }

  if (acao === 'equipes') {
    const equipes = lerEquipes()
      .filter((item) => item.status === STATUS.aprovada)
      .map((item) => ({
        codigo: item.codigo,
        equipe: item.equipe,
        cidade: item.cidade,
        professor: item.professor,
      }))
      .sort((a, b) => a.equipe.localeCompare(b.equipe, 'pt-BR'))

    return responder({ ok: true, equipes: equipes })
  }

  return responder({ ok: true })
}

function cadastrarEquipe(dados) {
  if (faltaAlgum(dados, EQUIPES.obrigatorios) || !dados.aceitaDados) {
    return { ok: false, erro: 'Preencha todos os campos obrigatórios.' }
  }

  const chave = normalizar(dados.equipe) + '|' + normalizar(dados.cidade)
  const existente = lerEquipes().find(
    (item) =>
      item.status !== STATUS.recusada &&
      normalizar(item.equipe) + '|' + normalizar(item.cidade) === chave,
  )

  if (existente) {
    return {
      ok: false,
      erro:
        'Esta equipe já está cadastrada (código ' + existente.codigo + '). ' +
        'Se precisar alterar algum dado, fale com a organização.',
    }
  }

  const aba = obterAba(EQUIPES)
  const codigo = 'EQ-' + String(aba.getLastRow()).padStart(3, '0')

  gravar(aba, EQUIPES, Object.assign({}, dados, {
    codigo: codigo,
    recebidoEm: new Date(),
    status: STATUS.pendente,
    aceitaDados: 'Sim',
  }))

  return { ok: true, codigo: codigo }
}

function inscreverAtleta(dados) {
  if (
    faltaAlgum(dados, INSCRICOES.obrigatorios) ||
    !dados.autorizaParticipacao ||
    !dados.aceitaDados ||
    !dados.autorizaDivulgacao
  ) {
    return { ok: false, erro: 'Preencha todos os campos obrigatórios.' }
  }

  const equipe = lerEquipes().find((item) => item.codigo === dados.equipeCodigo)

  if (!equipe || equipe.status !== STATUS.aprovada) {
    return {
      ok: false,
      erro: 'A equipe escolhida não está aprovada. Recarregue a página e escolha de novo.',
    }
  }

  const aba = obterAba(INSCRICOES)
  const protocolo = 'MC27-' + String(aba.getLastRow()).padStart(4, '0')

  gravar(aba, INSCRICOES, Object.assign({}, dados, {
    protocolo: protocolo,
    recebidoEm: new Date(),
    // Dados da equipe vêm da planilha, não do formulário.
    equipe: equipe.equipe,
    professor: equipe.professor,
    cidade: equipe.cidade,
    autorizaParticipacao: 'Sim',
    aceitaDados: 'Sim',
    autorizaDivulgacao: 'Sim',
    autorizaImagem: dados.autorizaImagem ? 'Sim' : 'Não',
    pagamento: COBRAR_TAXA ? PAGAMENTO.pendente : PAGAMENTO.isento,
  }))

  return { ok: true, protocolo: protocolo }
}

// Aba escrita pelo painel ao publicar: Divisão | Ordem | Atleta | Equipe | Publicado em
const ABA_CHAVES_PUBLICAS = 'Chaves públicas'

function lerChavesPublicas() {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA_CHAVES_PUBLICAS)
  if (!aba) return { ok: true, divisoes: [], publicadoEm: '' }

  const linhas = aba.getDataRange().getValues().slice(1)
  const divisoes = []
  const porNome = {}
  let publicadoEm = ''

  linhas
    .filter((linha) => String(linha[0]).trim())
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .forEach((linha) => {
      const nome = String(linha[0]).trim()
      if (!porNome[nome]) {
        porNome[nome] = { nome: nome, atletas: [] }
        divisoes.push(porNome[nome])
      }
      porNome[nome].atletas.push({
        nome: String(linha[2]).trim(),
        equipe: String(linha[3]).trim(),
      })
      if (!publicadoEm && linha[4] instanceof Date) {
        publicadoEm = linha[4].toISOString()
      }
    })

  return { ok: true, divisoes: divisoes, publicadoEm: publicadoEm }
}

function lerEquipes() {
  const aba = obterAba(EQUIPES)
  const linhas = aba.getDataRange().getValues().slice(1)

  return linhas.map((linha) => {
    const item = {}
    EQUIPES.colunas.forEach(([chave], indice) => {
      item[chave] = String(linha[indice]).trim()
    })
    return item
  })
}

const LISTAS = {
  status: Object.values(STATUS),
  pagamento: Object.values(PAGAMENTO),
}

function obterAba(config) {
  const planilha = SpreadsheetApp.getActiveSpreadsheet()
  let aba = planilha.getSheetByName(config.aba)

  if (!aba) {
    aba = planilha.insertSheet(config.aba)
    aba.appendRow(config.colunas.map(([, titulo]) => titulo))
    aba.setFrozenRows(1)
    aba.getRange(1, 1, 1, config.colunas.length).setFontWeight('bold')

    // Listas suspensas: Status (equipes) e Pagamento (inscrições)
    Object.keys(LISTAS).forEach((chave) => {
      const coluna = config.colunas.findIndex(([c]) => c === chave)
      if (coluna < 0) return
      const regra = SpreadsheetApp.newDataValidation()
        .requireValueInList(LISTAS[chave], true)
        .build()
      aba.getRange(2, coluna + 1, aba.getMaxRows() - 1, 1).setDataValidation(regra)
    })
  }

  return aba
}

// O apóstrofo impede o Sheets de transformar textos em números/datas.
function gravar(aba, config, registro) {
  aba.appendRow(
    config.colunas.map(([chave]) => {
      const valor = registro[chave]
      if (valor instanceof Date) return valor
      if (LISTAS[chave]) return valor
      return valor === undefined || valor === null ? '' : "'" + String(valor).slice(0, 200)
    }),
  )
}

function faltaAlgum(dados, campos) {
  return campos.some((campo) => !String(dados[campo] || '').trim())
}

function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase()
}

function responder(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON)
}
