function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in">
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              Sobre a <span className="gradient-text">NewEra</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Nascida nas ruas, construída para o futuro. A NewEra representa a evolução da cultura streetwear, 
              misturando artesanato premium com design inovador.
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Desde 2018, estamos na vanguarda da moda urbana, criando peças que não apenas seguem tendências 
              mas as definem. Cada costura conta uma história de inovação e autenticidade.
            </p>
            
            <div className="space-y-4">
              {[
                "Materiais premium de origem global",
                "Práticas de fabricação éticas", 
                "Lançamentos em edição limitada",
                "Bordados e estampas personalizados",
                "Entrega para todo o mundo"
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-newera-red rounded-full"></div>
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Equipe NewEra"
                className="rounded-2xl hover-lift"
              />
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Produção NewEra"
                className="rounded-2xl mt-8 hover-lift"
              />
              <img 
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Design NewEra"
                className="rounded-2xl hover-lift"
              />
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Loja NewEra"
                className="rounded-2xl mt-8 hover-lift"
              />
            </div>
            
            {/* Floating Element */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-newera-red rounded-full animate-float opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About