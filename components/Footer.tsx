'use client';

import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center gap-6">
          <h3 className="text-2xl font-bold text-gradient tracking-wider">
            VONLANDO EYEWEAR
          </h3>

          <p className="text-gray-400 text-sm text-center max-w-md">
            Gothic Luxury Meets Modern Streetwear
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          <div className="text-gray-600 text-xs mt-4">
            © 2024 Vonlando Eyewear. All rights reserved.
          </div>

          <Link
            href="/login"
            className="text-[8px] text-gray-800 hover:text-gray-600 transition-colors duration-300 mt-2"
          >
            Staff Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
