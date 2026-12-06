import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ExternalLink,
  MapPin,
} from 'lucide-react'

import SEO from '../components/SEO'

const PATH = '/noticias/graduacao-jiu-jitsu-desterro-2026'

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  headline:
    'Projeto Jiu-Jitsu Desterro gradua cerca de 50 alunos em cerimônia em Desterro',
  datePublished: '2026-12-06',
  dateModified: '2026-12-06',
  image:
    'https://jiujitsudesterro.vercel.app/img/graduacoes/grad2026-graduados-kids-adultos.jpeg',
  author: {
    '@type': 'Organization',
    name: 'Projeto Jiu-Jitsu Desterro',
    url: 'https://jiujitsudesterro.vercel.app/',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Projeto Jiu-Jitsu Desterro',
    logo: {
      '@type': 'ImageObject',
      url: 'https://jiujitsudesterro.vercel.app/img/bjjlogo.png',
    },
  },
  mainEntityOfPage: `https://jiujitsudesterro.vercel.app${PATH}`,
  description:
    'Cerca de 50 alunos do Projeto Jiu-Jitsu Desterro foram graduados em cerimônia no dia 5 de dezembro de 2026, com a entrega da faixa preta ao professor Ademar.',
}

const numeros = [
  { valor: '~50', rotulo: 'Alunos graduados' },
  { valor: '~200', rotulo: 'Pessoas presentes' },
  { valor: '1', rotulo: 'Nova faixa preta' },
]

/*
 * Graduados já identificados pelo projeto.
 * A lista é parcial: para completar, basta acrescentar o
 * nome no grupo da faixa correspondente.
 */
const graduados = [
  {
    faixa: 'Faixa preta',
    cor: 'bg-black',
    nomes: ['Professor Ademar'],
  },
  {
    faixa: 'Faixa roxa',
    cor: 'bg-purple-800',
    nomes: ['Arquires Ryan', 'Inácio Teles', 'Thaissa Vitória'],
  },
  {
    faixa: 'Faixa azul',
    cor: 'bg-blue-700',
    nomes: [
      'Ediglei Laurindo',
      'Elizabete Souza',
      'Luiz Carlos',
      'Sauro Belarmino',
    ],
  },
  {
    faixa: 'Faixa verde',
    cor: 'bg-green-700',
    nomes: ['Bella', 'Bruna', 'Raphael', 'Ray', 'Victor'],
  },
  {
    faixa: 'Faixa amarela',
    cor: 'bg-yellow-400',
    nomes: ['Sophia'],
  },
]

const fotos = [
  {
    src: '/img/graduacoes/grad2026-professor-ademar-faixapreta.jpeg',
    alt: 'Professor Ademar recebe a faixa preta na graduação de 2026',
    legenda: 'Professor Ademar · faixa preta',
  },
  {
    src: '/img/graduacoes/grad2026-arquires-faixaroxa.jpeg',
    alt: 'Arquires recebe a faixa roxa na graduação de 2026',
    legenda: 'Arquires · faixa roxa',
  },
  {
    src: '/img/graduacoes/grad2026-inacio-faixaroxa.jpeg',
    alt: 'Inácio recebe a faixa roxa na graduação de 2026',
    legenda: 'Inácio · faixa roxa',
  },
  {
    src: '/img/graduacoes/grad2026-sauro-faixaazul.jpeg',
    alt: 'Sauro recebe a faixa azul na graduação de 2026',
    legenda: 'Sauro · faixa azul',
  },
  {
    src: '/img/graduacoes/grad2026-beta-faixaazul.jpeg',
    alt: 'Elizabete recebe a faixa azul na graduação de 2026',
    legenda: 'Elizabete · faixa azul',
  },
  {
    src: '/img/graduacoes/grad2026-sophia-faixaamarela.jpeg',
    alt: 'Sophia recebe a faixa amarela na graduação de 2026',
    legenda: 'Sophia · faixa amarela',
  },
]

/*
 * Matérias da imprensa sobre a graduação.
 * Para incluir outra, basta acrescentar { veiculo, url }.
 */
