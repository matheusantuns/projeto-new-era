import { useRef, useState, useEffect } from 'react'

function Product3D() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [rotation, setRotation] = useState({ x: -15, y: 25 })
  const [isDragging, setIsDragging] = useState(false)
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 })
  const [color, setColor] = useState('#1a1a1a')
  const [zoom, setZoom] = useState(1)

  const colors = [
    { name: 'Preto Premium', value: '#1a1a1a' },
    { name: 'Vermelho NewEra', value: '#FF2E2E' },
    { name: 'Branco Puro', value: '#ffffff' },
    { name: 'Azul Royal', value: '#1e40af' },
    { name: 'Verde Militar', value: '#3f6212' },
    { name: 'Cinza Chumbo', value: '#374151' }
  ]

  const getColorShade = (baseColor, intensity) => {
    if (baseColor === '#ffffff') {
      const value = Math.floor(255 - (1 - intensity) * 40)
      return `rgb(${value}, ${value}, ${value})`
    }
    
    const hex = baseColor.replace('#', '')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    
    const factor = intensity
    const newR = Math.floor(r * factor)
    const newG = Math.floor(g * factor)
    const newB = Math.floor(b * factor)
    
    return `rgb(${newR}, ${newG}, ${newB})`
  }

  const drawRealisticCap = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Fundo gradiente profissional
    const bgGradient = ctx.createRadialGradient(
      canvas.width/2, canvas.height/2, 50,
      canvas.width/2, canvas.height/2, 400
    )
    bgGradient.addColorStop(0, 'rgba(255, 46, 46, 0.08)')
    bgGradient.addColorStop(0.7, 'rgba(255, 46, 46, 0.03)')
    bgGradient.addColorStop(1, 'rgba(255, 46, 46, 0.01)')
    ctx.fillStyle = bgGradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    
    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.scale(zoom, zoom)
    
    // Aplicar rotações 3D
    ctx.rotate(rotation.y * Math.PI / 180)
    ctx.rotate(rotation.x * Math.PI / 180)
    
    // Coroa principal (parte superior) - 6 painéis
    const crownGradient = ctx.createRadialGradient(0, -120, 0, 0, -120, 75)
    crownGradient.addColorStop(0, getColorShade(color, 1.3))
    crownGradient.addColorStop(0.6, getColorShade(color, 1.0))
    crownGradient.addColorStop(1, getColorShade(color, 0.7))
    
    ctx.fillStyle = crownGradient
    ctx.beginPath()
    ctx.ellipse(0, -120, 75, 55, 0, 0, 2 * Math.PI)
    ctx.fill()
    
    // Painel frontal com relevo
    const frontPanelGradient = ctx.createLinearGradient(0, -170, 0, -70)
    frontPanelGradient.addColorStop(0, getColorShade(color, 1.2))
    frontPanelGradient.addColorStop(0.5, getColorShade(color, 1.0))
    frontPanelGradient.addColorStop(1, getColorShade(color, 0.8))
    
    ctx.fillStyle = frontPanelGradient
    ctx.beginPath()
    ctx.ellipse(0, -85, 80, 60, 0, 0, 2 * Math.PI)
    ctx.fill()
    
    // Vista (aba) - Parte superior com curvatura realista
    const brimTopGradient = ctx.createLinearGradient(-85, -65, 85, -65)
    brimTopGradient.addColorStop(0, getColorShade(color, 1.1))
    brimTopGradient.addColorStop(0.3, getColorShade(color, 1.3))
    brimTopGradient.addColorStop(0.7, getColorShade(color, 1.3))
    brimTopGradient.addColorStop(1, getColorShade(color, 1.1))
    
    ctx.fillStyle = brimTopGradient
    ctx.beginPath()
    ctx.moveTo(-85, -65)
    ctx.bezierCurveTo(-85, -45, -40, -25, 0, -25)
    ctx.bezierCurveTo(40, -25, 85, -45, 85, -65)
    ctx.closePath()
    ctx.fill()
    
    // Vista frontal com profundidade
    const brimFrontGradient = ctx.createLinearGradient(0, -65, 0, -15)
    brimFrontGradient.addColorStop(0, getColorShade(color, 0.7))
    brimFrontGradient.addColorStop(1, getColorShade(color, 0.4))
    
    ctx.fillStyle = brimFrontGradient
    ctx.beginPath()
    ctx.moveTo(-85, -65)
    ctx.bezierCurveTo(-85, -45, -40, -25, 0, -25)
    ctx.lineTo(0, -15)
    ctx.bezierCurveTo(-40, -15, -85, -35, -85, -65)
    ctx.closePath()
    ctx.fill()
    
    // Laterais 3D com iluminação
    const leftSideGradient = ctx.createLinearGradient(-85, -170, -85, -25)
    leftSideGradient.addColorStop(0, getColorShade(color, 0.6))
    leftSideGradient.addColorStop(0.3, getColorShade(color, 0.4))
    leftSideGradient.addColorStop(1, getColorShade(color, 0.3))
    
    ctx.fillStyle = leftSideGradient
    ctx.beginPath()
    ctx.moveTo(-85, -170)
    ctx.lineTo(-75, -120)
    ctx.lineTo(-75, -65)
    ctx.lineTo(-85, -65)
    ctx.closePath()
    ctx.fill()
    
    const rightSideGradient = ctx.createLinearGradient(85, -170, 85, -25)
    rightSideGradient.addColorStop(0, getColorShade(color, 0.6))
    rightSideGradient.addColorStop(0.3, getColorShade(color, 0.4))
    rightSideGradient.addColorStop(1, getColorShade(color, 0.3))
    
    ctx.fillStyle = rightSideGradient
    ctx.beginPath()
    ctx.moveTo(85, -170)
    ctx.lineTo(75, -120)
    ctx.lineTo(75, -65)
    ctx.lineTo(85, -65)
    ctx.closePath()
    ctx.fill()
    
    // Costuras realistas
    ctx.strokeStyle = getColorShade(color, 0.3)
    ctx.lineWidth = 1.2
    ctx.setLineDash([3, 2])
    
    // Costura da coroa
    ctx.beginPath()
    ctx.ellipse(0, -120, 77, 57, 0, 0, 2 * Math.PI)
    ctx.stroke()
    
    // Costura dos painéis
    ctx.beginPath()
    ctx.ellipse(0, -85, 82, 62, 0, 0, 2 * Math.PI)
    ctx.stroke()
    
    ctx.setLineDash([])
    
    // Logo NewEra bordado com efeito 3D
    ctx.fillStyle = color === '#1a1a1a' || color === '#1e40af' || color === '#3f6212' ? '#ffffff' : '#1a1a1a'
    ctx.font = 'bold 18px "Inter", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    
    // Efeito de bordado com sombra
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'
    ctx.shadowBlur = 4
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1
    ctx.fillText('NEWERA', 0, -85)
    ctx.shadowBlur = 0
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 0
    
    // Reforço interno da vista
    ctx.strokeStyle = getColorShade(color, 0.2)
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(0, -25, 65, Math.PI, 0, false)
    ctx.stroke()
    
    // Botão no topo
    const buttonGradient = ctx.createRadialGradient(0, -170, 0, 0, -170, 8)
    buttonGradient.addColorStop(0, getColorShade(color, 1.4))
    buttonGradient.addColorStop(1, getColorShade(color, 0.6))
    
    ctx.fillStyle = buttonGradient
    ctx.beginPath()
    ctx.arc(0, -170, 8, 0, 2 * Math.PI)
    ctx.fill()
    
    ctx.restore()
    
    // Sombra realista projetada
    const shadow = ctx.createRadialGradient(
      centerX, centerY + 100, 10,
      centerX, centerY + 100, 120
    )
    shadow.addColorStop(0, 'rgba(0, 0, 0, 0.3)')
    shadow.addColorStop(1, 'rgba(0, 0, 0, 0)')
    
    ctx.fillStyle = shadow
    ctx.beginPath()
    ctx.ellipse(centerX, centerY + 100, 100 * zoom, 30 * zoom, rotation.y * Math.PI / 180, 0, 2 * Math.PI)
    ctx.fill()
    
    // Reflexos de luz dinâmicos
    const lightX = centerX + Math.sin(rotation.y * Math.PI / 180) * 50
    const lightY = centerY - Math.cos(rotation.x * Math.PI / 180) * 50
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'
    ctx.beginPath()
    ctx.ellipse(lightX, lightY, 60 * zoom, 25 * zoom, rotation.y * Math.PI / 180, 0, Math.PI)
    ctx.fill()
  }

  useEffect(() => {
    drawRealisticCap()
  }, [rotation, color, zoom])

  const handleMouseDown = (e) => {
    setIsDragging(true)
    setLastMousePos({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    
    const deltaX = e.clientX - lastMousePos.x
    const deltaY = e.clientY - lastMousePos.y
    
    setRotation(prev => ({
      x: Math.max(-60, Math.min(60, prev.x + deltaY * 0.5)),
      y: prev.y + deltaX * 0.5
    }))
    
    setLastMousePos({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e) => {
    e.preventDefault()
    setZoom(prev => Math.max(0.5, Math.min(2, prev + e.deltaY * -0.01)))
  }

  const resetView = () => {
    setRotation({ x: -15, y: 25 })
    setZoom(1)
  }

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-4">
            Experiência <span className="gradient-text">3D</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore nosso boné premium em 3D ultra-realista. Gire, dê zoom e personalize para ver cada detalhe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Área de Visualização 3D */}
          <div className="relative" ref={containerRef}>
            <div className="glass-effect rounded-3xl p-8 relative overflow-hidden">
              <canvas
                ref={canvasRef}
                width={500}
                height={500}
                className="w-full rounded-2xl cursor-grab active:cursor-grabbing"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onWheel={handleWheel}
              />
              
              {/* Controles */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
                <div className="bg-black/80 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm flex items-center gap-2">
                  <i className="fas fa-arrows-alt"></i>
                  Arraste para girar
                </div>
                <div className="bg-black/80 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm flex items-center gap-2">
                  <i className="fas fa-search"></i>
                  Scroll para zoom
                </div>
                <button 
                  onClick={resetView}
                  className="bg-newera-red text-white px-4 py-2 rounded-full text-sm hover:bg-red-700 transition-colors backdrop-blur-sm"
                >
                  <i className="fas fa-sync-alt"></i>
                  Resetar
                </button>
              </div>
            </div>

            {/* Seletor de Cores */}
            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-4 text-center text-white">Escolha a Cor</h4>
              <div className="flex flex-wrap justify-center gap-3">
                {colors.map((colorOption) => (
                  <button
                    key={colorOption.value}
                    onClick={() => setColor(colorOption.value)}
                    className={`w-12 h-12 rounded-xl border-2 transition-all duration-300 transform hover:scale-110 ${
                      color === colorOption.value 
                        ? 'border-newera-red scale-110 shadow-lg' 
                        : 'border-gray-600 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: colorOption.value }}
                    title={colorOption.name}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Informações do Produto */}
          <div className="glass-effect rounded-3xl p-8">
            <h3 className="text-3xl font-black mb-2 text-white">Boné NewEra Pro</h3>
            <p className="text-newera-red text-xl font-semibold mb-6">Edição Limitada</p>

            {/* Avaliação */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400 text-lg">
                {'★'.repeat(5)}
              </div>
              <span className="text-gray-400">4.9 (2.4k avaliações)</span>
            </div>

            {/* Descrição */}
            <p className="text-gray-300 mb-8 leading-relaxed">
              Nosso boné premium de 6 painéis apresenta acabamento superior com bordado detalhado, 
              costuras reforçadas e materiais de alta qualidade. Projetado para conforto e estilo urbano.
            </p>

            {/* Especificações */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="text-center p-4 bg-newera-gray rounded-xl">
                <div className="text-2xl font-black text-newera-red mb-1">58-62cm</div>
                <div className="text-sm text-gray-400">Ajuste Universal</div>
              </div>
              <div className="text-center p-4 bg-newera-gray rounded-xl">
                <div className="text-2xl font-black text-newera-red mb-1">100%</div>
                <div className="text-sm text-gray-400">Algodão Premium</div>
              </div>
              <div className="text-center p-4 bg-newera-gray rounded-xl">
                <div className="text-2xl font-black text-newera-red mb-1">6 Painéis</div>
                <div className="text-sm text-gray-400">Construção</div>
              </div>
              <div className="text-center p-4 bg-newera-gray rounded-xl">
                <div className="text-2xl font-black text-newera-red mb-1">Bordado</div>
                <div className="text-sm text-gray-400">Logo</div>
              </div>
            </div>

            {/* Preço e Ações */}
            <div className="space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-newera-red">R$ 299,99</span>
                <span className="text-lg text-gray-500 line-through">R$ 399,99</span>
                <span className="bg-newera-red text-white px-3 py-1 rounded-full text-sm font-medium">
                  Economize 25%
                </span>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-newera-red text-white py-4 px-6 rounded-xl font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105">
                  <i className="fas fa-shopping-cart mr-2"></i>
                  Adicionar ao Carrinho
                </button>
                <button className="flex-1 border-2 border-white text-white py-4 px-6 rounded-xl font-semibold hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
                  <i className="fas fa-heart mr-2"></i>
                  Favoritos
                </button>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-400">
                  <i className="fas fa-shipping-fast mr-2"></i>
                  Frete grátis • 
                  <i className="fas fa-box ml-4 mr-2"></i>
                  Entrega em 2-5 dias •
                  <i className="fas fa-shield-alt ml-4 mr-2"></i>
                  Garantia de 30 dias
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Product3D