"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { hauteCoutureCollections } from "@/lib/data";
export default function HauteCouture() {
  return (
    <main className="min-h-screen pt-[136px] md:pt-[120px]">
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-black">
        <img
          src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1920&h=1080&fit=crop"
          alt="Haute Couture"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-4">
              Haute Couture
            </h1>
            <p className="text-xl md:text-2xl">
              Where Art Meets Fashion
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
              Michael Cinco's Haute Couture collections represent the pinnacle of luxury fashion.
              Each piece is meticulously crafted with the finest materials, showcasing unparalleled
              attention to detail and artistic vision.
            </p>
            <Link
              href="/book-appointment"
              className="inline-block bg-black text-white px-8 py-3 hover:bg-gray-800 transition-colors"
            >
              Book an Appointment
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-playfair font-bold text-center mb-16">
            Collections
          </h2>

          <div className="space-y-20">
            {hauteCoutureCollections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
              >
                <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="relative h-[600px] rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>

                <div className={`space-y-6 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <p className="text-sm uppercase tracking-wider text-gray-500">
                    {collection.season}
                  </p>
                  <h3 className="text-4xl font-playfair font-bold">
                    {collection.name}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {collection.description}
                  </p>
                  <Link
                    href={`/haute-couture/${collection.id}`}
                    className="inline-block border-2 border-black text-black px-8 py-3 hover:bg-black hover:text-white transition-colors"
                  >
                    View Collection
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-playfair font-bold mb-6">
            Ready to Create Your Dream Gown?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book a private consultation with Michael Cinco and bring your vision to life.
          </p>
          <Link
            href="/book-appointment"
            className="inline-block bg-white text-black px-10 py-4 text-lg hover:bg-gray-200 transition-colors"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}