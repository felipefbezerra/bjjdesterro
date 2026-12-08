import { useEffect, useMemo, useState } from 'react'
import { Loader2, Printer, Search } from 'lucide-react'

import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import {
  Alerta,
  Aviso,
  InfoEvento,
  buscarChaves,
  inputClass,
} from '../components/miniCopa/Formulario'
import { miniCopa, montarChave, nomeDaRodada } from '../data/miniCopa'

function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

function Lado({ lado, destaque }) {
  if (lado?.vencedorDe) {
    return (
      <div className="px-3 py-2 text-xs italic text-zinc-400">
        Vencedor da luta {lado.vencedorDe}
      </div>
    )
  }

  const { atleta } = lado
  const marcado = destaque && normalizar(atleta.nome + ' ' + atleta.equipe).includes(destaque)

  return (
    <div className={`px-3 py-2 ${marcado ? 'bg-yellow-100' : ''}`}>
      <p className="text-sm font-bold text-black leading-tight">
        {atleta.nome}
      </p>
      <p className="text-xs text-zinc-500 leading-tight mt-0.5">
        {atleta.equipe}
      </p>
    </div>
  )
}

function Luta({ luta, destaque }) {
  return (
    <div className="w-56 border border-zinc-200 rounded-lg bg-white overflow-hidden">
      <p className="px-3 py-1 bg-zinc-100 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
        {luta.numero ? `Luta ${luta.numero}` : 'Passa direto'}
      </p>

      <Lado
        lado={luta.a}
        destaque={destaque}
      />

      {luta.b && (
        <>
          <div className="border-t border-zinc-200" />
          <Lado
            lado={luta.b}
            destaque={destaque}
          />
        </>
      )}
    </div>
  )
}

function Divisao({ divisao, destaque }) {
  const rodadas = montarChave(divisao.atletas)

  return (
    <section className="bg-white rounded-xl shadow-sm p-6 md:p-8 break-inside-avoid print:shadow-none print:border print:border-zinc-300">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <h2 className="font-display text-3xl text-black tracking-wide">
          {divisao.nome}
        </h2>
        <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
          {divisao.atletas.length}{' '}
          {divisao.atletas.length === 1 ? 'atleta' : 'atletas'}
        </p>
      </div>

      {rodadas.length === 0 ? (
        <div className="max-w-sm">
          <Luta
            luta={{ numero: null, a: { atleta: divisao.atletas[0] }, b: null }}
            destaque={destaque}
          />
          <p className="text-xs text-zinc-500 mt-2">
            Sem adversário nesta divisão.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto -mx-2 px-2 pb-2">
          <div className="flex gap-6 min-w-max">
            {rodadas.map((lutas, indice) => (
              <div
                key={indice}
                className="flex flex-col"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                  {nomeDaRodada(indice, rodadas.length)}
                </p>

                <div className="flex flex-col justify-around gap-4 flex-1">
                  {lutas.map((luta, i) => (
                    <Luta
                      key={i}
                      luta={luta}
                      destaque={destaque}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default function MiniCopaChaves() {
  const configurado = Boolean(miniCopa.urlInscricao)

  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(configurado)
  const [falhou, setFalhou] = useState(false)
  const [busca, setBusca] = useState('')

  useEffect(() => {
    if (!configurado) return

    let ativo = true

    buscarChaves()
      .then((resultado) => {
        if (ativo) setDados(resultado)
      })
      .catch(() => {
        if (ativo) setFalhou(true)
      })
      .finally(() => {
        if (ativo) setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [configurado])

  const termo = normalizar(busca.trim())

  const divisoes = useMemo(() => {
    const todas = dados?.divisoes ?? []
    if (!termo) return todas

    return todas.filter(
      (divisao) =>
        normalizar(divisao.nome).includes(termo) ||
        divisao.atletas.some((atleta) =>
          normalizar(atleta.nome + ' ' + atleta.equipe).includes(termo),
        ),
    )
  }, [dados, termo])

  const publicadoEm = dados?.publicadoEm
    ? new Date(dados.publicadoEm).toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
      })
    : ''

  const temChaves = (dados?.divisoes ?? []).length > 0

  return (
    <>
      <SEO
        title={`Chaves | ${miniCopa.nome}`}
        description={`Chaves de luta da ${miniCopa.nome}.`}
        path="/mini-copa-2027/chaves"
      />

      {/* Na impressão, só as chaves */}
      <style>{`@media print { header, footer, .sem-impressao { display: none !important; } }`}</style>

      <div className="bg-light min-h-screen print:bg-white">
        <div className="sem-impressao">
          <PageHero
            accent="Chaves"
            title={miniCopa.nome}
            subtitle="Confira a divisão e os confrontos de cada atleta."
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 print:py-0">
          <div className="sem-impressao">
            <InfoEvento />
          </div>

          <h1 className="hidden print:block font-display text-4xl mb-6">
            {miniCopa.nome} · Chaves
          </h1>

          {carregando ? (
            <p className="flex items-center gap-2 text-sm text-zinc-600">
              <Loader2
                size={18}
                className="animate-spin"
                aria-hidden="true"
              />
              Carregando chaves...
            </p>
          ) : falhou ? (
            <Alerta>
              Não foi possível carregar as chaves. Recarregue a
              página para tentar de novo.
            </Alerta>
          ) : !temChaves ? (
            <Aviso className="p-6 text-base">
              As chaves ainda não foram publicadas. Elas aparecem
              aqui depois do encerramento das inscrições.
            </Aviso>
          ) : (
            <>
              <div className="sem-impressao flex flex-col sm:flex-row gap-3 sm:items-center justify-between mb-8">
                <div className="relative sm:w-96">
                  <Search
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={busca}
                    onChange={(event) => setBusca(event.target.value)}
                    placeholder="Buscar atleta, equipe ou divisão"
                    aria-label="Buscar atleta, equipe ou divisão"
                    className={`${inputClass} pl-10`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-zinc-300 bg-white text-black font-bold text-xs uppercase tracking-widest hover:border-black transition-colors"
                >
                  <Printer
                    size={16}
                    aria-hidden="true"
                  />
                  Imprimir / salvar PDF
                </button>
              </div>

              {publicadoEm && (
                <p className="text-xs text-zinc-500 mb-6">
                  Atualizado em {publicadoEm}. As chaves podem
                  mudar até o dia do evento.
                </p>
              )}

              {divisoes.length === 0 ? (
                <Aviso>Nenhum resultado para “{busca}”.</Aviso>
              ) : (
                <div className="space-y-6">
                  {divisoes.map((divisao) => (
                    <Divisao
                      key={divisao.nome}
                      divisao={divisao}
                      destaque={termo}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}
