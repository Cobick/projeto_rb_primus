import {
  Camera,
  Bell,
  Lightbulb,
  ShieldAlert,
  DoorOpen,
  Snowflake,
} from 'lucide-react'

const services = [
  {
    icon: Camera,
    title: 'Câmeras de Segurança',
    description:
      'Monitoramento em alta definição para residências, comércios e empresas.',
  },
  {
    icon: Bell,
    title: 'Interfones e Vídeo Porteiros',
    description:
      'Comunicação prática e segura com controle de acesso moderno.',
  },
  {
    icon: Lightbulb,
    title: 'Iluminação',
    description:
      'Projetos e instalação de iluminação interna e externa.',
  },
  {
    icon: ShieldAlert,
    title: 'Alarmes',
    description:
      'Proteção contra invasões com sensores e centrais de alta confiabilidade.',
  },
    {
    icon: DoorOpen,
    title: 'Portões Automáticos',
    description:
        'Automatização para mais comodidade e segurança no dia a dia.',
    },
  {
    icon: Snowflake,
    title: 'Ar-Condicionado',
    description:
      'Instalação e manutenção de sistemas de climatização.',
  },
]

export function Services() {
  return (
    <section id="servicos" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-[#1F4E9E]">
            Nossos Serviços
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Soluções completas para segurança e conforto
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Tecnologia e qualidade para proteger seu patrimônio e trazer mais
            comodidade para sua casa ou empresa.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-[#1F4E9E]/10 p-4">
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