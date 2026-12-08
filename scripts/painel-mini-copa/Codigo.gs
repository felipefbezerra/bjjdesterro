/**
 * Painel da organização da Mini Copa 2027.
 *
 * Fica num projeto do Apps Script SEPARADO do script de inscrição,
 * para que só quem tem acesso à planilha consiga abrir.
 *
 * COMO INSTALAR (uma vez só):
 *
 * 1. Acesse script.google.com → Novo projeto. Dê o nome
 *    "Painel Mini Copa 2027".
 * 2. Cole este arquivo em Código.gs.
 * 3. Clique no + ao lado de "Arquivos" → HTML, nomeie como Painel
 *    (sem .html) e cole o conteúdo de Painel.html.
 * 4. Abra a planilha e copie o ID dela, que é o trecho da URL entre
 *    /d/ e /edit. Cole em PLANILHA_ID abaixo. Salve.
 * 5. Implantar → Nova implantação → "App da Web":
 *      - Executar como: Usuário que acessa o app da Web
 *      - Quem pode acessar: Qualquer pessoa com Conta do Google
 *    Copie a URL e guarde nos favoritos da organização.
 *
 * QUEM CONSEGUE USAR: o painel roda com a conta de quem abre. Só quem
 * tem acesso de edição à planilha consegue ver e alterar os dados;
 * para incluir alguém da organização, compartilhe a planilha com essa
 * pessoa. Os outros recebem erro, mesmo tendo o link.
 * No primeiro acesso, o Google pede autorização: é normal.
 */

const PLANILHA_ID = 'COLE_AQUI_O_ID_DA_PLANILHA'

const ABAS = {
  equipes: 'Equipes',
  inscricoes: 'Inscrições',
  chaves: 'Chaves',
  publicas: 'Chaves públicas',
}

const STATUS_EQUIPE = ['Pendente', 'Aprovada', 'Recusada']
const STATUS_PAGAMENTO = ['Pendente', 'Confirmado', 'Isento']

// Títulos das colunas (iguais aos do script de inscrição) → nome interno
const CAMPOS_EQUIPES = {
  'Código': 'codigo',
  'Recebido em': 'recebidoEm',
  'Status': 'status',
  'Equipe': 'equipe',
  'Cidade / UF': 'cidade',
  'Professor': 'professor',
  'Graduação': 'professorGraduacao',
  'WhatsApp': 'professorWhatsapp',
  'E-mail': 'professorEmail',
}

const CAMPOS_INSCRICOES = {
  'Protocolo': 'protocolo',
  'Recebido em': 'recebidoEm',
  'Categoria': 'categoria',
  'Atleta': 'atletaNome',
  'Nascimento': 'atletaNascimento',
  'Idade no ano do evento': 'atletaIdade',
  'Sexo': 'atletaSexo',
  'Faixa': 'atletaFaixa',
  'Peso (kg)': 'atletaPeso',
  'Código da equipe': 'equipeCodigo',
  'Equipe': 'equipe',
  'Professor': 'professor',
  'Cidade / UF': 'cidade',
  'Responsável': 'responsavelNome',
  'Parentesco': 'responsavelParentesco',
  'WhatsApp': 'responsavelWhatsapp',
  'E-mail': 'responsavelEmail',
  'Autoriza imagem': 'autorizaImagem',
  'Pagamento': 'pagamento',
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Painel')
    .setTitle('Painel · Mini Copa 2027')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
}

/* ---------- Chamadas feitas pela página (google.script.run) ---------- */

function carregarPainel() {
  return {
    usuario: Session.getActiveUser().getEmail(),
    equipes: lerTabela(ABAS.equipes, CAMPOS_EQUIPES),
    inscricoes: lerTabela(ABAS.inscricoes, CAMPOS_INSCRICOES),
    divisoes: lerRascunho(),
    publicadoEm: lerPublicadoEm(),
  }
}

function definirStatusEquipe(codigo, status) {
  if (STATUS_EQUIPE.indexOf(status) < 0) throw new Error('Status inválido.')
  return atualizarCelula(ABAS.equipes, 'Código', codigo, 'Status', status)
}

function definirPagamento(protocolo, situacao) {
  if (STATUS_PAGAMENTO.indexOf(situacao) < 0) throw new Error('Situação inválida.')
  return atualizarCelula(ABAS.inscricoes, 'Protocolo', protocolo, 'Pagamento', situacao)
}

// Acha a linha pelo valor de uma coluna e muda outra coluna dessa linha.
function atualizarCelula(nomeAba, colunaChave, valorChave, colunaAlvo, valor) {
  return comTrava(() => {
    const aba = obterPlanilha().getSheetByName(nomeAba)
    if (!aba) throw new Error('A aba ' + nomeAba + ' ainda não existe.')

    const valores = aba.getDataRange().getValues()
    const colChave = valores[0].indexOf(colunaChave)
    const colAlvo = valores[0].indexOf(colunaAlvo)
    if (colChave < 0 || colAlvo < 0) throw new Error('Coluna não encontrada na aba ' + nomeAba + '.')

    for (let i = 1; i < valores.length; i++) {
      if (String(valores[i][colChave]).trim() === valorChave) {
        aba.getRange(i + 1, colAlvo + 1).setValue(valor)
        return { ok: true }
      }
    }

    throw new Error(valorChave + ' não encontrado.')
  })
}

// divisoes = [{ nome, protocolos: ['MC27-0001', ...] }]
function salvarRascunho(divisoes) {
  return comTrava(() => {
    gravarRascunho(divisoes)
    return { ok: true }
  })
}

// Grava o rascunho e publica só nome do atleta, equipe e divisão.
function publicarChaves(divisoes) {
  return comTrava(() => {
    gravarRascunho(divisoes)

    const porProtocolo = {}
    lerTabela(ABAS.inscricoes, CAMPOS_INSCRICOES).forEach((item) => {
      porProtocolo[item.protocolo] = item
    })

    const agora = new Date()
    const linhas = []

    divisoes.forEach((divisao) => {
      divisao.protocolos.forEach((protocolo) => {
        const atleta = porProtocolo[protocolo]
        if (!atleta) return
        linhas.push([
          seguro(divisao.nome),
          linhas.length + 1,
          seguro(atleta.atletaNome),
          seguro(atleta.equipe),
          agora,
        ])
      })
    })

    const aba = abaLimpa(ABAS.publicas, ['Divisão', 'Ordem', 'Atleta', 'Equipe', 'Publicado em'])
    if (linhas.length) aba.getRange(2, 1, linhas.length, 5).setValues(linhas)

    return { ok: true, publicadoEm: agora.toISOString() }
  })
}

function retirarPublicacao() {
  return comTrava(() => {
    abaLimpa(ABAS.publicas, ['Divisão', 'Ordem', 'Atleta', 'Equipe', 'Publicado em'])
    return { ok: true }
  })
}

/* ---------- Auxiliares ---------- */

function obterPlanilha() {
  try {
    return SpreadsheetApp.openById(PLANILHA_ID)
  } catch (erro) {
    throw new Error(
      'Sem acesso à planilha. Peça a alguém da organização para compartilhá-la com você.',
    )
  }
}

function lerTabela(nomeAba, campos) {
  const aba = obterPlanilha().getSheetByName(nomeAba)
  if (!aba) return []

  const valores = aba.getDataRange().getValues()
  const cabecalho = valores.shift() || []

  return valores
    .filter((linha) => String(linha[0]).trim())
    .map((linha) => {
      const item = {}
      cabecalho.forEach((titulo, coluna) => {
        const chave = campos[String(titulo).trim()]
        if (chave) item[chave] = paraTexto(linha[coluna])
      })
      return item
    })
}

// Aba "Chaves": Divisão | Ordem | Protocolo (Ordem é global)
function lerRascunho() {
  const aba = obterPlanilha().getSheetByName(ABAS.chaves)
  if (!aba) return []

  const divisoes = []
  const porNome = {}

  aba.getDataRange().getValues().slice(1)
    .filter((linha) => String(linha[0]).trim())
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .forEach((linha) => {
      const nome = String(linha[0]).trim()
      if (!porNome[nome]) {
        porNome[nome] = { nome: nome, protocolos: [] }
        divisoes.push(porNome[nome])
      }
      porNome[nome].protocolos.push(String(linha[2]).trim())
    })

  return divisoes
}

function gravarRascunho(divisoes) {
  const linhas = []
  const nomes = {}

  divisoes.forEach((divisao) => {
    const nome = String(divisao.nome || '').trim()
    if (!nome) throw new Error('Há uma divisão sem nome.')
    if (nomes[nome]) throw new Error('Há duas divisões chamadas "' + nome + '".')
    nomes[nome] = true

    divisao.protocolos.forEach((protocolo) => {
      linhas.push([seguro(nome), linhas.length + 1, seguro(protocolo)])
    })
  })

  const aba = abaLimpa(ABAS.chaves, ['Divisão', 'Ordem', 'Protocolo'])
  if (linhas.length) aba.getRange(2, 1, linhas.length, 3).setValues(linhas)
}

function lerPublicadoEm() {
  const aba = obterPlanilha().getSheetByName(ABAS.publicas)
  if (!aba || aba.getLastRow() < 2) return ''
  return paraTexto(aba.getRange(2, 5).getValue())
}

function abaLimpa(nome, cabecalho) {
  const planilha = obterPlanilha()
  const aba = planilha.getSheetByName(nome) || planilha.insertSheet(nome)

  aba.clearContents()
  aba.getRange(1, 1, 1, cabecalho.length).setValues([cabecalho]).setFontWeight('bold')
  aba.setFrozenRows(1)

  return aba
}

function comTrava(acao) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    return acao()
  } finally {
    lock.releaseLock()
  }
}

// google.script.run não transporta datas: tudo vira texto.
function paraTexto(valor) {
  if (valor instanceof Date) return valor.toISOString()
  return String(valor === null || valor === undefined ? '' : valor).trim()
}

// O apóstrofo impede o Sheets de interpretar o texto como fórmula.
function seguro(texto) {
  return "'" + String(texto).slice(0, 200)
}
