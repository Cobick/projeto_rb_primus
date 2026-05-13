import {
  BadgeCheck,
  Wrench,
  Shield,
  Headphones,
} from 'lucide-react'

const differentials = [
  {
    icon: BadgeCheck,
    title: 'Qualidade Garantida',
    description:
      'Trabalhamos com equipamentos confiáveis e instalação profissional.',
  },
  {
    icon: Wrench,
    title: 'Instalação Especializada',
    description:
      'Equipe técnica qualificada para executar cada projeto com excelência.',
  },
  {
    icon: Shield,
    title: 'Segurança e Confiança',
    description:
      'Soluções pensadas para proteger o que é mais importante para você.',
  },
  {
    icon: Headphones,
    title: 'Suporte Técnico',
    description:
      'Atendimento rápido e suporte sempre que você precisar.',
  },
]

export function Differentials() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-[#1F4E9E]">
            Por que escolher a RB Primus?
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Experiência, tecnologia e compromisso com a qualidade
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Oferecemos soluções completas com foco em segurança, conforto e
            excelência no atendimento.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-3xl bg-gray-50 p-8 text-center shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto mb-6 inline-flex rounded-2xl bg-[#1F4E9E]/10 p-4">
                <Icon className="h-7 w-7 text-[#1F4E9E]" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900">
                {title}
              </h3>

              <p className="mt-3 leading-relaxed text-gray-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}