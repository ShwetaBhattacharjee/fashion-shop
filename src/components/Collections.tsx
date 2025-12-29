"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const collections = [
  {
    id: 1,
    title: "Haute Couture",
    subtitle: "Pre-Fall 2024",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&h=1200&fit=crop",
    link: "/haute-couture",
  },
  {
    id: 2,
    title: "Bridal Collection",
    subtitle: "Bridal 2024",
    image: "https://images.pexels.com/photos/29873546/pexels-photo-29873546.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    link: "/bridal",
  },
  {
    id: 3,
    title: "Ready to Wear",
    subtitle: "Latest Collection",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1200&fit=crop",
    link: "/ready-to-wear",
  },
];

export default function Collections() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            Our Collections
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover the artistry and elegance that define Michael Cinco's signature style
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-lg shadow-lg"
            >
              <Link href={collection.link}>
                <div className="relative h-[600px]">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <p className="text-sm uppercase tracking-wider mb-2 opacity-90">
                      {collection.subtitle}
                    </p>
                    <h3 className="text-3xl font-playfair font-bold mb-4">
                      {collection.title}
                    </h3>
                    <span className="inline-block border-b-2 border-white pb-1 text-sm uppercase tracking-wider group-hover:border-gray-300 transition-colors">
                      Discover
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}