import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/5514998046163?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento.'

export function CTA() {
  return (
    <section className="bg-[#1F4E9E] py-24 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Solicite seu orçamento pelo WhatsApp
        </h2>

        <p className="mt-4 text-lg text-blue-100">
          Atendimento rápido e especializado para sua residência ou empresa.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" />
          Falar no WhatsApp
        </a>
      </div>
    </section>
  )
}