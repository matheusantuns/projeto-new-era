import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Collections from './components/Collections'
import About from './components/About'
import Contact from './components/Contact'
import Product3D from './components/Product3D'
import Loading from './components/Loading'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-newera-black text-newera-white">
      <Navbar />
      <Hero />
      <Products />
      <Product3D />
      <Collections />
      <About />
      <Contact />
    </div>
  )
}

export default App