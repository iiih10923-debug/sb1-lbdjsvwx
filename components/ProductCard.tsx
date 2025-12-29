'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image_url: string;
  description: string;
  stock: number;
}

export default function ProductCard({ id, name, price, image_url, description, stock }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
      className="glassmorphism rounded-lg overflow-hidden group"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image_url}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gradient mb-2">
          {name}
        </h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-3xl font-bold text-purple-400">
              {price}
            </span>
            <span className="text-gray-400 ml-2">TND</span>
          </div>

          <Link href={`/checkout?product=${encodeURIComponent(name)}&price=${price}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all duration-300 shadow-lg shadow-purple-900/50"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="font-semibold">ORDER</span>
            </motion.button>
          </Link>
        </div>

        <div className="mt-3 text-xs text-gray-500">
          {stock > 0 ? `${stock} in stock` : 'Out of stock'}
        </div>
      </div>
    </motion.div>
  );
}
