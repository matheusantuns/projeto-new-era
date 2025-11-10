function Collections() {
  const collections = [
    {
      id: 1,
      name: "Revolução Urbana",
      season: "Outono/Inverno 2024",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      description: "Declarações ousadas para o explorador urbano"
    },
    {
      id: 2,
      name: "Sonhos Neon",
      season: "Primavera/Verão 2024",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      description: "Cores vibrantes encontram a sofisticação das ruas"
    },
    {
      id: 3,
      name: "Clube da Meia-Noite",
      season: "Edição Limitada",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      description: "Drops exclusivos para os notívagos"
    }
  ]

  return (
    <section id="collections" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-4 animate-fade-up">
            Últimas <span className="gradient-text">Coleções</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-up animation-delay-200">
            Explore nossos lançamentos sazonais e edições limitadas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div 
              key={collection.id}
              className="relative group cursor-pointer animate-fade-up"
              style={{animationDelay: `${index * 200}ms`}}
            >
              <div className="relative overflow-hidden rounded-3xl">
                <img 
                  src={collection.image} 
                  alt={collection.name}
                  className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-black mb-2">{collection.name}</h3>
                  <p className="text-newera-red font-semibold mb-2">{collection.season}</p>
                  <p className="text-gray-300 mb-4">{collection.description}</p>
                  <button className="bg-newera-red text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition-colors transform translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    Explorar Coleção
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Collections