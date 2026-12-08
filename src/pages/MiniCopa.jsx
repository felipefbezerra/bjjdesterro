import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  MessageCircle,
} from 'lucide-react'

import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { createWhatsAppUrl } from '../data/contacts'
import {
  Alerta,
  Armadilha,
  Autorizacoes,
  Aviso,
  Bloco,
  BotaoEnviar,
  Campo,
  InfoEvento,
  buscarEquipes,
  enviarParaPlanilha,
  inputClass,
} from '../components/miniCopa/Formulario'
import {
  categoriaPorNascimento,
  categorias,
  faixas,
  miniCopa,
} from '../data/miniCopa'

const SEM_EQUIPE = 'nao-listada'

const VAZIO = {
  atletaNome: '',
  atletaNascimento: '',
  atletaSexo: '',
  atletaFaixa: '',
  atletaPeso: '',
  equipeCodigo: '',
  responsavelNome: '',
  responsavelParentesco: '',
  responsavelWhatsapp: '',
  responsavelEmail: '',
  autorizaParticipacao: false,
  aceitaDados: false,
  autorizaDivulgacao: false,
  autorizaImagem: false,
  site: '',
}

const AUTORIZACOES = [
  {
    name: 'autorizaParticipacao',
    obrigatorio: true,
    texto:
      'Declaro ser o responsável legal pelo atleta e autorizo sua participação na competição, ciente de que o jiu-jitsu é um esporte de contato.',
  },
  {
    name: 'aceitaDados',
    obrigatorio: true,
    texto:
      'Autorizo o uso dos dados informados exclusivamente para a organização do evento (chaves, categorias e contato), conforme a LGPD.',
  },
  {
    name: 'autorizaDivulgacao',
    obrigatorio: true,
    texto:
      'Estou ciente de que o nome e a equipe do atleta serão divulgados nas chaves e nos resultados do evento. Data de nascimento, peso e contatos não são divulgados.',
  },
  {
    name: 'autorizaImagem',
    obrigatorio: false,
    texto:
      'Autorizo o uso de fotos e vídeos do atleta feitos durante o evento nas redes e no site do projeto.',
  },
]

