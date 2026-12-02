import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CalendlyButton } from '@/components/CalendlyButton'
import { OmegaLogo } from '@/pages/OmegaLanding'
import { DEMO_APP_URL } from '@/pages/omegaDemoApp'

type Lang = 'es' | 'en' | 'pt'
type Login = { role: string; email: string; password: string }

const T: Record<Lang, {
  badge: string; title: string; body: string; start: string; loginsTitle: string; logins: Login[]; loginsNote: string
  tryTitle: string; tries: string[]; aiNote: string; call: string; newTab: string; back: string; guided: string
  live: string; loadNote: string; phoneNote: string
}> = {
  es: {
    badge: 'Demo en vivo',
    title: 'Usa Omega como si fuera tu clínica',
    body: 'Es la app real, con una clínica ficticia (Latveria Bariatría) y pacientes ficticios, funcionando dentro de tu navegador. Agenda, edita y prueba lo que quieras: nadie más lo ve, y al recargar la página vuelve a empezar. La clínica de ejemplo es de metabolismo; la tuya se configura para tu especialidad.',
    start: 'Abrir la demo',
    loginsTitle: 'Accesos',
    logins: [
      { role: 'Doctor (administrador)', email: 'victor@latveria.mx', password: 'doom1234' },
      { role: 'Recepción', email: 'recepcion@latveria.mx', password: 'latveria' },
      { role: 'Agencia de marketing (solo lectura)', email: 'marketing@latveria.mx', password: 'marketing' },
    ],
    loginsNote: 'El acceso del doctor ya viene escrito: solo da clic en "Entrar".',
    tryTitle: 'Qué probar',
    tries: [
      'Abre a un paciente y genera su resumen clínico con IA.',
      'En WhatsApp, envía las confirmaciones de mañana y mira cómo contesta un paciente.',
      'En Leads, revisa cómo el bot atiende a los prospectos de los anuncios.',
      'En Reportes, ve el embudo de leads, la retención y las finanzas.',
    ],
    aiNote: 'En esta demo la IA usa respuestas de ejemplo y nada sale a WhatsApp ni a Google. En tu clínica funciona con tus datos reales.',
    call: 'Agendar llamada',
    newTab: 'Abrir en otra pestaña',
    back: 'Volver a Omega',
    guided: 'Ver la demo guiada',
    live: 'Demo en vivo · datos ficticios',
    loadNote: 'La primera vez tarda unos segundos en abrir.',
    phoneNote: 'Funciona en el celular, pero se aprovecha mejor en una computadora.',
  },
  en: {
    badge: 'Live demo',
    title: 'Use Omega as if it were your clinic',
    body: "It's the real app, with a fictional clinic (Latveria Bariatría) and fictional patients, running inside your browser. Book, edit and try anything you like: nobody else sees it, and reloading the page starts it over. The sample clinic is a metabolic one; yours is set up for your specialty.",
    start: 'Open the demo',
    loginsTitle: 'Logins',
    logins: [
      { role: 'Doctor (admin)', email: 'victor@latveria.mx', password: 'doom1234' },
      { role: 'Front desk', email: 'recepcion@latveria.mx', password: 'latveria' },
      { role: 'Marketing agency (read-only)', email: 'marketing@latveria.mx', password: 'marketing' },
    ],
    loginsNote: 'The doctor login is already filled in: just click "Entrar".',
    tryTitle: 'What to try',
    tries: [
      "Open a patient and generate their AI clinical summary.",
      "In WhatsApp, send tomorrow's confirmations and watch a patient reply.",
      'In Leads, see how the bot handles people writing in from ads.',
      'In Reportes, see the leads funnel, retention and finances.',
    ],
    aiNote: 'In this demo the AI uses sample answers and nothing goes out to WhatsApp or Google. In your clinic it works with your real data.',
    call: 'Book a call',
    newTab: 'Open in a new tab',
    back: 'Back to Omega',
    guided: 'See the guided demo',
    live: 'Live demo · fictional data',
    loadNote: 'The first time, it takes a few seconds to open.',
    phoneNote: 'It works on a phone, but a computer shows it best.',
  },
  pt: {
    badge: 'Demo ao vivo',
    title: 'Use o Omega como se fosse a sua clínica',
    body: 'É o app real, com uma clínica fictícia (Latveria Bariatría) e pacientes fictícios, funcionando dentro do seu navegador. Agende, edite e teste o que quiser: ninguém mais vê, e ao recarregar a página ela recomeça. A clínica de exemplo é de metabolismo; a sua é configurada para a sua especialidade.',
    start: 'Abrir a demo',
    loginsTitle: 'Acessos',
    logins: [
      { role: 'Médico (administrador)', email: 'victor@latveria.mx', password: 'doom1234' },
      { role: 'Recepção', email: 'recepcion@latveria.mx', password: 'latveria' },
      { role: 'Agência de marketing (somente leitura)', email: 'marketing@latveria.mx', password: 'marketing' },
    ],
    loginsNote: 'O acesso do médico já vem preenchido: é só clicar em "Entrar".',
    tryTitle: 'O que testar',
    tries: [
      'Abra um paciente e gere o resumo clínico com IA.',
      'No WhatsApp, envie as confirmações de amanhã e veja um paciente responder.',
      'Em Leads, veja como o bot atende quem escreve pelos anúncios.',
      'Em Reportes, veja o funil de leads, a retenção e as finanças.',
    ],
    aiNote: 'Nesta demo a IA usa respostas de exemplo e nada é enviado ao WhatsApp nem ao Google. Na sua clínica funciona com os seus dados reais.',
    call: 'Agendar conversa',
    newTab: 'Abrir em outra aba',
    back: 'Voltar ao Omega',
    guided: 'Ver a demo guiada',
    live: 'Demo ao vivo · dados fictícios',
    loadNote: 'Na primeira vez, leva alguns segundos para abrir.',
    phoneNote: 'Funciona no celular, mas aproveita-se melhor num computador.',
  },
}

