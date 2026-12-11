import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Scene from './scene/Scene'
import ScrollManager from './components/ScrollManager'
import Projects from './sections/Projects'
import PortfolioPage from './sections/PortfolioPage'
import Contact from './sections/Contact'
import PrivacyPage from './sections/PrivacyPage'

const Home = () => (
  <>
    <Scene />
    <main className="relative z-10 flex flex-col">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  </>
)

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <ScrollManager />
    <Navbar classname="relative z-50" />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/:type" element={<PortfolioPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/privacidad" element={<PrivacyPage />} />
    </Routes>
    <Footer />
  </BrowserRouter>
)

export default App