const referencias = [
  {
    veiculo: 'Folha Patoense',
    url: 'https://folhapatoense.com/2026/12/06/projeto-social-jiu-jitsu-realiza-primeira-graduacao-oficial-em-desterro/',
  },
  {
    veiculo: 'Portal do Curimataú',
    url: 'https://portaldocurimatau.com.br/entretenimento/projeto-social-jiu-jitsu-realiza-primeira-graduacao-oficial-em-desterro-pb/',
  },
  {
    veiculo: 'Teixeira em Foco',
    url: 'https://teixeiraemfoco.com/noticia/21095/projeto-social-jiu-jitsu-realiza-primeira-graduacao-oficial-em-desterro-pb',
  },
  {
    veiculo: 'Patos Online',
    url: 'https://patosonline.com/noticia/282779/projeto-social-jiu-jitsu-realiza-primeira-graduacao-oficial-em-desterro-pb',
  },
]

export default function NoticiaGraduacao2026() {
  return (
    <>
      <SEO
        title="Projeto Jiu-Jitsu Desterro gradua cerca de 50 alunos"
        description="Cerimônia de graduação do Projeto Jiu-Jitsu — Disciplina e Educação para a Vida reuniu cerca de 200 pessoas em Desterro (PB), com cerca de 50 alunos graduados e a entrega da faixa preta ao professor Ademar."
        path={PATH}
        image="/img/graduacoes/grad2026-graduados-kids-adultos.jpeg"
        type="article"
        schema={articleSchema}
      />

      <article className="bg-white min-h-screen">
        <header className="bg-black text-white pt-32 pb-16 md:pt-36 md:pb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/resultados"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft
                size={16}
                aria-hidden="true"
              />
              Resultados e Notícias
            </Link>

            <p className="text-red-400 text-xs font-bold uppercase tracking-[4px] mb-4">
              Graduação
            </p>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wide leading-none max-w-4xl">
              Cerca de 50 alunos recebem novas faixas em cerimônia de graduação
            </h1>

            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-7 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <CalendarDays
                  size={16}
                  aria-hidden="true"
                />
                5 de dezembro de 2026
              </span>

              <span className="inline-flex items-center gap-2">
                <MapPin
                  size={16}
                  aria-hidden="true"
                />
                Desterro · Paraíba
              </span>
            </div>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-6 py-16 md:py-20">
          <p className="text-xl md:text-2xl text-zinc-800 leading-relaxed font-medium mb-10">
            O Projeto Jiu-Jitsu — Disciplina e Educação para a
            Vida realizou sua cerimônia de graduação no sábado,
            5 de dezembro de 2026, no ginásio da Escola
            Municipal Cassimira Leite Montenegro, em Desterro.
            Cerca de 50 alunos receberam novas faixas.
          </p>

          <dl
            className="grid grid-cols-3 border-y border-zinc-200 divide-x divide-zinc-200 mb-10"
            aria-label="A graduação em números"
          >
            {numeros.map(({ valor, rotulo }) => (
              <div
                key={rotulo}
                className="flex flex-col-reverse py-6 px-4 first:pl-0 last:pr-0"
              >
                <dt className="text-xs font-bold uppercase tracking-widest text-accent mt-1">
                  {rotulo}
                </dt>

                <dd className="font-display text-6xl md:text-7xl text-black leading-none">
                  {valor}
                </dd>
              </div>
            ))}
          </dl>

          <figure className="mb-10">
            <div className="overflow-hidden rounded-xl bg-zinc-900 aspect-[4/3]">
              <img
                src="/img/graduacoes/grad2026-graduados-kids-adultos.jpeg"
                alt="Alunos graduados, crianças e adultos, reunidos com os certificados no tatame da cerimônia"
                width="1600"
                height="1200"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <figcaption className="text-xs text-zinc-500 leading-relaxed mt-3">
              Graduados das turmas infantis e adultas reunidos
              com os certificados ao fim da cerimônia.
            </figcaption>
          </figure>

          <div className="space-y-6 text-zinc-600 leading-relaxed">
            <p>
              A cerimônia reuniu cerca de 200 pessoas, entre
              familiares, amigos, atletas e apoiadores do
              projeto, que é presidido pelo professor
              faixa-preta e educador físico Ramon Cleber.
            </p>

            <p>
              As crianças receberam as faixas cinza, amarela,
              laranja e verde. Entre adolescentes e adultos,
              foram entregues as faixas azul e roxa.
            </p>

            <p>
              Um dos momentos mais marcantes foi a entrega da
              faixa preta ao professor Ademar, em reconhecimento
              à sua dedicação e trajetória no jiu-jitsu.
            </p>

            <p>
              A graduação é a primeira realizada depois da
              formalização da associação e marca um novo
              capítulo na história do projeto. A diretoria
              agradece a professores, alunos, famílias,
              parceiros e colaboradores que tornaram a
              cerimônia possível.
            </p>
          </div>

          <section
            className="mt-14"
            aria-labelledby="graduados-titulo"
          >
            <p className="text-accent font-bold uppercase tracking-[4px] text-xs mb-3">
              Novas faixas
            </p>

            <h2
              id="graduados-titulo"
              className="font-display text-4xl md:text-5xl text-black tracking-wide mb-6"
            >
              Alguns dos graduados
            </h2>

            <dl className="border-y border-zinc-200 divide-y divide-zinc-200">
              {graduados.map(({ faixa, cor, nomes }) => (
                <div
                  key={faixa}
                  className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-x-6 gap-y-2 py-5"
                >
                  <dt className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-black">
                    <span
                      className={`w-8 h-2.5 rounded-sm ring-1 ring-black/10 ${cor}`}
                      aria-hidden="true"
                    />
                    {faixa}
                  </dt>

                  <dd className="text-zinc-600 leading-relaxed">
                    {nomes.join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-xs text-zinc-500 leading-relaxed mt-4">
              Lista parcial, com os alunos já identificados
              pelo projeto.
            </p>
          </section>

          <section
            className="mt-14"
            aria-labelledby="fotos-titulo"
          >
            <p className="text-accent font-bold uppercase tracking-[4px] text-xs mb-3">
              Registros
            </p>

            <h2
              id="fotos-titulo"
              className="font-display text-4xl md:text-5xl text-black tracking-wide mb-6"
            >
              Momentos da cerimônia
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6">
              {fotos.map(({ src, alt, legenda }) => (
                <figure key={src}>
                  <div className="overflow-hidden rounded-xl bg-zinc-900 aspect-[3/4]">
                    <img
                      src={src}
                      alt={alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <figcaption className="text-xs font-bold uppercase tracking-wider text-zinc-600 mt-3">
                    {legenda}
                  </figcaption>
                </figure>
              ))}
            </div>

            <Link
              to="/galeria"
              className="inline-flex items-center gap-2 text-sm font-bold text-black hover:text-accent transition-colors mt-8"
            >
              Ver todas as fotos na galeria
              <ArrowRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </section>

          <aside
            className="mt-14 pt-8 border-t border-zinc-200"
            aria-labelledby="imprensa-titulo"
          >
            <p
              id="imprensa-titulo"
              className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3"
            >
              Na imprensa
            </p>

            <p className="text-sm text-zinc-600 leading-relaxed mb-5">
              A graduação também foi noticiada pela imprensa
              regional.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {referencias.map(({ veiculo, url }) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-black hover:text-accent transition-colors"
                  >
                    {veiculo}

                    <ExternalLink
                      size={16}
                      aria-hidden="true"
                    />

                    <span className="sr-only">
                      (abre em nova aba)
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="mt-14 bg-zinc-100 p-7 md:p-9 rounded-xl">
            <p className="text-accent font-bold uppercase tracking-[4px] text-xs mb-3">
              Conheça o projeto
            </p>

            <h2 className="font-display text-4xl text-black tracking-wide mb-3">
              Jiu-jitsu gratuito em Desterro
            </h2>

            <p className="text-zinc-600 text-sm leading-relaxed mb-6">
              O projeto mantém treinos gratuitos para crianças
              e adultos no município.
            </p>

            <Link
              to="/contato"
              className="btn-primary"
            >
              Como participar
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
