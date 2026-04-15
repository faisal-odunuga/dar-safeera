'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '@/components/Footer';

import { useStoreContext } from '@/components/StoreProvider';

export default function OrderConfirmedPage() {
  const { clearBag } = useStoreContext();

  React.useEffect(() => {
    clearBag();
  }, [clearBag]);

  return (
    <div className="bg-surface text-on-background pt-20 font-sans min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center relative overflow-hidden">
        {/* Faint Brand Watermark */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <Image
            src="https://picsum.photos/seed/floral/1200/1200"
            alt="watermark"
            width={800}
            height={800}
            className="object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-full max-w-2xl bg-white/40 backdrop-blur-sm p-12 md:p-20 text-center border border-primary/5"
        >
          {/* Success Icon */}
          <div className="mb-10 flex justify-center">
            <div className="w-16 h-16 rounded-full border border-primary-container/20 flex items-center justify-center">
              <Check size={32} className="text-primary-container" />
            </div>
          </div>

          {/* Main Message */}
          <h1 className="font-serif italic text-4xl md:text-5xl lg:text-6xl text-primary mb-6 tracking-tight">
            Thank You for Your Patronage
          </h1>
          <p className="font-sans text-on-surface-variant text-lg mb-12 max-w-md mx-auto leading-relaxed">
            Your order has been received and is being curated with the utmost care. A confirmation email has been sent to you.
          </p>

          {/* Order Recap Box */}
          <div className="bg-surface-container-low p-8 mb-12 text-left">
            <div className="flex justify-between items-end border-b border-outline-variant/30 pb-4 mb-4">
              <div>
                <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1 font-bold">Order Identifier</span>
                <span className="font-sans font-bold text-primary text-xl">#DS-9421</span>
              </div>
              <div className="text-right">
                <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1 font-bold">Total Amount</span>
                <span className="font-serif text-primary text-xl">₦ 145,000.00</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-on-surface-variant">Silk Abaya - Midnight Onyx (M)</span>
                <span className="text-primary font-bold">₦ 120,000.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-on-surface-variant">Shipping (Express)</span>
                <span className="text-primary font-bold">₦ 25,000.00</span>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link 
              href="/" 
              className="w-full md:w-auto px-10 py-4 bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-primary-container transition-colors duration-300"
            >
              Continue Exploring
            </Link>
            <button className="w-full md:w-auto px-10 py-4 border border-outline-variant/40 text-primary font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-surface-container-high transition-colors duration-300">
              Track Order
            </button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
