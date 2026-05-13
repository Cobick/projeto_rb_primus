import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL =
  'https://wa.me/5514998046163?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento.'
const INSTAGRAM_URL = 'https://www.instagram.com/rbpriimus/'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio">
          <img
            src="/logo_rb.jpg"
            alt="RB Primus"
            className="h-32 w-auto object-contain"
          />
        </a>

        {/* Ações */}
        <div className="flex items-center gap-3">
          {/* Instagram */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-gray-100 transition"
            aria-label="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1F4E9E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37a4 4 0 1 1-1.37-1.37 4 4 0 0 1 1.37 1.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          {/* Botão WhatsApp */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-[#1F4E9E] hover:bg-[#173d7a] text-white px-5 py-2.5 rounded-full font-medium transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Solicitar Orçamento</span>
          </a>
        </div>
      </div>
    </header>
  )
}