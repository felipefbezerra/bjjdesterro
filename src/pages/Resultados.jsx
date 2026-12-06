import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  CalendarDays,
  MapPin,
  Newspaper,
} from 'lucide-react'

import PageHero from '../components/PageHero'
import ResultadoImagem from '../components/ResultadoImagem'
import SEO from '../components/SEO'
import {
  noticias,
  partesDaData,
  resultados,
} from '../data/resultados'

/* O destaque é sempre a notícia mais recente; o resto vai para a lista */
const destaque = noticias[0]
const dataDestaque = partesDaData(destaque.data)
const demais = resultados.filter((item) => item.id !== destaque.id)

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Resultados e Notícias | Projeto Jiu-Jitsu Desterro',
  description:
    'Resultados esportivos, competições, notícias e reconhecimento institucional do Projeto Jiu-Jitsu Desterro.',
  url: 'https://jiujitsudesterro.vercel.app/resultados',
}

export default function Resultados() {
  return (
    <>
      <SEO
        title="Resultados e Notícias | Jiu-Jitsu Desterro (PB)"
        description="Acompanhe resultados esportivos, campeonatos, notícias e reconhecimento institucional do Projeto Jiu-Jitsu Desterro, na Paraíba."
        path="/resultados"
        schema={collectionSchema}
      />

      <div className="bg-light min-h-screen">
        <PageHero
          accent="Projeto em atividade"
          title="Resultados e Notícias"
          subtitle="Competições, conquistas e acontecimentos que fazem parte da trajetória do Projeto Jiu-Jitsu Desterro."
        />

        {/* DESTAQUE */}
        <section className="bg-white py-20 md:py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-5xl md:text-6xl text-black tracking-wide">
                Destaque recente
              </h2>
            </div>

            <article className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] border-y border-zinc-200">
              <div className="py-8 lg:pr-10 lg:border-r border-zinc-200">
                {dataDestaque ? (
                  <>
                    <p className="font-display text-6xl md:text-7xl text-zinc-200">
                      {dataDestaque.dia}
                    </p>

                    <p className="font-display text-3xl text-black tracking-wide">
                      {dataDestaque.mes} · {destaque.ano}
                    </p>
                  </>
                ) : (
                  <p className="font-display text-6xl md:text-7xl text-zinc-200">
                    {destaque.ano}
                  </p>
                )}

                <p className="inline-flex items-center gap-2 text-xs text-zinc-500 mt-4">
                  <MapPin
                    size={15}
                    aria-hidden="true"
                  />
                  {destaque.local}
                </p>
              </div>

              <div className="py-8 lg:pl-10">
                <div className="flex items-center gap-2 text-accent mb-4">
                  <Newspaper
                    size={17}
                    aria-hidden="true"
                  />

                  <span className="text-xs font-bold uppercase tracking-widest">
                    {destaque.tipo}
                  </span>
                </div>

                <h3 className="font-display text-4xl md:text-5xl text-black tracking-wide leading-none mb-5">
                  {destaque.titulo}
                </h3>

                <p className="text-zinc-600 leading-relaxed max-w-3xl mb-7">
                  {destaque.resumo}
                </p>

                <Link
                  to={destaque.link}
                  className="inline-flex items-center gap-2 font-bold text-sm text-black hover:text-accent transition-colors"
                >
                  Ler notícia
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* COMPETIÇÕES */}
        <section className="bg-zinc-100 py-20 md:py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-5xl md:text-6xl text-black tracking-wide">
                Resultados e notícias
              </h2>

              <p className="text-zinc-600 mt-4 leading-relaxed">
                Competições, conquistas e acontecimentos do
                projeto, do mais recente para o mais antigo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {demais.map((resultado) => (
                <article
                  key={resultado.id}
                  className="group"
                >
                  <div className="overflow-hidden rounded-xl bg-zinc-900 aspect-[16/10]">
                    <ResultadoImagem
                      src={resultado.imagem}
                      alt={resultado.titulo}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="pt-4">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays
                          size={14}
                          aria-hidden="true"
                        />
                        {resultado.ano}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          size={14}
                          aria-hidden="true"
                        />
                        {resultado.local}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl text-black tracking-wide leading-none mb-3">
                      {resultado.titulo}
                    </h3>

                    <p className="text-zinc-600 text-sm leading-relaxed">
                      {resultado.resumo}
                    </p>

                    {resultado.link && (
                      <Link
                        to={resultado.link}
                        className="inline-flex items-center gap-2 font-bold text-sm text-black hover:text-accent transition-colors mt-4"
                      >
                        Ler notícia
                        <ArrowRight
                          size={17}
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* POSICIONAMENTO */}
        <section className="bg-black text-white py-16 md:py-20 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[auto_1fr] gap-7 items-start">
            <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center">
              <Award
                size={21}
                className="text-red-400"
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-4">
                Representando Desterro no jiu-jitsu
              </h2>

              <p className="text-zinc-400 leading-relaxed max-w-3xl">
                A participação em campeonatos permite que os
                alunos vivenciem novas experiências esportivas
                e também leva o nome do município de Desterro
                para eventos realizados em diferentes cidades
                da região.
              </p>

              <Link
                to="/galeria"
                className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-red-400 transition-colors mt-6"
              >
                Ver registros na galeria
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}