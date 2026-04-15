'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  const date = new Date().getFullYear();
  return (
    <footer className='bg-[#fff0ee] text-primary w-full mt-24'>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-6 md:px-12 lg:px-20 py-16 mx-auto'>
        <div className='col-span-1'>
          <h3 className='text-3xl font-serif mb-8'>Dar Safeera</h3>
          <p className='text-primary/70 text-sm leading-relaxed max-w-xs'>
            Defining the future of luxury modest wear through heritage and innovation.
          </p>
          <div className='flex space-x-4 mt-8'>
            <a href='#' className='text-primary hover:opacity-70 transition-opacity'>
              <Globe size={20} strokeWidth={1.5} />
            </a>
            <a href='#' className='text-primary hover:opacity-70 transition-opacity'>
              <Mail size={20} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div>
          <h4 className='font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-8'>
            Collections
          </h4>
          <ul className='space-y-4'>
            {['The Monolith Silk', 'Desert Bloom', 'Nightfall Series', 'Bridal Suite'].map(
              (item) => (
                <li key={item}>
                  <Link
                    href='#'
                    className='text-primary/70 text-sm hover:opacity-70 transition-opacity'
                  >
                    {item}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        <div>
          <h4 className='font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-8'>
            Customer Care
          </h4>
          <ul className='space-y-4'>
            {[
              'Privacy Policy',
              'Shipping & Returns',
              'Store Locator',
              'Care Guide',
              'Contact Us',
            ].map((item) => (
              <li key={item}>
                <Link
                  href='#'
                  className='text-primary/70 text-sm hover:opacity-70 transition-opacity'
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className='font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-8'>
            Newsletter
          </h4>
          <p className='text-primary/70 text-xs leading-relaxed mb-6'>
            Join the Archive. Receive exclusive previews and editorial stories.
          </p>
          <div className='relative border-b border-primary/30'>
            <input
              type='email'
              placeholder='E-mail address'
              className='bg-transparent w-full py-2 text-sm focus:outline-none placeholder:text-primary/40'
            />
            <button className='absolute right-0 top-1/2 -translate-y-1/2 text-primary hover:translate-x-1 transition-transform'>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
      <div className='border-t border-primary/10 px-6 md:px-12 lg:px-20 py-8 text-center md:text-left'>
        <p className='text-[10px] uppercase tracking-[0.2em] font-bold text-primary/50'>
          © {date} Dar Safeera. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
