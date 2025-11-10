function Products() {
  const products = [
    {
      id: 1,
      name: "Boné Signature",
      price: "R$ 249,99",
      image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Boné premium com logo bordado"
    },
    {
      id: 2,
      name: "Moletom Oversized",
      price: "R$ 389,99",
      image: "https://images.unsplash.com/photo-1578763460786-230565801ab1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Corte oversized com estampa exclusiva"
    },
    {
      id: 3,
      name: "Camiseta Básica",
      price: "R$ 159,99",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "100% algodão com lavagem vintage"
    },
    {
      id: 4,
      name: "Calça Cargo",
      price: "R$ 329,99",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Calça cargo com múltiplos bolsos"
    },
    {
      id: 5,
      name: "Jaqueta Corta-Vento",
      price: "R$ 459,99",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Jaqueta técnica com capuz"
    },
    {
      id: 6,
      name: "Tênis Urban",
      price: "R$ 499,99",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Tênis lifestyle para o dia a dia"
    }
  ]

  return (
    <section id="products" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-4 animate-fade-up">
            Produtos <span className="gradient-text">Em Destaque</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-up animation-delay-200">
            Descubra nossa última coleção de streetwear premium e acessórios
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id}
              className="glass-effect rounded-2xl p-6 hover-lift group animate-fade-up"
              style={{animationDelay: `${index * 200}ms`}}
            >
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{product.name}</h3>
              <p className="text-gray-300 mb-4">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-black text-newera-red">{product.price}</span>
                <button className="bg-newera-red text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors font-semibold">
                  Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products