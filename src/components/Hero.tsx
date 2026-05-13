import { Shield, Camera, Snowflake, ArrowRight } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/5514998046163?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento.'

const highlights = [
  {
    icon: Camera,
    label: 'Câmeras e Alarmes',
  },
  {
    icon: Shield,
    label: 'Portões e Interfones',
  },
  {
    icon: Snowflake,
    label: 'Ar-Condicionado',
  },
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#0F2F63] via-[#1F4E9E] to-[#2D6CC0] text-white"
    >
      {/* Efeito de luz ao fundo */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
            Tecnologia, segurança e conforto
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Soluções completas para sua casa e empresa.
          </h1>

          <p className="mt-6 text-lg text-blue-100 leading-relaxed sm:text-xl">
            Instalação de câmeras de segurança, alarmes, vídeo porteiros,
            portões automáticos, iluminação e ar-condicionado.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 font-semibold text-white shadow-lg hover:scale-105 transition"
            >
              Solicitar Orçamento
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur hover:bg-white/20 transition"
            >
              Conheça os Serviços
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"
              >
                <Icon className="mb-3 h-6 w-6" />
                <p className="text-sm font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}