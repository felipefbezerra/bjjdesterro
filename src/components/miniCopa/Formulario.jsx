import { AlertCircle, CalendarDays, Loader2, MapPin } from 'lucide-react'

import { miniCopa } from '../../data/miniCopa'

export const inputClass =
  'w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-black placeholder:text-zinc-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:bg-zinc-100 disabled:text-zinc-500'

export function Campo({ label, htmlFor, obrigatorio, dica, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-bold uppercase tracking-widest text-zinc-700 mb-2"
      >
        {label}
        {obrigatorio && (
          <span
            className="text-accent"
            aria-hidden="true"
          >
            {' '}*
          </span>
        )}
      </label>

      {children}

      {dica && (
        <p className="text-xs text-zinc-500 mt-1.5">
          {dica}
        </p>
      )}
    </div>
  )
}

export function Bloco({ titulo, children }) {
  return (
    <fieldset className="border-t border-zinc-200 pt-8">
      <legend className="font-display text-3xl text-black tracking-wide pr-4">
        {titulo}
      </legend>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
        {children}
      </div>
    </fieldset>
  )
}

export function Alerta({ children }) {
  return (
    <p
      className="flex items-start gap-2 text-sm text-red-700 bg-red-50 rounded-lg p-3"
      role="alert"
    >
      <AlertCircle
        size={18}
        className="flex-shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <span>{children}</span>
    </p>
  )
}

export function Aviso({ children, className = '' }) {
  return (
    <div
      className={`text-sm text-zinc-600 bg-zinc-100 rounded-lg p-3 ${className}`}
    >
      {children}
    </div>
  )
}

export function InfoEvento() {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-600 mb-10">
      <span className="inline-flex items-center gap-2">
        <CalendarDays
          size={16}
          className="text-accent"
          aria-hidden="true"
        />
        {miniCopa.data}
      </span>

      <span className="inline-flex items-center gap-2">
        <MapPin
          size={16}
          className="text-accent"
          aria-hidden="true"
        />
        {miniCopa.local}
      </span>
    </div>
  )
}

/* Armadilha para robôs: invisível para pessoas, deve continuar vazia */
export function Armadilha({ value, onChange }) {
  return (
    <div
      className="hidden"
      aria-hidden="true"
    >
      <label>
        Site
        <input
          name="site"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={onChange}
        />
      </label>
    </div>
  )
}

export function Autorizacoes({ itens, dados, onChange }) {
  return (
    <fieldset className="border-t border-zinc-200 pt-8 space-y-4">
      <legend className="font-display text-3xl text-black tracking-wide pr-4">
        Autorizações
      </legend>

      {itens.map(({ name, obrigatorio, texto }) => (
        <label
          key={name}
          className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed cursor-pointer"
        >
          <input
            type="checkbox"
            name={name}
            required={obrigatorio}
            checked={dados[name]}
            onChange={onChange}
            className="mt-1 h-4 w-4 flex-shrink-0 accent-[#8b0000]"
          />
          <span>
            {texto}
            {obrigatorio ? (
              <span
                className="text-accent"
                aria-hidden="true"
              >
                {' '}*
              </span>
            ) : (
              <span className="text-zinc-400"> (opcional)</span>
            )}
          </span>
        </label>
      ))}
    </fieldset>
  )
}

export function BotaoEnviar({ enviando, disabled, children }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="btn-primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {enviando && (
        <Loader2
          size={18}
          className="animate-spin"
          aria-hidden="true"
        />
      )}
      {enviando ? 'Enviando...' : children}
    </button>
  )
}

/*
 * Envia para o Google Apps Script. text/plain evita a verificação
 * prévia (CORS), que o Apps Script não responde.
 */
export async function enviarParaPlanilha(dados) {
  const resposta = await fetch(miniCopa.urlInscricao, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(dados),
  })

  return resposta.json()
}

/* Lista pública das equipes aprovadas (sem contatos) */
export async function buscarEquipes() {
  const resposta = await fetch(`${miniCopa.urlInscricao}?acao=equipes`)
  const resultado = await resposta.json()

  if (!resultado.ok) throw new Error(resultado.erro)

  return resultado.equipes
}

/* Chaves publicadas pela organização: só nome, equipe e divisão */
export async function buscarChaves() {
  const resposta = await fetch(`${miniCopa.urlInscricao}?acao=chaves`)
  const resultado = await resposta.json()

  if (!resultado.ok) throw new Error(resultado.erro)

  return resultado
}
