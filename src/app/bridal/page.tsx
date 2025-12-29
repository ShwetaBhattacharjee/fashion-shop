"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { bridalCollections } from "@/lib/data";

export default function Bridal() {
  return (
    <main className="min-h-screen pt-[136px] md:pt-[120px]">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-black">
        <img
          src="https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Bridal Collection"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white px-4"
          >
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6">
              Bridal Collection
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Introducing the awe-inspiring Bridal 2026 Collection. Ethereal beauty
              and flawless detailing designed to captivate and mesmerize.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Exquisite Craftsmanship</h3>
              <p className="text-gray-600">
                Every gown is meticulously handcrafted with attention to the finest details.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">👗</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Bespoke Design</h3>
              <p className="text-gray-600">
                Personalized consultations to create your dream wedding dress.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">💎</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Luxury Materials</h3>
              <p className="text-gray-600">
                Only the finest silks, laces, and embellishments are used.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-playfair font-bold mb-4">
              Bridal Collections
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover timeless elegance and modern sophistication in our bridal collections
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {bridalCollections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group"
              >
                <div className="relative h-[700px] rounded-lg overflow-hidden shadow-2xl mb-6">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <p className="text-sm uppercase tracking-wider mb-2 opacity-90">
                      {collection.collection}
                    </p>
                    <h3 className="text-3xl font-playfair font-bold">
                      {collection.name}
                    </h3>
                  </div>
                </div>
                <p className="text-lg text-gray-700 mb-4">
                  {collection.description}
                </p>
                <Link
                  href={`/bridal/${collection.id}`}
                  className="inline-block border-2 border-black text-black px-8 py-3 hover:bg-black hover:text-white transition-colors"
                >
                  View Collection
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-playfair font-bold mb-6">
              Explore Our Bridal Lookbook
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Browse through our complete collection and find inspiration for your perfect wedding day
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/lookbook"
                className="inline-block bg-black text-white px-10 py-4 text-lg hover:bg-gray-800 transition-colors"
              >
                View Lookbook
              </Link>
              <Link
                href="/book-appointment"
                className="inline-block border-2 border-black text-black px-10 py-4 text-lg hover:bg-black hover:text-white transition-colors"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-2xl md:text-3xl font-playfair italic text-gray-800 mb-6">
              "My Michael Cinco gown was beyond my wildest dreams. The craftsmanship and
              attention to detail made me feel like a true princess on my wedding day."
            </p>
            <p className="text-lg text-gray-600">— Sarah Al Mansouri, Dubai</p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}