/*
 * Imagem de um resultado ou notícia. Sem `src`, mostra a logo
 * do projeto sobre fundo preto.
 */
export default function ResultadoImagem({ src, alt, className = '' }) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-black ${className}`}
      >
        <img
          src="/img/bjjlogo.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-3/5 w-auto opacity-80"
        />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`object-cover ${className}`}
    />
  )
}
