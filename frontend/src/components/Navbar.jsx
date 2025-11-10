import { useState, useEffect } from 'react'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'glass-effect py-3' : 'py-6'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3 magnetic-effect">
            <div className="w-10 h-10 bg-newera-red rounded-full flex items-center justify-center">
              <span className="font-black text-white">NE</span>
            </div>
            <span className="text-xl font-black">NEWERA</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {['Home', 'Products', 'Collections', 'About', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-newera-red transition-colors font-medium relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-newera-red group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <button className="lg:hidden text-xl">
              <i className="fas fa-bars"></i>
            </button>
            <button className="bg-newera-red text-white px-6 py-2 rounded-full font-medium hover:bg-red-600 transition-colors magnetic-effect">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar