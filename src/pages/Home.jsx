import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react'

import SEO from '../components/SEO'
import agenda from '../data/agenda.json'
import { contact } from '../data/contacts'
import { resultados } from '../data/resultados'

const stats = [
  {
    value: '2013',
    label: 'Ano de fundação',
  },
  {
    value: '7+',
    label: 'Idade mínima',
  },
  {
    value: '4 dias',
    label: 'De treino por semana',
  },
  {
    value: '16',
    label: 'Medalhas na Copa Sertão',
  },
]

const highlightIds = ['paraibano-2026-ramon', 'open-itapetim-2026']

const otherResults = resultados.filter((item) =>
  highlightIds.includes(item.id),
)

const galleryPreview = [
  {
    src: '/img/treinos/treinokids1.jpeg',
    alt: 'Treino da turma infantil',
  },
  {
    src: '/img/treinos/equipefeminina.jpeg',
    alt: 'Equipe feminina de jiu-jitsu',
  },
  {
    src: '/img/graduacoes/graduacao2025.jpeg',
    alt: 'Graduação de dezembro de 2025',
  },
  {
    src: '/img/campeonatos/bellaebruna.jpg',
    alt: 'Bruna e Isabela, medalhistas de ouro na Copa Sertão',
  },
  {
    src: '/img/visitas/visitanovageracao.jpeg',
    alt: 'Dia de visita da equipe Nova Geração',
  },
  {
    src: '/img/treinos/treinogeral.jpeg',
    alt: 'Treino geral do projeto',
  },
]

const audiences = [
  {
    title: 'Crianças',
    text: 'Turma infantil para crianças a partir de 7 anos.',
  },
  {
    title: 'Adultos',
    text: 'Treinos regulares para adultos, inclusive iniciantes.',
  },
  {
    title: 'Iniciantes',
    text: 'Não é necessário ter experiência anterior ou kimono na primeira aula.',
  },
]

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Associação Jiu-Jitsu - Disciplina e Educação para a Vida',
  alternateName: 'Projeto Jiu-Jitsu Desterro',
  url: 'https://jiujitsudesterro.vercel.app/',
  logo: 'https://jiujitsudesterro.vercel.app/img/bjjlogo.png',
  description:
    'Projeto social de jiu-jitsu em Desterro, Paraíba, com atividades gratuitas para crianças e adultos.',
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: contact.address.street,
    addressLocality: contact.address.city,
    addressRegion: contact.address.state,
    addressCountry: 'BR',
  },
  sameAs: [contact.instagram.url],
}

function getTodayTrainings() {
  const days = [
    'Domingo',
    'Segunda',
    'Terça',
    'Quarta',
    'Quinta',
    'Sexta',
    'Sábado',
  ]

  const today = days[new Date().getDay()]

  return agenda.find((day) => day.dia === today) || null
}

function PhotoCarousel({ photos }) {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateButtons = () => {
    const track = trackRef.current
    if (!track) return

    setCanPrev(track.scrollLeft > 4)
    setCanNext(
      track.scrollLeft + track.clientWidth <
        track.scrollWidth - 4,
    )
  }

  useEffect(() => {
    updateButtons()
    window.addEventListener('resize', updateButtons)

    return () =>
      window.removeEventListener('resize', updateButtons)
  }, [])

  const scroll = (direction) => {
    const track = trackRef.current
    if (!track) return

    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: 'smooth',
    })
  }

  const buttonClass =
    'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/90 text-black shadow-md flex items-center justify-center hover:bg-white transition disabled:opacity-0 disabled:pointer-events-none'

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Fotos do projeto"
    >
      <div
        ref={trackRef}
        onScroll={updateButtons}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo) => (
          <Link
            key={photo.src}
            to="/galeria"
            className="snap-start shrink-0 basis-[80%] sm:basis-[calc(50%-6px)] lg:basis-[calc(33.333%-8px)] aspect-[4/3] overflow-hidden rounded-lg bg-zinc-200"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scroll(-1)}
        disabled={!canPrev}
        aria-label="Fotos anteriores"
        className={`${buttonClass} left-3`}
      >
        <ChevronLeft
          size={22}
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onClick={() => scroll(1)}
        disabled={!canNext}
        aria-label="Próximas fotos"
        className={`${buttonClass} right-3`}
      >
        <ChevronRight
          size={22}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}

