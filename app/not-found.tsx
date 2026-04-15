'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function NotFound() {
  return (
    <div className='min-h-[80vh] flex flex-col items-center justify-center px-6 text-center max-w-2xl mx-auto'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className='flex flex-col items-center'
      >
        <span className='text-[10px] font-bold tracking-[0.3em] text-primary/60 uppercase mb-6'>
          Error 404
        </span>
        <h1 className='text-5xl md:text-7xl font-serif text-primary -tracking-[0.02em] leading-tight mb-8'>
          Archive Missing
        </h1>
        <p className='text-lg text-on-surface-variant leading-relaxed mb-12 max-w-md'>
          The curated piece or collection you are looking for is no longer part of our exhibition,
          or the path may be incorrect.
        </p>
        
        <Link 
          href='/collections' 
          className='inline-flex items-center justify-center gap-3 bg-primary text-white px-10 py-5 font-sans text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-primary-container transition-all group'
        >
          Return to Collections
          <ArrowRight size={16} className='group-hover:translate-x-1 transition-transform' />
        </Link>
      </motion.div>
    </div>
  );
}
