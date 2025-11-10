import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Obrigado pela sua mensagem! Entraremos em contato em breve.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-4 animate-fade-up">
            Entre em <span className="gradient-text">Contato</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-up animation-delay-200">
            Tem alguma dúvida? Adoraríamos ouvir você. Envie uma mensagem e responderemos o mais breve possível.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-effect rounded-3xl p-8 animate-fade-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-newera-gray border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-newera-red transition-colors"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-newera-gray border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-newera-red transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Assunto</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-newera-gray border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-newera-red transition-colors"
                >
                  <option value="">Selecione um assunto</option>
                  <option value="general">Consulta Geral</option>
                  <option value="wholesale">Atacado</option>
                  <option value="collab">Colaboração</option>
                  <option value="support">Suporte ao Cliente</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-newera-gray border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-newera-red transition-colors resize-none"
                  placeholder="Sua mensagem..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-newera-red text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-red-600 transition-colors magnetic-effect"
              >
                Enviar Mensagem
                <i className="fas fa-paper-plane ml-2"></i>
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="glass-effect rounded-3xl p-8 animate-fade-up animation-delay-300">
            <h3 className="text-2xl font-black mb-8">Informações de Contato</h3>
            
            <div className="space-y-6">
              {[
                {
                  icon: 'map-marker-alt',
                  title: 'Visite Nossa Loja',
                  content: 'Rua da Moda, 123\n Centro\n São Paulo, SP 01234-567'
                },
                {
                  icon: 'phone',
                  title: 'Ligue para Nós',
                  content: '+55 (11) 99999-9999\n+55 (11) 88888-8888'
                },
                {
                  icon: 'envelope',
                  title: 'Envie um Email',
                  content: 'ola@newera.com\nsuporte@newera.com'
                },
                {
                  icon: 'clock',
                  title: 'Horário de Funcionamento',
                  content: 'Seg - Sex: 9h - 18h\nSábado: 10h - 16h\nDomingo: Fechado'
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-newera-red rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className={`fas fa-${item.icon} text-white`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-300 whitespace-pre-line">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="mt-8 pt-8 border-t border-gray-700">
              <h4 className="font-semibold text-lg mb-4">Siga-nos</h4>
              <div className="flex space-x-4">
                {['instagram', 'twitter', 'facebook', 'tiktok'].map((platform) => (
                  <a 
                    key={platform}
                    href="#" 
                    className="w-12 h-12 bg-newera-gray rounded-xl flex items-center justify-center hover:bg-newera-red transition-colors magnetic-effect"
                  >
                    <i className={`fab fa-${platform} text-white`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact