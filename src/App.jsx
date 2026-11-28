import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Scene from './scene/Scene'

const App = () => (
  <>
    <Scene/>
    <main className="relative z-10 flex flex-col">
      <Navbar />
      <Hero />
      <About />
      <Footer className="relative bg-[var(--color-black)]" />
    </main>
  </>
)

export default App