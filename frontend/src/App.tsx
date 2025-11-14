import { useEffect, useState } from "react"
import { perfis } from "./dados/perfis"
import type { Perfil } from "./tipos/perfil"

const App = () => {
  const [temaEscuro, setTemaEscuro] = useState(false)
  const [perfilAtivo, setPerfilAtivo] = useState<Perfil | null>(perfis[0] ?? null)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", temaEscuro)
  }, [temaEscuro])

  const recomendar = () => {
    if (!perfilAtivo) return
    alert(`Recomendação enviada para ${perfilAtivo.nome}.`)
  }

  const enviarMensagem = () => {
    if (!perfilAtivo) return
    alert(`Mensagem enviada para ${perfilAtivo.nome}.`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-claro to-white px-4 py-10 dark:from-base-escuro dark:to-slate-900">
      <main className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-slate-200 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-destaque">Global Solution · 2025</p>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Rede Conexões do Futuro</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Primeiro rascunho da plataforma. A ideia é evoluir passo a passo.
            </p>
          </div>

          <button
            onClick={() => setTemaEscuro((valor) => !valor)}
            className="rounded-full bg-slate-900/5 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-900/10 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/20"
          >
            {temaEscuro ? "🌙 Modo escuro" : "☀️ Modo claro"}
          </button>
        </header>

        <section className="rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-slate-200 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Protótipo inicial</p>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Profissionais simulados para testar o layout
            </h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {perfis.slice(0, 6).map((perfil) => (
              <button
                key={perfil.id}
                onClick={() => setPerfilAtivo(perfil)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                  perfilAtivo?.id === perfil.id
                    ? "border-destaque bg-destaque/10"
                    : "border-slate-200 bg-white/80 hover:border-destaque/60 dark:border-slate-800 dark:bg-slate-900/60"
                }`}
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{perfil.area}</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{perfil.nome}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{perfil.cargo}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {perfilAtivo && (
          <section className="rounded-3xl bg-white/80 p-6 shadow-md ring-1 ring-slate-200 backdrop-blur dark:bg-slate-900/70 dark:ring-slate-800">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Perfil em destaque</p>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{perfilAtivo.nome}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {perfilAtivo.cargo} · {perfilAtivo.localizacao}
            </p>
            <p className="mt-4 text-slate-600 dark:text-slate-300">{perfilAtivo.resumo}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {perfilAtivo.habilidadesTecnicas.slice(0, 4).map((habilidade) => (
                <span
                  key={habilidade}
                  className="rounded-full bg-destaque/10 px-3 py-1 text-xs font-medium text-destaque"
                >
                  {habilidade}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={recomendar}
                className="flex-1 rounded-2xl bg-destaque px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Recomendar profissional
              </button>
              <button
                onClick={enviarMensagem}
                className="flex-1 rounded-2xl border border-destaque px-4 py-2 text-sm font-semibold text-destaque transition hover:bg-destaque/10"
              >
                Enviar mensagem
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