export default function Home() {
  const today = getTodayTrainings()

  return (
    <>
      <SEO
        title="Jiu-Jitsu Gratuito em Desterro (PB) | Projeto Social"
        description="Aulas gratuitas de jiu-jitsu em Desterro, Paraíba, para crianças a partir de 7 anos e adultos. Conheça o Projeto Jiu-Jitsu — Disciplina e Educação para a Vida."
        path="/"
        image="/img/treinos/equipegeral.jpeg"
        schema={organizationSchema}
      />

      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center md:items-end overflow-hidden bg-black text-white">
        {/* Celular: equipebjj.jpeg (mais fechada) · Computador: equipebjj2.jpeg (mais aberta) */}
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/img/membros/equipebjj2-1920.jpg"
          />

          <img
            src="/img/membros/equipebjj-1920.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="absolute inset-x-0 top-20 bottom-0 w-full h-[calc(100%-5rem)] object-cover object-[53%_0%] md:object-[50%_35%]"
          />
        </picture>

        {/* Escurece a foto inteira (celular e computador) */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />

        {/* Computador: escurece só embaixo, onde fica o texto, e deixa os rostos claros */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black from-5% via-black/75 via-35% to-transparent to-70%" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-28 md:pt-0 md:pb-32">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="font-display text-6xl sm:text-7xl md:text-6xl lg:text-7xl leading-[0.9] tracking-wide mb-7 md:mb-4">
              Jiu-Jitsu gratuito
              <span className="block md:inline text-red-500">
                {' '}em Desterro
              </span>
            </h1>

            <p className="text-zinc-200 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-9 md:mb-7">
              Para crianças a partir de 7 anos e adultos,
              inclusive quem nunca treinou. Um projeto social
              no Sertão da Paraíba, sem mensalidade.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contato"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                Quero conhecer o projeto
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/agenda"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-white/40 text-white font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
              >
                <CalendarDays
                  size={17}
                  aria-hidden="true"
                />
                Ver treinos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DADOS PRINCIPAIS */}
      {/* Cartão branco que sobe por cima da borda de baixo da foto do topo */}
      <section
        className="bg-white px-6"
        aria-label="Informações principais do projeto"
      >
        <div className="relative z-20 -mt-16 max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 bg-white rounded-xl shadow-2xl shadow-black/20 border-t-4 border-accent overflow-hidden">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`px-5 py-6 md:px-8 md:py-8 text-center ${
                index % 2 === 0 ? 'border-r' : ''
              } ${index < 2 ? 'border-b lg:border-b-0' : ''} ${
                index === 1 ? 'lg:border-r' : ''
              } border-zinc-200`}
            >
              <p className="font-display text-4xl md:text-5xl text-black tracking-wide leading-none">
                {item.value}
              </p>

              <p className="text-zinc-500 text-[11px] md:text-xs uppercase tracking-widest font-bold mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* O PROJETO */}
      <section className="bg-white py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <p className="text-accent font-bold uppercase tracking-[4px] text-xs mb-3">
              O Projeto
            </p>

            <h2 className="font-display text-5xl md:text-6xl text-black tracking-wide leading-none mb-6">
              Jiu-jitsu como esporte,
              <br />
              educação e comunidade
            </h2>

            <div className="w-12 h-1 bg-accent mb-7" />

            <p className="text-zinc-600 leading-relaxed mb-5">
              O <strong>Projeto Jiu-Jitsu — Disciplina e
              Educação para a Vida</strong> desenvolve
              atividades em Desterro desde 2013, oferecendo
              treinos gratuitos para a comunidade.
            </p>

            <p className="text-zinc-600 leading-relaxed mb-8">
              Crianças, jovens e adultos encontram no tatame
              um ambiente de aprendizado esportivo, convivência
              e responsabilidade, com acompanhamento do
              professor Ramon Cleber.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/sobre"
                className="btn-primary"
              >
                Conhecer nossa história
              </Link>

              <Link
                to="/professor"
                className="inline-flex items-center px-6 py-3 font-bold text-sm text-black hover:text-accent transition-colors"
              >
                Conhecer o professor
                <ArrowRight
                  size={17}
                  className="ml-2"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Moldura inspirada na faixa-preta: borda preta com a ponteira vermelha */}
          <figure className="relative max-w-md mx-auto lg:ml-auto bg-black p-3 pb-0 rounded-xl shadow-xl">
            <div className="rounded-lg overflow-hidden bg-zinc-900">
              <img
                src="/img/membros/professorramon.jpeg"
                alt="Professor Ramon Cleber, fundador e professor do Projeto Jiu-Jitsu Desterro"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>

            <figcaption className="px-2 pt-4 pb-7">
              <p className="font-display text-3xl text-white tracking-wider leading-none">
                Ramon Cleber
              </p>

              <p className="text-red-400 text-xs font-bold uppercase tracking-widest mt-2">
                Professor · Faixa-preta · Fundador
              </p>
            </figcaption>

            <span
              className="absolute bottom-0 right-8 w-24 h-3 bg-red-600"
              aria-hidden="true"
            />
          </figure>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="bg-zinc-100 py-20 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-accent font-bold uppercase tracking-[4px] text-xs mb-3">
              Quem pode participar
            </p>

            <h2 className="font-display text-5xl md:text-6xl text-black tracking-wide">
              O tatame está aberto
            </h2>

            <p className="text-zinc-600 mt-4 leading-relaxed">
              Não é preciso já praticar jiu-jitsu para conhecer
              o projeto. Quem está começando também é
              bem-vindo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-zinc-300">
            {audiences.map((item, index) => (
              <article
                key={item.title}
                className={`py-8 md:px-8 ${
                  index !== audiences.length - 1
                    ? 'border-b md:border-b-0 md:border-r border-zinc-300'
                    : ''
                }`}
              >
                <span className="text-accent font-display text-3xl">
                  0{index + 1}
                </span>

                <h3 className="font-display text-3xl text-black tracking-wide mt-3 mb-3">
                  {item.title}
                </h3>

                <p className="text-zinc-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TREINOS DO DIA */}
      <section className="bg-black text-white py-20 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-red-400 font-bold uppercase tracking-[4px] text-xs mb-3">
                Horários
              </p>

              <h2 className="font-display text-5xl md:text-6xl tracking-wide">
                Treinos de hoje
              </h2>
            </div>

            <Link
              to="/agenda"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white hover:text-red-400 transition-colors"
            >
              Ver todos os horários
              <ArrowRight
                size={17}
                aria-hidden="true"
              />
            </Link>
          </div>

          {today ? (
            <div className="max-w-3xl border-t border-zinc-700">
              <div className="py-4 border-b border-zinc-800">
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
                  Hoje · {today.dia}
                </p>
              </div>

              {today.treinos.map((training, index) => (
                <div
                  key={`${training.horario}-${training.categoria}`}
                  className={`py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    index !== today.treinos.length - 1
                      ? 'border-b border-zinc-800'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Clock
                      size={22}
                      className="text-red-400 mt-1 flex-shrink-0"
                      aria-hidden="true"
                    />

                    <div>
                      <p className="font-display text-3xl tracking-wide">
                        {training.horario}
                      </p>

                      <p className="text-zinc-400 text-sm mt-1">
                        {training.categoria}
                      </p>
                    </div>
                  </div>

                  <span
                    className={
                      training.tipo === 'Kimono'
                        ? 'tag-kimono'
                        : 'tag-nogi'
                    }
                  >
                    {training.tipo}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl border-y border-zinc-800 py-8">
              <p className="text-white font-semibold">
                Hoje não há treino regular programado.
              </p>

              <p className="text-zinc-500 text-sm mt-2">
                Consulte a agenda completa para ver o próximo
                horário.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CONQUISTAS */}
      <section className="bg-white py-14 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-6">
            <h2 className="font-display text-4xl md:text-5xl text-black tracking-wide">
              Resultados
            </h2>

            <Link
              to="/resultados"
              className="inline-flex items-center gap-2 text-sm font-bold text-black hover:text-accent transition-colors"
            >
              Ver todos
              <ArrowRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </div>

          <Link
            to="/noticias/copa-sertao-jiu-jitsu-patos-2026"
            className="group grid grid-cols-1 lg:grid-cols-[3fr_2fr] bg-black text-white rounded-xl overflow-hidden"
          >
            <div className="h-56 lg:h-72 overflow-hidden">
              <img
                src="/img/campeonatos/equipemedalhista-1600.jpg"
                alt="Equipe do projeto com os 16 medalhistas da Copa Sertão 2026"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-center">
              <p className="text-zinc-400 text-sm">
                Copa Sertão de Jiu-Jitsu · Patos, PB · 2026
              </p>

              <h3 className="font-display text-4xl md:text-5xl tracking-wide leading-none mt-2">
                16 medalhas
              </h3>

              <p className="mt-4 flex gap-5 text-sm text-zinc-300">
                <span>
                  <strong className="text-white text-lg">11</strong>{' '}
                  ouros
                </span>
                <span>
                  <strong className="text-white text-lg">4</strong>{' '}
                  pratas
                </span>
                <span>
                  <strong className="text-white text-lg">1</strong>{' '}
                  bronze
                </span>
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-red-400 group-hover:text-white transition-colors">
                Ler a notícia completa
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {otherResults.map((item) => (
              <article
                key={item.id}
                className="flex gap-4 items-center"
              >
                <img
                  src={item.imagem}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />

                <div>
                  <p className="text-xs text-zinc-500">
                    {item.local} · {item.ano}
                  </p>

                  <h3 className="font-bold text-black mt-1">
                    {item.titulo}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FOTOS */}
      <section className="bg-zinc-100 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-6">
            <h2 className="font-display text-4xl md:text-5xl text-black tracking-wide">
              No tatame
            </h2>

            <Link
              to="/galeria"
              className="inline-flex items-center gap-2 text-sm font-bold text-black hover:text-accent transition-colors"
            >
              Abrir a galeria
              <ArrowRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </div>

          <PhotoCarousel photos={galleryPreview} />
        </div>
      </section>

      {/* LOCALIZAÇÃO + CTA */}
      <section className="bg-zinc-950 text-white py-20 md:py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-red-400 font-bold uppercase tracking-[4px] text-xs mb-3">
              Faça uma visita
            </p>

            <h2 className="font-display text-5xl md:text-7xl tracking-wide leading-none mb-5">
              Conheça o projeto
              <br />
              de perto
            </h2>

            <p className="text-zinc-400 leading-relaxed max-w-2xl">
              Você pode assistir a um treino, conhecer o
              professor e tirar suas dúvidas antes de começar.
              O primeiro contato pode ser feito diretamente
              pelo WhatsApp.
            </p>

            <p className="mt-6 inline-flex items-start gap-3 text-sm text-zinc-300">
              <MapPin
                size={19}
                className="text-red-400 flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
              {contact.address.full}
            </p>
          </div>

          <div className="lg:min-w-[260px]">
            <Link
              to="/contato"
              className="btn-primary block text-center"
            >
              Quero participar
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}