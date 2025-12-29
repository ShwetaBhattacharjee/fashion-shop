import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { fragranceProducts } from "@/lib/data";
import { jewelleryProducts } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Bridal Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Hero Image */}
            <div className="relative h-[600px]">
              <img src="https://www.edelalon.com/blog/wp-content/uploads/2020/07/michaelcinco_1.jpg"

                alt="Bridal Collection"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
            </div>

            {/* Text Content */}
            <div className="space-y-6">
              <h2 className="text-5xl font-playfair font-bold">Bridal</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Introducing the awe-inspiring Bridal 2026 Collection by Michael Cinco.
                This exquisite assortment showcases ethereal beauty and flawless detailing,
                designed to captivate and mesmerize all who behold it.
              </p>
              <div className="flex gap-4">
                <Link
                  href="/bridal"
                  className="inline-block bg-black text-white px-8 py-3 hover:bg-gray-800 transition-colors"
                >
                  Discover
                </Link>
                <Link
                  href="/lookbook"
                  className="inline-block border-2 border-black text-black px-8 py-3 hover:bg-black hover:text-white transition-colors"
                >
                  Look Book
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-2xl md:text-3xl font-playfair leading-relaxed italic">
              "Michael Cinco is the epitome of luxury fashion, his designs ooze class and
              sophistication with care and attention to every fine detail, the creativity and
              devotion to his craft is what sets his name apart from the rest. His passion and
              innate talent has propelled his presence in the fashion world."
            </p>
          </div>
        </div>
      </section>

      {/* Collections Tabs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-playfair font-bold text-center mb-12">
            Explore our latest Collections
          </h2>

          {/* Fragrance Products */}
          <div className="mb-16">
            <h3 className="text-3xl font-playfair font-bold mb-8">Fragrance</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {fragranceProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/fragrance"
                className="inline-block bg-black text-white px-8 py-3 hover:bg-gray-800 transition-colors"
              >
                Discover Fragrances
              </Link>
            </div>
          </div>

          {/* Jewellery Products */}
          <div>
            <h3 className="text-3xl font-playfair font-bold mb-8">Jewellery</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {jewelleryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/jewellery"
                className="inline-block bg-black text-white px-8 py-3 hover:bg-gray-800 transition-colors"
              >
                Discover Jewellery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <Collections />
    </main>
  );
}