import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Ministries from './components/Ministries'
import Events from './components/Events'
import Messages from './components/Messages'
import Gallery from './components/Gallery'
import Giving from './components/Giving'
import Prayer from './components/Prayer'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Ministries />
        <Events />
        <Messages />
        <Gallery />
        <Giving />
        <Prayer />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
