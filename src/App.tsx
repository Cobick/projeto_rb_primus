import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Differentials } from './components/Differentials'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <Differentials />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App