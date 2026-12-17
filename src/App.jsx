import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Networks from './components/Networks.jsx'
import Security from './components/Security.jsx'
import Dapps from './components/Dapps.jsx'
import Steps from './components/Steps.jsx'
import Faq from './components/Faq.jsx'
import Download from './components/Download.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Features />
        <Networks />
        <Security />
        <Dapps />
        <Steps />
        <Faq />
        <Download />
      </main>
      <Footer />
    </>
  )
}
