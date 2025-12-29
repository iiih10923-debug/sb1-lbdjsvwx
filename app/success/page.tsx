'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, Home } from 'lucide-react';
import Link from 'next/link';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="glassmorphism rounded-2xl p-12 max-w-lg text-center relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-green-600/20 p-6 rounded-full">
            <CheckCircle className="w-16 h-16 text-green-400" />
          </div>
        </motion.div>

        <h1 className="text-4xl font-bold text-gradient mb-4">
          Order Confirmed!
        </h1>

        <p className="text-gray-400 mb-6">
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        {orderId && (
          <div className="bg-white/5 rounded-lg p-4 mb-8 border border-white/10">
            <p className="text-gray-500 text-sm mb-1">Order ID</p>
            <p className="text-purple-400 font-mono text-lg font-semibold">
              {orderId}
            </p>
          </div>
        )}

        <p className="text-gray-500 text-sm mb-8">
          We will contact you shortly to confirm delivery details.
        </p>

        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg shadow-purple-900/50 transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            <Home className="w-5 h-5" />
            Return to Home
          </motion.button>
        </Link>
      </motion.div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-gray-400">Loading...</div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
