const INSTAGRAM_URL = 'https://www.instagram.com/rbpriimus/'

export function Footer() {
  return (
    <footer className="bg-[#0F2F63] py-10 text-white">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <img
          src="/logo_rb.jpg"
          alt="RB Primus"
          className="mx-auto h-16 w-auto rounded-lg bg-white p-2"
        />

        <p className="mt-4 text-sm text-blue-100">
          Segurança eletrônica, automação e climatização.
        </p>

        <p className="mt-4 text-sm text-blue-100">
          Atendimento: Seg. a Sex. • 08h30 às 17h30
        </p>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-blue-100 transition hover:text-white"
        >
          @rbpriimus
 
        </a>

        <p className="mt-6 text-xs text-blue-200">
          © {new Date().getFullYear()} RB Primus. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}