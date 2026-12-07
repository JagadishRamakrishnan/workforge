import React, { useState } from 'react'
import { Heart, Menu, UserRound, X } from 'lucide-react'

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  // Hardcoded Navigation Links
  const navigationLinks = [
    { label: 'Home' },
    { label: 'Properties' },
    { label: 'About Us' },
    { label: 'Services' },
    { label: 'Contact' },
  ]

  return (
    <nav className="w-full bg-[#1d2520] relative md:fixed top-0 left-0 shadow-md md:z-50 text-white">

      <div className="mx-auto px-6 md:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold text-[#fff4ad] uppercase head-text"
          onClick={() => setIsOpen(false)}
        >
          Work Forge
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 text-white font-medium text-lg xl:text-xl">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href="/"
              className="transition head-text hover:text-[#fff4ad]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">

          <a
            href="/"
            aria-label="Wishlist"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#fff4ad] transition hover:bg-white/10"
          >
            <Heart size={20} />
          </a>

          <a
            href="/"
            aria-label="Profile"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#fff4ad] transition hover:bg-white/10"
          >
            <UserRound size={20} />
          </a>

          <a
            href="/"
            className="bg-[#fff4ad] text-[#1d2520] px-5 py-1 rounded-lg transition font-medium text-lg hover:bg-white"
          >
            List Your Property
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-[#fff4ad]"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen
            ? 'max-h-[500px] opacity-100'
            : 'max-h-0 opacity-0'
          }`}
      >
        <div className="px-6 pb-6 pt-2 flex flex-col gap-5 text-lg font-light">

          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href="/"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
              className="transition hover:text-[#fff4ad]"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/"
            onClick={() => setIsOpen(false)}
            tabIndex={isOpen ? 0 : -1}
            className="transition hover:text-[#fff4ad]"
          >
            Wishlist
          </a>

          <a
            href="/"
            onClick={() => setIsOpen(false)}
            tabIndex={isOpen ? 0 : -1}
            className="transition hover:text-[#fff4ad]"
          >
            My Profile
          </a>

          <a
            href="/"
            onClick={() => setIsOpen(false)}
            tabIndex={isOpen ? 0 : -1}
            className="bg-[#fff4ad] text-[#1d2520] px-5 py-3 rounded-lg text-center transition font-medium"
          >
            List Your Property
          </a>

        </div>
      </div>

    </nav>
  )
}

export default Navigation