const isLang = (v: string | null): v is Lang => v === 'es' || v === 'en' || v === 'pt'

// The real app inside the site. Nothing loads until "Abrir la demo": the app
// downloads a few MB and builds its clinic in the visitor's browser, so
// crawlers and quick visits skip that.
export function OmegaLiveDemo() {
  const [params] = useSearchParams()
  const [lang, setLang] = useState<Lang>('es')
  const [open, setOpen] = useState(false)
  useEffect(() => { const l = params.get('lang'); if (isLang(l)) setLang(l) }, [params])
  const t = T[lang]

  if (open) {
    return (
      <div className="fixed inset-0 flex flex-col bg-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <header className="h-14 shrink-0 border-b border-[#e8f0ef] flex items-center justify-between gap-3 px-3 sm:px-5">
          <div className="flex items-center gap-3 min-w-0">
            <Link to={`/omega?lang=${lang}`} aria-label={t.back}><OmegaLogo /></Link>
            <span className="hidden sm:inline text-xs font-medium text-[#1ab89a] bg-[#f0faf7] px-2.5 py-1 rounded-full truncate">{t.live}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a href={DEMO_APP_URL} target="_blank" rel="noopener" className="hidden md:inline text-[13px] text-[#5a7a76] hover:text-[#0e1c1a] px-3 py-2">
              {t.newTab}
            </a>
            <CalendlyButton className="bg-[#1ab89a] text-white text-[13px] font-semibold px-4 py-2 rounded-full hover:bg-[#13a389] transition-colors">
              {t.call}
            </CalendlyButton>
          </div>
        </header>
        <iframe
          src={DEMO_APP_URL}
          title="Omega · demo"
          className="flex-1 w-full border-0"
          allow="microphone; clipboard-read; clipboard-write"
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-[#0e1c1a]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <nav className="border-b border-[#e8f0ef]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to={`/omega?lang=${lang}`}><OmegaLogo /></Link>
          <div className="flex items-center border border-[#e8f0ef] rounded-full overflow-hidden text-xs font-semibold">
            {(['es', 'en', 'pt'] as const).map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`px-2.5 py-1.5 transition-colors ${lang === code ? 'bg-[#0e1c1a] text-white' : 'text-[#8aada9] hover:text-[#0e1c1a]'}`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#f0faf7] text-[#1ab89a] text-xs font-medium px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1ab89a]" />
              {t.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight mb-5">{t.title}</h1>
            <p className="text-[#5a7a76] text-lg leading-relaxed mb-8 font-light">{t.body}</p>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <button onClick={() => setOpen(true)} className="bg-[#1ab89a] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#13a389] transition-colors">
                {t.start}
              </button>
              <CalendlyButton className="border border-[#d0e8e4] px-7 py-3.5 rounded-full font-medium text-sm hover:border-[#1ab89a] hover:text-[#1ab89a] transition-colors">{t.call}</CalendlyButton>
            </div>
            <p className="text-xs text-[#8aada9]">{t.loadNote} <span className="md:hidden">{t.phoneNote}</span></p>
            <p className="text-sm text-[#5a7a76] mt-8 leading-relaxed">{t.aiNote}</p>
            <Link to={`/omega/demo?lang=${lang}`} className="inline-block text-sm text-[#1ab89a] font-medium mt-4 hover:underline underline-offset-2">{t.guided} →</Link>
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl border border-[#e8f0ef] p-5 sm:p-6">
              <h2 className="text-sm font-bold mb-3">{t.loginsTitle}</h2>
              <ul className="space-y-3">
                {t.logins.map((l) => (
                  <li key={l.email} className="text-sm">
                    <p className="text-[#5a7a76] text-xs mb-0.5">{l.role}</p>
                    <p className="font-mono text-[13px]">{l.email} · {l.password}</p>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#8aada9] mt-4">{t.loginsNote}</p>
            </section>
            <section className="rounded-2xl border border-[#e8f0ef] p-5 sm:p-6">
              <h2 className="text-sm font-bold mb-3">{t.tryTitle}</h2>
              <ol className="space-y-2 text-sm text-[#0e1c1a] list-decimal pl-5">
                {t.tries.map((x) => <li key={x}>{x}</li>)}
              </ol>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
