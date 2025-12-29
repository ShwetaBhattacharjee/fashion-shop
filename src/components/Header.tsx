"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, User, Heart } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      {/* Top bar */}
      <div className="bg-black text-white py-2 px-4 text-center text-sm">
        <p>Dubai Design District, Dubai, UAE | Sun-Thu: 10:00 - 18:00 | +971 45135959</p>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-2xl font-playfair font-bold tracking-wider">
              MICHAEL CINCO
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative group">
              <button className="text-gray-900 hover:text-gray-600 transition-colors">
                Shop
              </button>
              <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white shadow-lg rounded-lg p-4 min-w-[200px]">
                  <Link href="/ready-to-wear" className="block py-2 hover:text-gray-600">
                    Ready To Wear
                  </Link>
                  <Link href="/jewellery" className="block py-2 hover:text-gray-600">
                    Jewellery
                  </Link>
                  <Link href="/fragrance" className="block py-2 hover:text-gray-600">
                    Fragrance
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="text-gray-900 hover:text-gray-600 transition-colors">
                Consultation
              </button>
              <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white shadow-lg rounded-lg p-4 min-w-[200px]">
                  <Link href="/haute-couture" className="block py-2 hover:text-gray-600">
                    Haute Couture
                  </Link>
                  <Link href="/bridal" className="block py-2 hover:text-gray-600">
                    Bridal
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="text-gray-900 hover:text-gray-600 transition-colors">
                Michael Cinco World
              </button>
              <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white shadow-lg rounded-lg p-4 min-w-[200px]">
                  <Link href="/lookbook" className="block py-2 hover:text-gray-600">
                    Look Book
                  </Link>
                  <Link href="/celebrity" className="block py-2 hover:text-gray-600">
                    Celebrity
                  </Link>
                  <Link href="/about" className="block py-2 hover:text-gray-600">
                    About Michael Cinco
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Right icons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:text-gray-600 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link href="/account" className="p-2 hover:text-gray-600 transition-colors">
              <User size={20} />
            </Link>
            <Link href="/wishlist" className="p-2 hover:text-gray-600 transition-colors">
              <Heart size={20} />
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {isSearchOpen && (
          <div className="py-4 border-t border-gray-200">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <div>
              <p className="font-semibold mb-2">Shop</p>
              <div className="pl-4 space-y-2">
                <Link href="/ready-to-wear" className="block py-1 text-gray-600">
                  Ready To Wear
                </Link>
                <Link href="/jewellery" className="block py-1 text-gray-600">
                  Jewellery
                </Link>
                <Link href="/fragrance" className="block py-1 text-gray-600">
                  Fragrance
                </Link>
              </div>
            </div>
            <div>
              <p className="font-semibold mb-2">Consultation</p>
              <div className="pl-4 space-y-2">
                <Link href="/haute-couture" className="block py-1 text-gray-600">
                  Haute Couture
                </Link>
                <Link href="/bridal" className="block py-1 text-gray-600">
                  Bridal
                </Link>
              </div>
            </div>
            <div>
              <p className="font-semibold mb-2">Michael Cinco World</p>
              <div className="pl-4 space-y-2">
                <Link href="/lookbook" className="block py-1 text-gray-600">
                  Look Book
                </Link>
                <Link href="/celebrity" className="block py-1 text-gray-600">
                  Celebrity
                </Link>
                <Link href="/about" className="block py-1 text-gray-600">
                  About Michael Cinco
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}