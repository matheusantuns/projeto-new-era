import { useState, useEffect } from 'react'
import boneImage from '../assets/bone.jpg'
import '../../src/Hero.css'

function Hero() {
  const [currentText, setCurrentText] = useState(0)

  const texts = [
    "STREETWEAR REDEFINIDO",
    "ACABAMENTO PREMIUM", 
    "CULTURA URBANA",
    "EDIÇÕES LIMITADAS"
  ]

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)

    return () => clearInterval(textInterval)
  }, [])

  // Funções para os botões
  const handleExploreCollection = () => {
    // Rolar até a seção de coleções ou navegar para a página
    const collectionsSection = document.getElementById('collections')
    if (collectionsSection) {
      collectionsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleViewLookbook = () => {
    // Abrir lookbook em modal ou nova página
    console.log('Abrindo Lookbook...')
    alert('Lookbook será aberto em breve!')
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-newera-black">
      {/* Imagem de Fundo do Assets */}
      <div className="absolute inset-0 z-0">
        <img
          src={boneImage}
          alt="Moda Streetwear"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay com gradiente nas cores da marca */}
        <div className="absolute inset-0 bg-gradient-to-br from-newera-black/90 via-newera-red/20 to-newera-black/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-newera-black via-transparent to-newera-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-newera-black/80 via-transparent to-newera-black/80"></div>
      </div>

      {/* Conteúdo Principal */}
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Logo */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-14 h-14 bg-gradient-to-br from-newera-red to-red-700 rounded-full flex items-center justify-center shadow-2xl">
              <span className="font-black text-white text-xl">NE</span>
            </div>
            <span className="text-4xl font-black text-white tracking-tight">NEWERA</span>
          </div>
        </div>

        {/* Heading Principal */}
        <h1 className="text-7xl lg:text-8xl font-black mb-6">
          <span className="gradient-text">NEW</span>
          <span className="text-white">ERA</span>
        </h1>

        {/* Texto Rotativo */}
        <div className="h-20 mb-12 overflow-hidden">
          <div>
            <p className="text-2xl lg:text-3xl text-gray-200 font-light tracking-wide">
              {texts[currentText]}
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={handleExploreCollection}
            className="group bg-newera-red text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            <span className="flex items-center">
              EXPLORAR COLEÇÃO
              <i className="fas fa-arrow-right ml-3 group-hover:translate-x-1 transition-transform"></i>
            </span>
          </button>
          
          <button 
            onClick={handleViewLookbook}
            className="group border-2 border-white text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-newera-black transition-all duration-300 transform hover:scale-105"
          >
            <span className="flex items-center">
              VER LOOKBOOK
              <i className="fas fa-play ml-3 group-hover:scale-110 transition-transform"></i>
            </span>
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-3xl mx-auto">
          {[
            { icon: 'fas fa-shipping-fast', text: 'Entrega Rápida' },
            { icon: 'fas fa-gem', text: 'Qualidade Premium' },
            { icon: 'fas fa-star', text: 'Designs Exclusivos' },
            { icon: 'fas fa-globe', text: 'Entrega Mundial' }
          ].map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="text-2xl text-newera-red mb-2 group-hover:scale-110 transition-transform duration-300">
                <i className={feature.icon}></i>
              </div>
              <p className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bolhas menores e se mexendo */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {/* Bolhas pequenas */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`small-${i}`}
            className="absolute rounded-full animate-float-minimal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${8 + Math.random() * 12}px`,
              height: `${8 + Math.random() * 12}px`,
              backgroundColor: `rgba(220, 38, 38, ${0.2 + Math.random() * 0.3})`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
        
        {/* Bolhas muito pequenas */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`tiny-${i}`}
            className="absolute rounded-full animate-float-subtle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${3 + Math.random() * 6}px`,
              height: `${3 + Math.random() * 6}px`,
              backgroundColor: `rgba(220, 38, 38, ${0.3 + Math.random() * 0.4})`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${12 + Math.random() * 8}s`,
            }}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero