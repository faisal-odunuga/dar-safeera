'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, User, Menu } from 'lucide-react';
import { motion } from 'motion/react';

import { useStoreContext } from '@/components/StoreProvider';

export default function Navbar() {
  const { bag, wishlist } = useStoreContext();
  const bagCount = bag.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <nav className='fixed top-0 w-full z-50 bg-[#fff8f7]/80 backdrop-blur-md border-b border-primary/5'>
      <div className='flex justify-between items-center w-full px-6 md:px-12 py-6 mx-auto'>
        <div className='flex items-center gap-12'>
          <Link href='/' className='text-2xl font-serif tracking-tight text-primary'>
            <Image src='/logo.png' alt='Logo' width={70} height={70} />
          </Link>
          <div className='hidden lg:flex items-center space-x-10'>
            {['Collections', 'New Arrivals'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(' ', '-')}`}
                className='text-primary/60 hover:text-primary transition-colors duration-300 font-sans text-[10px] uppercase tracking-[0.2em] font-bold'
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className='flex items-center space-x-6'>
          <Link
            href='/wishlist'
            className='relative group text-primary hover:scale-90 transition-transform duration-200'
          >
            <Heart size={20} strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className='absolute -top-1 -right-1 bg-primary text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full'>
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href='/bag'
            className='relative group text-primary hover:scale-90 transition-transform duration-200'
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {bagCount > 0 && (
              <span className='absolute -top-1 -right-1 bg-primary text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full'>
                {bagCount}
              </span>
            )}
          </Link>
          <button className='text-primary hover:scale-90 transition-transform duration-200 lg:hidden'>
            <Menu size={20} strokeWidth={1.5} />
          </button>
          <button className='text-primary hover:scale-90 transition-transform duration-200 hidden lg:block'>
            <User size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
