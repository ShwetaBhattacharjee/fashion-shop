"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { jewelleryProducts } from "@/lib/data";
export default function Jewellery() {
  return (
    <main className="min-h-screen pt-[136px] md:pt-[120px]">
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-black">
        <img
          src="https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Michael Cinco Jewellery"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white px-4"
          >
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-4">
              Jewellery
            </h1>
            <p className="text-xl md:text-2xl">
              Exquisite Pieces for the Discerning Collector
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl leading-relaxed text-gray-700 mb-8">
              The Michael Cinco Jewellery Collection features stunning pieces that
              complement the elegance of our haute couture designs. Each piece is
              meticulously crafted with precious metals and stones, creating timeless
              accessories that elevate any ensemble.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-playfair font-bold text-center mb-16"
          >
            Featured Collection
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-12">
            {jewelleryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Categories */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-playfair font-bold mb-4">Necklaces</h3>
              <p className="text-gray-600 mb-6">
                Statement pieces featuring precious stones and intricate designs
              </p>
              <button className="text-black font-semibold hover:underline">
                View Collection →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-playfair font-bold mb-4">Earrings</h3>
              <p className="text-gray-600 mb-6">
                Elegant studs and drops that add sparkle to any occasion
              </p>
              <button className="text-black font-semibold hover:underline">
                View Collection →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-playfair font-bold mb-4">Bracelets</h3>
              <p className="text-gray-600 mb-6">
                Delicate and bold designs for wrists that deserve attention
              </p>
              <button className="text-black font-semibold hover:underline">
                View Collection →
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold mb-3">Precious Materials</h3>
              <p className="text-gray-600 text-lg">
                Crafted with 18K gold, platinum, and ethically sourced gemstones.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">✨</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold mb-3">Handcrafted</h3>
              <p className="text-gray-600 text-lg">
                Each piece is meticulously handcrafted by master jewelers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">🎨</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold mb-3">Unique Designs</h3>
              <p className="text-gray-600 text-lg">
                Original designs that complement Michael Cinco's fashion aesthetic.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-playfair font-bold mb-6">
              Experience Our Jewellery Collection
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Visit our boutique or schedule a private viewing to see these exquisite pieces in person
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-block bg-white text-black px-10 py-4 text-lg hover:bg-gray-200 transition-colors">
                Book Appointment
              </button>
              <button className="inline-block border-2 border-white text-white px-10 py-4 text-lg hover:bg-white hover:text-black transition-colors">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}