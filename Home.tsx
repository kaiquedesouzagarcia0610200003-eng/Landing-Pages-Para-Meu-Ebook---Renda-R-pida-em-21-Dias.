import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  CheckSquare2,
  ChevronDown,
  MessageSquareQuote,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'

const CHECKOUT_URL = 'https://pay.cakto.com.br/uapewi2_926990'

type Deliverable = {
  icon: LucideIcon
  title: string
  description: string
}

type Testimonial = {
  name: string
  age: number
  quote: string
}

const deliverables: Deliverable[] = [
  {
    icon: BookOpenText,
    title: 'E-book Cronograma 21 Dias',
    description: 'O passo a passo estratégico detalhado de cada fase.',
  },
  {
    icon: CheckSquare2,
    title: 'Checklist de Execução',
    description: 'Tarefas diárias simples para não se perder no caminho.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Guia de Ferramentas Gratuitas',
    description: 'Como usar o Canva, WhatsApp e ChatGPT a seu favor.',
  },
  {
    icon: Sparkles,
    title: 'Bônus Mentalidade Empreendedora',
    description: 'Os 7 hábitos diários para foco e consistência.',
  },
  {
    icon: MessageSquareQuote,
    title: 'Manual de Scripts Prontos',
    description: 'Modelos de copy de 5 minutos para WhatsApp e e-mails.',
  },
]

const testimonials: Testimonial[] = [
  {
    name: 'Juliana Maria',
    age: 34,
    quote:
      'Consegui fazer meus primeiros R$ 800 na primeira semana prestando serviços simples pelo Canva. O método é muito direto ao ponto e sem enrolação.',
  },
  {
    name: 'Rodrigo Santos',
    age: 29,
    quote:
      'Achei que seria mais uma fórmula mágica, mas o cronograma semanal me deu clareza. Fiz R$ 2.400 em menos de 20 dias com afiliação estratégica.',
  },
  {
    name: 'Camila Rocha',
    age: 42,
    quote:
      'Os scripts prontos de WhatsApp me salvaram. Consegui fechar 3 contratos com empresas locais logo nos primeiros dias. Recomendo muito.',
  },
]

function CTAButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      className={`cta-pulse inline-flex items-center justify-center gap-2 rounded-full bg-[#10B981] px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_45px_-20px_rgba(16,185,129,0.75)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#059669] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669] ${className}`}
      aria-label="Ir para o checkout do Desafio Caixa Rápido 21"
    >
      <span>Quero Começar Agora</span>
      <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
    </a>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#6C757D]">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold leading-tight text-[#212529] md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-[#495057] md:text-base">{description}</p>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#212529]">
      <div className="fixed inset-x-0 top-0 z-50 border-b border-white/30 bg-[#212529]/95 px-4 py-3 text-center text-[11px] font-medium tracking-[0.08em] text-white backdrop-blur md:text-xs">
        <span className="opacity-90">
          ⚠️ OFERTA EXCLUSIVA: Vagas limitadas para o próximo grupo de desafio.
        </span>
      </div>

      <main className="pt-14">
        <section className="relative overflow-hidden">
          <div className="hero-glow absolute inset-0" aria-hidden="true" />
          <div className="mx-auto grid min-h-[calc(100vh-56px)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:px-8 lg:py-24">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DEE2E6] bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#495057] shadow-sm backdrop-blur">
                <ShieldCheck className="h-4 w-4" />
                Método prático, ético e iniciável hoje
              </div>

              <h1 className="font-display max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#212529] sm:text-5xl lg:text-6xl">
                Desafio Caixa Rápido 21: O Protocolo Secreto para Levantar até R$ 3.000 em
                21 Dias.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#495057] md:text-lg">
                O plano prático e definitivo para fazer renda extra na internet de forma
                honesta, sem precisar aparecer e começando do absoluto zero.
              </p>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <CTAButton className="group w-full sm:w-auto" />
                <a
                  href="#entregaveis"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#212529] transition hover:text-[#495057]"
                >
                  <span>Ver tudo o que vou receber</span>
                  <ChevronDown className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#DDEFE8] bg-white px-4 py-2 text-xs font-medium text-[#212529] shadow-sm">
                <span className="text-[#059669]">🔒</span>
                <span>Compra 100% Segura • 7 Dias de Garantia Incondicional</span>
              </div>
            </div>

            <aside className="relative z-10">
              <div className="hero-panel rounded-[32px] border border-[#E9ECEF] bg-white p-6 shadow-[0_30px_80px_-35px_rgba(33,37,41,0.25)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6C757D]">
                      Estrutura do desafio
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-semibold text-[#212529]">
                      Clareza para agir todos os dias
                    </h2>
                  </div>
                  <div className="rounded-full border border-[#DDEFE8] bg-[#F8FFFC] px-3 py-1 text-xs font-semibold text-[#059669]">
                    100% online
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      title: 'Dias 1 a 7',
                      text: 'Escolha rápida da oferta, organização da rotina e ativação das primeiras ferramentas gratuitas.',
                    },
                    {
                      title: 'Dias 8 a 14',
                      text: 'Execução com checklist diário, contato com clientes e primeiras oportunidades de fechamento.',
                    },
                    {
                      title: 'Dias 15 a 21',
                      text: 'Scripts prontos, consistência operacional e aceleração das ações que já deram retorno.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-3xl border border-[#F1F3F5] bg-[#FCFCFD] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C757D]">
                        {item.title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[#343A40]">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 rounded-3xl bg-[#F8F9FA] p-4 text-sm text-[#343A40] sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4">
                    <Target className="mb-3 h-5 w-5 text-[#212529]" />
                    <p className="font-semibold">Sem precisar aparecer</p>
                    <p className="mt-1 text-xs leading-6 text-[#6C757D]">
                      Estrutura pensada para quem quer começar com discrição.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-4">
                    <Quote className="mb-3 h-5 w-5 text-[#212529]" />
                    <p className="font-semibold">Comunicação pronta</p>
                    <p className="mt-1 text-xs leading-6 text-[#6C757D]">
                      Modelos de mensagens que encurtam o caminho até o primeiro cliente.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="entregaveis" className="bg-[#F8F9FA] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Conteúdo Incluído"
              title="O Que Você Vai Receber Dentro do Desafio:"
              description="Tudo foi organizado para acelerar sua execução, reduzir dúvidas e transformar intenção em ação prática já nos primeiros dias."
            />

            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {deliverables.map((item) => {
                const Icon = item.icon

                return (
                  <article
                    key={item.title}
                    className="group rounded-[28px] border border-[#E9ECEF] bg-white p-6 shadow-[0_18px_45px_-35px_rgba(33,37,41,0.3)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_65px_-35px_rgba(33,37,41,0.4)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#212529] text-white transition duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-[#212529]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#495057]">{item.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Prova Social"
              title="Resultados Reais de Quem Aceitou o Desafio"
              description="Relatos de alunos que começaram com estrutura, clareza e execução consistente, sem depender de promessas irreais."
            />

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {testimonials.map((item) => (
                <article
                  key={item.name}
                  className="rounded-[28px] border border-[#E9ECEF] bg-white p-7 shadow-[0_20px_45px_-35px_rgba(33,37,41,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-38px_rgba(33,37,41,0.36)]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F9FA] text-[#212529]">
                    <Quote className="h-5 w-5" />
                  </div>
                  <p className="text-sm leading-8 text-[#343A40]">"{item.quote}"</p>
                  <div className="mt-6 border-t border-[#F1F3F5] pt-5">
                    <p className="font-display text-lg font-semibold text-[#212529]">
                      {item.name}, {item.age} anos
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[36px] border border-[#DDEFE8] bg-[linear-gradient(180deg,#F7FCF9_0%,#F8F9FA_100%)] px-6 py-10 shadow-[0_30px_80px_-45px_rgba(33,37,41,0.35)] sm:px-10 sm:py-14">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#10B981]" aria-hidden="true" />

              <div className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#059669]">
                  Aproveite o Desconto de Lançamento (Restam Poucas Unidades)
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold text-[#212529] sm:text-4xl">
                  Entre no desafio hoje e tenha acesso imediato ao protocolo completo.
                </h2>

                <div className="mt-10 rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-sm backdrop-blur sm:p-8">
                  <p className="text-sm text-[#6C757D]">
                    <span className="font-medium">Preço Original:</span>{' '}
                    <span className="line-through">De R$ 389</span>
                  </p>
                  <p className="mt-4 font-display text-5xl font-semibold tracking-[-0.05em] text-[#10B981] sm:text-7xl">
                    R$ 37
                  </p>
                  <p className="mt-3 text-sm font-medium text-[#495057]">Ou em até 4x no cartão</p>

                  <div className="mt-8">
                    <CTAButton className="group w-full sm:w-auto" />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#495057]">
                    <span>Acesso imediato</span>
                    <span className="text-[#ADB5BD]">•</span>
                    <span>Pagamento seguro</span>
                    <span className="text-[#ADB5BD]">•</span>
                    <span>Garantia de 7 dias</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E9ECEF] bg-white px-5 py-10 text-center sm:px-6 lg:px-8">
        <p className="text-sm text-[#495057]">© 2026 Todos os direitos reservados.</p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm text-[#495057]">
          <a href="/" className="transition hover:text-[#212529]">
            Termos de Uso
          </a>
          <span className="text-[#ADB5BD]">|</span>
          <a href="/" className="transition hover:text-[#212529]">
            Políticas de Privacidade
          </a>
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-xs leading-6 text-[#6C757D]">
          Avisos legais: Os resultados financeiros podem variar de pessoa para pessoa. A
          execução consistente do método é de total responsabilidade do aluno.
        </p>
      </footer>
    </div>
  )
}
