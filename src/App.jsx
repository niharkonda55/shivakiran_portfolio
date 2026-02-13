import { Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Research from './pages/Research'
import Ecosystem from './pages/Ecosystem'
import Associations from './pages/Associations'
import Contact from './pages/Contact'
import Work from './pages/Work'

const Layout = () => (
  <div className="min-h-screen flex flex-col text-charcoal font-body antialiased selection:bg-gold selection:text-white">
    <Navbar />
    <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Outlet />
      </div>
    </main>
    <Footer />
  </div>
)

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="research" element={<Research />} />
        {/* <Route path="ecosystem" element={<Ecosystem />} /> */}
        <Route path="associations" element={<Associations />} />
        <Route path="contact" element={<Contact />} />
        {/* <Route path="work" element={<Work />} /> */}
      </Route>
    </Routes>
  )
}

export default App
