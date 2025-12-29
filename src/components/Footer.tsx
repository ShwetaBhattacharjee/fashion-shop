import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Explore */}
          <div>
            <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">
              Explore
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/haute-couture" className="text-gray-400 hover:text-white transition-colors">
                  Haute Couture
                </Link>
              </li>
              <li>
                <Link href="/bridal" className="text-gray-400 hover:text-white transition-colors">
                  Bridal
                </Link>
              </li>
              <li>
                <Link href="/ready-to-wear" className="text-gray-400 hover:text-white transition-colors">
                  Ready To Wear
                </Link>
              </li>
              <li>
                <Link href="/jewellery" className="text-gray-400 hover:text-white transition-colors">
                  Jewellery
                </Link>
              </li>
              <li>
                <Link href="/fragrance" className="text-gray-400 hover:text-white transition-colors">
                  Fragrance
                </Link>
              </li>
              <li>
                <Link href="/founders" className="text-gray-400 hover:text-white transition-colors">
                  The Founders
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">
              Customer Care
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/shop" className="text-gray-400 hover:text-white transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* The Company */}
          <div>
            <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">
              The Company
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li>Dubai Design District, Dubai — UAE</li>
              <li>Monday To Saturday, 10am - 8pm</li>
              <li>
                <a href="tel:+971547775990" className="hover:text-white transition-colors">
                  +971 (0)54 777 5990
                </a>
              </li>
              <li>
                <a href="mailto:info@michaelcinco.com" className="hover:text-white transition-colors">
                  info@michaelcinco.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">
              Newsletter
            </h3>
            <p className="text-gray-400 mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-white text-black py-2 px-4 rounded hover:bg-gray-200 transition-colors font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Michael Cinco. All Rights Reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Youtube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}