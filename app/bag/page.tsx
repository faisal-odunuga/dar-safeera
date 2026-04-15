'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, X, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import { useStoreContext } from '@/components/StoreProvider';
import Breadcrumb from '@/components/Breadcrumb';

export default function ShoppingBagPage() {
  const { bag, removeFromBag, updateQuantity } = useStoreContext();
  const subtotal = bag.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full'>
        <Breadcrumb items={[{ label: 'Shopping Bag' }]} />

        <header className='mb-16'>
          <h1 className='text-5xl font-serif text-primary tracking-tight mb-2'>Shopping Bag</h1>
          <p className='text-on-surface-variant font-sans text-lg'>
            {bag.length} items in your archive
          </p>
        </header>

        {bag.length === 0 ? (
          <div className='text-center py-20'>
            <p className='text-on-surface-variant mb-8'>Your bag is empty.</p>
            <Link
              href='/collections'
              className='inline-flex items-center px-10 py-5 bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-primary-container transition-all'
            >
              Start Exploring
            </Link>
          </div>
        ) : (
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-16'>
            {/* Items List */}
            <div className='lg:col-span-8 space-y-12'>
              {bag.map((item, index) => (
                <React.Fragment key={`${item.id}-${item.selectedSize}`}>
                  <div className='flex flex-row gap-4 md:gap-8 items-start group'>
                    <div className='w-24 md:w-48 shrink-0 aspect-[4/5] bg-surface-container-low overflow-hidden relative'>
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        className='object-cover transition-transform duration-700 group-hover:scale-105'
                        referrerPolicy='no-referrer'
                      />
                    </div>
                    <div className='flex-1 flex flex-col justify-between min-h-[120px] md:min-h-[240px] py-1 md:py-2'>
                      <div className='space-y-2 md:space-y-4'>
                        <div className='flex justify-between items-start gap-2'>
                          <div>
                            <h3 className='text-lg md:text-2xl font-serif text-primary leading-tight'>
                              {item.name}
                            </h3>
                            <p className='text-on-surface-variant text-[8px] md:text-[10px] font-sans font-bold uppercase tracking-[0.2em] mt-1'>
                              {item.category}
                            </p>
                          </div>
                          <p className='text-sm md:text-xl font-sans font-semibold whitespace-nowrap'>
                            ₦ {item.price.toLocaleString()}
                          </p>
                        </div>
                        <div className='flex flex-row gap-4 md:gap-8 pt-2 md:pt-4'>
                          <div>
                            <span className='text-[8px] md:text-[10px] font-sans font-bold text-on-surface-variant uppercase block mb-1 md:mb-2 tracking-[0.2em]'>
                              Size
                            </span>
                            <span className='px-2 md:px-4 py-1 md:py-1.5 bg-primary text-white text-[10px] md:text-sm tracking-wide font-sans font-bold'>
                              {item.selectedSize}
                            </span>
                          </div>
                          <div>
                            <span className='text-[8px] md:text-[10px] font-sans font-bold text-on-surface-variant uppercase block mb-1 md:mb-2 tracking-[0.2em]'>
                              Qty
                            </span>
                            <div className='flex items-center gap-2 md:gap-4 text-primary'>
                              <button
                                onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                                className='hover:opacity-70 transition-opacity'
                              >
                                <Minus size={16} strokeWidth={1.5} />
                              </button>
                              <span className='font-semibold text-xs md:text-base'>
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                                className='hover:opacity-70 transition-opacity'
                              >
                                <Plus size={16} strokeWidth={1.5} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromBag(item.id, item.selectedSize)}
                        className='flex items-center gap-2 text-on-surface-variant hover:text-red-800 transition-colors mt-4 md:mt-8 text-[8px] md:text-[10px] uppercase font-sans font-bold tracking-[0.2em]'
                      >
                        <X size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                  {index < bag.length - 1 && <div className='h-px bg-outline-variant/20'></div>}
                </React.Fragment>
              ))}
            </div>

            {/* Order Summary */}
            <div className='lg:col-span-4'>
              <div className='sticky top-32 bg-surface-container-low p-8 md:p-10'>
                <h2 className='text-2xl font-serif text-primary mb-8'>Summary</h2>
                <div className='space-y-6 font-sans'>
                  <div className='flex justify-between items-center text-on-surface-variant'>
                    <span className='text-sm'>Subtotal</span>
                    <span className='font-semibold text-primary'>₦ {subtotal.toLocaleString()}</span>
                  </div>
                  <div className='flex justify-between items-center text-on-surface-variant'>
                    <span className='text-sm'>Shipping</span>
                    <span className='uppercase font-sans text-[10px] font-bold tracking-[0.2em]'>
                      Calculated at next step
                    </span>
                  </div>
                  <div className='flex justify-between items-center text-on-surface-variant'>
                    <span className='text-sm'>Tax</span>
                    <span className='font-semibold text-primary'>₦ 0</span>
                  </div>
                  <div className='pt-6 mt-6 border-t border-outline-variant/30'>
                    <div className='flex flex-col xl:flex-row justify-between xl:items-end gap-2 xl:gap-0 mb-8'>
                      <span className='text-lg text-primary font-serif'>Estimated Total</span>
                      <span className='text-3xl font-serif text-primary whitespace-nowrap'>₦ {subtotal.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className='space-y-4'>
                    <Link
                      href='/checkout'
                      className='w-full bg-primary text-white py-5 px-8 font-sans text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-primary-container transition-colors duration-300 shadow-xl shadow-primary/10 block text-center'
                    >
                      Proceed to Checkout
                    </Link>
                    <p className='text-[11px] text-on-surface-variant/70 text-center leading-relaxed'>
                      Complimentary shipping on orders above ₦ 500,000. Secure checkout powered by
                      Dar Safeera global logistics.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
