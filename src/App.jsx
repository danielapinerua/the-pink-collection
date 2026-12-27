import { Routes, Route } from 'react-router'
import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<h1>Catálogo</h1>} />
        <Route path="/carrito" element={<h1>Carrito</h1>} />
      </Routes>

      <Footer />
    </>
  )
}

export default App