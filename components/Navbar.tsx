'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 glassmorphism"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Eye className="w-6 h-6 text-purple-400 group-hover:rotate-180 transition-transform duration-500" />
          <span className="text-xl font-bold tracking-wider text-gradient">
            VONLANDO
          </span>
        </Link>

        <div className="flex gap-8">
          <Link
            href="#collection"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300 text-sm tracking-wide"
          >
            COLLECTION
          </Link>
          <Link
            href="#featured"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300 text-sm tracking-wide"
          >
            FEATURED
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
