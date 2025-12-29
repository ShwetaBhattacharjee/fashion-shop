"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
  hoverImage?: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100 mb-4">
        <img
          src={isHovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay Actions */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"
            }`}
        >
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`p-3 rounded-full transition-colors ${isWishlisted
                ? "bg-red-500 text-white"
                : "bg-white text-black hover:bg-gray-100"
              }`}
            aria-label="Add to wishlist"
          >
            <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
          <Link
            href={`/product/${product.id}`}
            className="p-3 bg-white text-black rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Quick view"
          >
            <Eye size={20} />
          </Link>
          <button
            className="p-3 bg-white text-black rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-gray-500">
          {product.category}
        </p>
        <h3 className="text-lg font-semibold group-hover:text-gray-600 transition-colors">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-xl font-bold">{product.price}</p>
      </div>
    </motion.div>
  );
}