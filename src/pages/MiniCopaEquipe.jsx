import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'

import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import {
  Alerta,
  Armadilha,
  Autorizacoes,
  Aviso,
  Bloco,
  BotaoEnviar,
  Campo,
  InfoEvento,
  enviarParaPlanilha,
  inputClass,
} from '../components/miniCopa/Formulario'
import { graduacoesProfessor, miniCopa } from '../data/miniCopa'

const VAZIO = {
  equipe: '',
  cidade: '',
  professor: '',
  professorGraduacao: '',
  professorWhatsapp: '',
  professorEmail: '',
  aceitaDados: false,
  site: '',
}

export default function MiniCopaEquipe() {
  const [dados, setDados] = useState(VAZIO)
  const [estado, setEstado] = useState('editando') // editando | enviando | enviado | erro
  const [codigo, setCodigo] = useState('')
  const [erro, setErro] = useState('')

  const configurado = Boolean(miniCopa.urlInscricao)
  const podeEnviar =
    miniCopa.inscricoesAbertas && configurado && estado !== 'enviando'

  const atualizar = (event) => {
    const { name, type, checked, value } = event.target
    setDados((atual) => ({
      ...atual,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const enviar = async (event) => {
    event.preventDefault()
    setEstado('enviando')
    setErro('')

    try {
      const resultado = await enviarParaPlanilha({
        ...dados,
        tipo: 'equipe',
      })

      if (!resultado.ok) {
        setErro(
          resultado.erro ||
            'Não foi possível cadastrar a equipe.',
        )
        setEstado('erro')
        return
      }

      setCodigo(resultado.codigo)
      setEstado('enviado')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setErro(
        'Não foi possível enviar o cadastro. Verifique sua conexão e tente novamente.',
      )
      setEstado('erro')
    }
  }

  return (
    <>
      <SEO
        title={`Cadastro de equipe | ${miniCopa.nome}`}
        description={`Cadastro de equipes e professores para a ${miniCopa.nome}.`}
        path="/mini-copa-2027/equipe"
      />

      <div className="bg-light min-h-screen">
        <PageHero
          accent="Cadastro de equipe"
          title={miniCopa.nome}
          subtitle="Professores cadastram a equipe uma vez. Depois da aprovação, os atletas escolhem a equipe na inscrição."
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
                Cadastro recebido
              </h2>

              <p className="text-zinc-600 mt-3">
                Código da equipe:
              </p>

              <p className="font-display text-5xl text-accent tracking-wider mt-2">
                {codigo}
              </p>

              <p className="text-zinc-600 mt-6 max-w-md mx-auto leading-relaxed">
                A organização vai conferir os dados e avisar
                pelo WhatsApp. Depois da aprovação, a equipe
                aparece na lista do formulário de inscrição e
                os atletas já podem se inscrever.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
                <Link
                  to="/mini-copa-2027"
                  className="btn-primary"
                >
                  Ver formulário dos atletas
                </Link>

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
                Cadastros encerrados
              </h2>
            </div>
          ) : (
            <form
              onSubmit={enviar}
              className="bg-white rounded-xl p-6 md:p-10 shadow-sm space-y-10"
            >
              <div className="text-sm text-zinc-600 leading-relaxed">
                <p>
                  Este cadastro é feito pelo professor
                  responsável, uma vez por equipe. Cada equipe
                  passa pela aprovação da organização antes de
                  aparecer no formulário dos atletas.
                </p>

                <p className="text-xs text-zinc-500 mt-3">
                  Campos com <span className="text-accent">*</span>{' '}
                  são obrigatórios.
                </p>
              </div>

              <Bloco titulo="Equipe">
                <Campo
                  label="Nome da equipe / academia"
                  htmlFor="equipe"
                  obrigatorio
                  dica="Escreva como deve aparecer nas chaves e no pódio."
                >
                  <input
                    id="equipe"
                    name="equipe"
                    required
                    maxLength={80}
                    value={dados.equipe}
                    onChange={atualizar}
                    className={inputClass}
                  />
                </Campo>

                <Campo
                  label="Cidade / UF"
                  htmlFor="cidade"
                  obrigatorio
                >
                  <input
                    id="cidade"
                    name="cidade"
                    required
                    maxLength={60}
                    placeholder="Ex.: Desterro / PB"
                    value={dados.cidade}
                    onChange={atualizar}
                    className={inputClass}
                  />
                </Campo>
              </Bloco>

              <Bloco titulo="Professor responsável">
                <Campo
                  label="Nome completo"
                  htmlFor="professor"
                  obrigatorio
                >
                  <input
                    id="professor"
                    name="professor"
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={dados.professor}
                    onChange={atualizar}
                    className={inputClass}
                  />
                </Campo>

                <Campo
                  label="Graduação"
                  htmlFor="professorGraduacao"
                  obrigatorio
                >
                  <select
                    id="professorGraduacao"
                    name="professorGraduacao"
                    required
                    value={dados.professorGraduacao}
                    onChange={atualizar}
                    className={inputClass}
                  >
                    <option value="">Selecione</option>
                    {graduacoesProfessor.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Campo>

                <Campo
                  label="WhatsApp"
                  htmlFor="professorWhatsapp"
                  obrigatorio
                  dica="Usado pela organização para confirmar o cadastro."
                >
                  <input
                    id="professorWhatsapp"
                    name="professorWhatsapp"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="(83) 9 0000-0000"
                    pattern="[\d\s()+\-]{10,20}"
                    title="Informe o número com DDD"
                    value={dados.professorWhatsapp}
                    onChange={atualizar}
                    className={inputClass}
                  />
                </Campo>

                <Campo
                  label="E-mail"
                  htmlFor="professorEmail"
                >
                  <input
                    id="professorEmail"
                    name="professorEmail"
                    type="email"
                    autoComplete="email"
                    value={dados.professorEmail}
                    onChange={atualizar}
                    className={inputClass}
                  />
                </Campo>
              </Bloco>

              <Autorizacoes
                dados={dados}
                onChange={atualizar}
                itens={[
                  {
                    name: 'aceitaDados',
                    obrigatorio: true,
                    texto:
                      'Autorizo o uso dos dados informados exclusivamente para a organização do evento, conforme a LGPD. O nome da equipe, a cidade e o nome do professor aparecem publicamente no formulário de inscrição; os contatos, não.',
                  },
                ]}
              />

              <Armadilha
                value={dados.site}
                onChange={atualizar}
              />

              {estado === 'erro' && <Alerta>{erro}</Alerta>}

              {!configurado && (
                <Aviso>
                  O envio dos cadastros ainda não foi
                  configurado.
                </Aviso>
              )}

              <BotaoEnviar
                enviando={estado === 'enviando'}
                disabled={!podeEnviar}
              >
                Cadastrar equipe
              </BotaoEnviar>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
