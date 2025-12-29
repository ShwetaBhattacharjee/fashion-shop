"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { fragranceProducts } from "@/michael-cinco-website/src/lib/data";

export default function Fragrance() {
  return (
    <main className="min-h-screen pt-[136px] md:pt-[120px]">
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-black">
        <img
          src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&h=1080&fit=crop"
          alt="Michael Cinco Fragrance"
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
              Fragrance
            </h1>
            <p className="text-xl md:text-2xl">
              Signature Scents by Michael Cinco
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
              The Michael Cinco Fragrance Collection embodies luxury and sophistication.
              Each scent is carefully crafted to reflect the elegance and artistry that
              defines the Michael Cinco brand. Experience the essence of haute couture
              in every bottle.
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
            Our Collection
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {fragranceProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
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
                <span className="text-white text-3xl">🌸</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold mb-3">Premium Ingredients</h3>
              <p className="text-gray-600 text-lg">
                Sourced from the finest perfume houses worldwide, ensuring exceptional quality.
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
              <h3 className="text-2xl font-playfair font-bold mb-3">Long-Lasting</h3>
              <p className="text-gray-600 text-lg">
                Eau de Parfum concentration for a scent that stays with you all day.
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
                <span className="text-white text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-playfair font-bold mb-3">Luxurious Design</h3>
              <p className="text-gray-600 text-lg">
                Each bottle is a work of art, reflecting the Michael Cinco aesthetic.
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
              Find Your Signature Scent
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Visit our boutique in Dubai Design District for a personalized fragrance consultation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+971547775990"
                className="inline-block bg-white text-black px-10 py-4 text-lg hover:bg-gray-200 transition-colors"
              >
                Call Us
              </a>
              <a
                href="mailto:info@michaelcinco.com"
                className="inline-block border-2 border-white text-white px-10 py-4 text-lg hover:bg-white hover:text-black transition-colors"
              >
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}