function Taxa({ taxa, protocolo, atleta }) {
  const [copiado, setCopiado] = useState(false)

  const mensagem =
    `Olá! Segue o comprovante da inscrição na ${miniCopa.nome}.
` +
    `Protocolo: ${protocolo}
Atleta: ${atleta}
Valor: ${taxa.valor}`

  const copiarChave = async () => {
    try {
      await navigator.clipboard.writeText(taxa.chavePix)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <div className="mt-8 border border-zinc-200 rounded-xl p-6 text-left">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">
        Falta o pagamento
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 items-center mt-4">
        {taxa.qrCode && (
          <img
            src={taxa.qrCode}
            alt="QR Code Pix para pagamento da inscrição"
            className="w-44 h-44 mx-auto"
          />
        )}

        <div className="text-sm text-zinc-600 leading-relaxed">
          <p className="font-display text-3xl text-black tracking-wide">
            {taxa.valor}
          </p>

          <ol className="mt-3 space-y-1.5 list-decimal pl-5">
            <li>
              Pague pelo Pix com o QR Code
              {taxa.chavePix ? ' ou com a chave abaixo' : ''}.
            </li>
            <li>
              Confira se o recebedor é{' '}
              <strong className="text-black">{taxa.recebedor}</strong>.
            </li>
            <li>
              Envie o comprovante
              {taxa.whatsappComprovante ? ' pelo botão abaixo' : ' à organização'}
              , informando o protocolo <strong className="text-black">{protocolo}</strong>.
            </li>
          </ol>

          {taxa.chavePix && (
            <button
              type="button"
              onClick={copiarChave}
              className="mt-4 inline-flex items-center gap-2 text-left text-xs bg-zinc-100 rounded-lg px-3 py-2 hover:bg-zinc-200 transition-colors"
            >
              {copiado ? (
                <Check size={14} className="text-green-600 shrink-0" aria-hidden="true" />
              ) : (
                <Copy size={14} className="shrink-0" aria-hidden="true" />
              )}
              <span className="break-all">
                {copiado ? 'Chave copiada' : `Chave Pix: ${taxa.chavePix}`}
              </span>
            </button>
          )}
        </div>
      </div>

      {taxa.whatsappComprovante && (
        <a
          href={createWhatsAppUrl(taxa.whatsappComprovante, mensagem)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-green-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-green-700 transition-colors"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Enviar comprovante pelo WhatsApp
        </a>
      )}

      <p className="text-xs text-zinc-500 mt-4">
        A inscrição só é confirmada depois que a organização
        recebe o pagamento. Atletas sem pagamento confirmado
        não entram nas chaves.
      </p>
    </div>
  )
}

function SelecaoEquipe({ equipes, carregando, falhou, value, onChange }) {
  const escolhida = equipes.find((item) => item.codigo === value)

  return (
    <div className="sm:col-span-2 space-y-4">
      <Campo
        label="Equipe / academia"
        htmlFor="equipeCodigo"
        obrigatorio
        dica={
          escolhida
            ? `Professor: ${escolhida.professor} · ${escolhida.cidade}`
            : undefined
        }
      >
        <div className="relative">
          <select
            id="equipeCodigo"
            name="equipeCodigo"
            required
            disabled={carregando || falhou}
            value={value}
            onChange={onChange}
            className={inputClass}
          >
            <option value="">
              {carregando
                ? 'Carregando equipes...'
                : 'Selecione a equipe'}
            </option>

            {equipes.map((item) => (
              <option
                key={item.codigo}
                value={item.codigo}
              >
                {item.equipe} — {item.cidade}
              </option>
            ))}

            {!carregando && (
              <option value={SEM_EQUIPE}>
                Minha equipe não está na lista
              </option>
            )}
          </select>

          {carregando && (
            <Loader2
              size={16}
              className="absolute right-10 top-1/2 -translate-y-1/2 animate-spin text-zinc-400"
              aria-hidden="true"
            />
          )}
        </div>
      </Campo>

      {falhou && (
        <Alerta>
          Não foi possível carregar a lista de equipes.
          Recarregue a página para tentar de novo.
        </Alerta>
      )}

      {value === SEM_EQUIPE && (
        <Aviso>
          A equipe precisa ser cadastrada pelo professor
          responsável e aprovada pela organização antes das
          inscrições dos atletas. Envie ao seu professor o link{' '}
          <Link
            to="/mini-copa-2027/equipe"
            className="font-bold text-accent underline underline-offset-2"
          >
            cadastro de equipe
          </Link>
          .
        </Aviso>
      )}
    </div>
  )
}

export default function MiniCopa() {
  const [dados, setDados] = useState(VAZIO)
  const [estado, setEstado] = useState('editando') // editando | enviando | enviado | erro
  const [protocolo, setProtocolo] = useState('')
  const [atletaEnviado, setAtletaEnviado] = useState('')
  const [erro, setErro] = useState('')

  const configurado = Boolean(miniCopa.urlInscricao)

  const [equipes, setEquipes] = useState([])
  const [carregandoEquipes, setCarregandoEquipes] = useState(configurado)
  const [falhaEquipes, setFalhaEquipes] = useState(false)

  useEffect(() => {
    if (!configurado || !miniCopa.inscricoesAbertas) return

    let ativo = true

    buscarEquipes()
      .then((lista) => {
        if (ativo) setEquipes(lista)
      })
      .catch(() => {
        if (ativo) setFalhaEquipes(true)
      })
      .finally(() => {
        if (ativo) setCarregandoEquipes(false)
      })

    return () => {
      ativo = false
    }
  }, [configurado])

  const idadeInfo = categoriaPorNascimento(dados.atletaNascimento)
  const foraDaIdade =
    dados.atletaNascimento && idadeInfo && !idadeInfo.categoria

  const semEquipe = dados.equipeCodigo === SEM_EQUIPE

  const podeEnviar =
    miniCopa.inscricoesAbertas &&
    configurado &&
    !semEquipe &&
    estado !== 'enviando'

  const atualizar = (event) => {
    const { name, type, checked, value } = event.target
    setDados((atual) => ({
      ...atual,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const enviar = async (event) => {
    event.preventDefault()

    if (foraDaIdade) {
      setErro('A idade do atleta está fora das categorias desta edição.')
      setEstado('erro')
      return
    }

    setEstado('enviando')
    setErro('')

    try {
      const resultado = await enviarParaPlanilha({
        ...dados,
        tipo: 'inscricao',
        atletaIdade: idadeInfo?.idade ?? '',
        categoria: idadeInfo?.categoria?.nome ?? '',
        evento: miniCopa.nome,
      })

      if (!resultado.ok) {
        setErro(resultado.erro || 'Não foi possível registrar a inscrição.')
        setEstado('erro')
        return
      }

      setProtocolo(resultado.protocolo)
      setAtletaEnviado(dados.atletaNome)
      setEstado('enviado')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setErro(
        'Não foi possível enviar a inscrição. Verifique sua conexão e tente novamente.',
      )
      setEstado('erro')
    }
  }

  /* Mantém a equipe: o professor costuma inscrever vários alunos */
  const novaInscricao = () => {
    setDados({ ...VAZIO, equipeCodigo: dados.equipeCodigo })
    setProtocolo('')
    setEstado('editando')
  }

  return (
    <>
      <SEO
        title={`Inscrição | ${miniCopa.nome}`}
        description={`Inscrições para a ${miniCopa.nome}, competição de jiu-jitsu para as categorias infantil e infantojuvenil em ${miniCopa.local}.`}
        path="/mini-copa-2027"
      />

      <div className="bg-light min-h-screen">
        <PageHero
          accent="Inscrições"
          title={miniCopa.nome}
          subtitle="Competição para atletas das categorias infantil e infantojuvenil, aberta a todas as equipes."
        />

        <div className="max-w-3xl mx-auto px-6 py-14 md:py-20">
          <InfoEvento />

          {estado === 'enviado' ? (
            <div className="bg-white rounded-xl p-8 md:p-10 text-center shadow-sm">
              <CheckCircle2
                size={48}
                className="text-green-600 mx-auto"
                aria-hidden="true"
              />

              <h2 className="font-display text-4xl text-black tracking-wide mt-4">
                Inscrição recebida
              </h2>

              <p className="text-zinc-600 mt-3">
                Guarde o número de protocolo:
              </p>

              <p className="font-display text-5xl text-accent tracking-wider mt-2">
                {protocolo}
              </p>

              {miniCopa.taxa && (
                <Taxa
                  taxa={miniCopa.taxa}
                  protocolo={protocolo}
                  atleta={atletaEnviado}
                />
              )}

              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
                <button
                  type="button"
                  onClick={novaInscricao}
                  className="btn-primary"
                >
                  Inscrever outro atleta
                </button>

                <Link
                  to="/"
                  className="px-8 py-3 rounded-full border border-zinc-300 text-black font-bold text-sm uppercase tracking-widest hover:border-black transition-colors"
                >
                  Voltar ao início
                </Link>
              </div>
            </div>
          ) : !miniCopa.inscricoesAbertas ? (
            <div className="bg-white rounded-xl p-8 text-center shadow-sm">
              <h2 className="font-display text-4xl text-black tracking-wide">
                Inscrições encerradas
              </h2>

              <p className="text-zinc-600 mt-3">
                Acompanhe as novidades do evento pelas redes
                do projeto.
              </p>
            </div>
          ) : (
            <>
              <div className="bg-black text-white rounded-xl p-6 mb-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <p className="text-sm text-zinc-300 leading-relaxed">
                  <strong className="text-white">
                    É professor?
                  </strong>{' '}
                  Cadastre sua equipe antes das inscrições
                  dos atletas.
                </p>

                <Link
                  to="/mini-copa-2027/equipe"
                  className="shrink-0 px-6 py-2.5 rounded-full bg-accent text-white font-bold text-xs uppercase tracking-widest text-center hover:bg-red-800 transition-colors"
                >
                  Cadastrar equipe
                </Link>
              </div>

              <form
                onSubmit={enviar}
                className="bg-white rounded-xl p-6 md:p-10 shadow-sm space-y-10"
              >
                <div className="text-sm text-zinc-600 leading-relaxed">
                  <p>
                    Preencha uma inscrição para cada atleta.
                    Categorias por idade em{' '}
                    {miniCopa.anoReferencia}:
                  </p>

                  <ul className="mt-2 space-y-1">
                    {categorias.map((item) => (
                      <li key={item.nome}>
                        <strong className="text-black">
                          {item.nome}
                        </strong>{' '}
                        · {item.idadeMin} a {item.idadeMax} anos
                      </li>
                    ))}
                  </ul>

                  {miniCopa.taxa && (
                    <p className="mt-3">
                      Taxa de inscrição:{' '}
                      <strong className="text-black">
                        {miniCopa.taxa.valor}
                      </strong>{' '}
                      por atleta, paga por Pix depois do envio.
                    </p>
                  )}

                  <p className="text-xs text-zinc-500 mt-3">
                    Campos com{' '}
                    <span className="text-accent">*</span> são
                    obrigatórios.
                  </p>
                </div>

                <Bloco titulo="Equipe">
                  <SelecaoEquipe
                    equipes={equipes}
                    carregando={carregandoEquipes}
                    falhou={falhaEquipes}
                    value={dados.equipeCodigo}
                    onChange={atualizar}
                  />
                </Bloco>

                <Bloco titulo="Atleta">
                  <div className="sm:col-span-2">
                    <Campo
                      label="Nome completo"
                      htmlFor="atletaNome"
                      obrigatorio
                    >
                      <input
                        id="atletaNome"
                        name="atletaNome"
                        required
                        maxLength={80}
                        autoComplete="off"
                        value={dados.atletaNome}
                        onChange={atualizar}
                        className={inputClass}
                      />
                    </Campo>
                  </div>

                  <Campo
                    label="Data de nascimento"
                    htmlFor="atletaNascimento"
                    obrigatorio
                    dica={
                      idadeInfo?.categoria
                        ? `Categoria: ${idadeInfo.categoria.nome} (${idadeInfo.idade} anos em ${miniCopa.anoReferencia})`
                        : undefined
                    }
                  >
                    <input
                      id="atletaNascimento"
                      name="atletaNascimento"
                      type="date"
                      required
                      value={dados.atletaNascimento}
                      onChange={atualizar}
                      className={inputClass}
                      aria-invalid={foraDaIdade || undefined}
                    />
                  </Campo>

                  <Campo
                    label="Sexo"
                    htmlFor="atletaSexo"
                    obrigatorio
                  >
                    <select
                      id="atletaSexo"
                      name="atletaSexo"
                      required
                      value={dados.atletaSexo}
                      onChange={atualizar}
                      className={inputClass}
                    >
                      <option value="">Selecione</option>
                      <option>Feminino</option>
                      <option>Masculino</option>
                    </select>
                  </Campo>

                  <Campo
                    label="Faixa"
                    htmlFor="atletaFaixa"
                    obrigatorio
                  >
                    <select
                      id="atletaFaixa"
                      name="atletaFaixa"
                      required
                      value={dados.atletaFaixa}
                      onChange={atualizar}
                      className={inputClass}
                    >
                      <option value="">Selecione</option>
                      {faixas.map((faixa) => (
                        <option key={faixa}>{faixa}</option>
                      ))}
                    </select>
                  </Campo>

                  <Campo
                    label="Peso (kg)"
                    htmlFor="atletaPeso"
                    obrigatorio
                    dica="Peso atual, sem kimono."
                  >
                    <input
                      id="atletaPeso"
                      name="atletaPeso"
                      type="number"
                      inputMode="decimal"
                      min="10"
                      max="150"
                      step="0.1"
                      required
                      value={dados.atletaPeso}
                      onChange={atualizar}
                      className={inputClass}
                    />
                  </Campo>

                  {foraDaIdade && (
                    <div className="sm:col-span-2">
                      <Alerta>
                        O atleta terá {idadeInfo.idade} anos em{' '}
                        {miniCopa.anoReferencia}, fora das
                        categorias desta edição.
                      </Alerta>
                    </div>
                  )}
                </Bloco>

                <Bloco titulo="Responsável legal">
                  <Campo
                    label="Nome completo"
                    htmlFor="responsavelNome"
                    obrigatorio
                  >
                    <input
                      id="responsavelNome"
                      name="responsavelNome"
                      required
                      maxLength={80}
                      autoComplete="name"
                      value={dados.responsavelNome}
                      onChange={atualizar}
                      className={inputClass}
                    />
                  </Campo>

                  <Campo
                    label="Parentesco"
                    htmlFor="responsavelParentesco"
                    obrigatorio
                  >
                    <select
                      id="responsavelParentesco"
                      name="responsavelParentesco"
                      required
                      value={dados.responsavelParentesco}
                      onChange={atualizar}
                      className={inputClass}
                    >
                      <option value="">Selecione</option>
                      <option>Mãe</option>
                      <option>Pai</option>
                      <option>Avó / Avô</option>
                      <option>Tia / Tio</option>
                      <option>Outro responsável legal</option>
                    </select>
                  </Campo>

                  <Campo
                    label="WhatsApp"
                    htmlFor="responsavelWhatsapp"
                    obrigatorio
                  >
                    <input
                      id="responsavelWhatsapp"
                      name="responsavelWhatsapp"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(83) 9 0000-0000"
                      pattern="[\d\s()+\-]{10,20}"
                      title="Informe o número com DDD"
                      value={dados.responsavelWhatsapp}
                      onChange={atualizar}
                      className={inputClass}
                    />
                  </Campo>

                  <Campo
                    label="E-mail"
                    htmlFor="responsavelEmail"
                  >
                    <input
                      id="responsavelEmail"
                      name="responsavelEmail"
                      type="email"
                      autoComplete="email"
                      value={dados.responsavelEmail}
                      onChange={atualizar}
                      className={inputClass}
                    />
                  </Campo>
                </Bloco>

                <Autorizacoes
                  itens={AUTORIZACOES}
                  dados={dados}
                  onChange={atualizar}
                />

                <Armadilha
                  value={dados.site}
                  onChange={atualizar}
                />

                {estado === 'erro' && <Alerta>{erro}</Alerta>}

                {!configurado && (
                  <Aviso>
                    O envio das inscrições ainda não foi
                    configurado.
                  </Aviso>
                )}

                <BotaoEnviar
                  enviando={estado === 'enviando'}
                  disabled={!podeEnviar}
                >
                  Enviar inscrição
                </BotaoEnviar>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  )
}
