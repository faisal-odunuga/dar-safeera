'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, ArrowRight, Plus, Minus, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '@/components/Footer';

import { useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { useStoreContext } from '@/components/StoreProvider';
import Breadcrumb from '@/components/Breadcrumb';

export default function ProductDetailPage() {
  const params = useParams();
  const { toggleWishlist, wishlist, addToBag } = useStoreContext();

  const product = products.find((p) => p.id === params.slug) || products[0];
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='flex-grow pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-screen-2xl mx-auto w-full'>
        <Breadcrumb
          items={[{ label: 'Collections', href: '/collections' }, { label: product.name }]}
        />

        <div className='grid grid-cols-12 gap-8 lg:gap-16'>
          {/* Gallery Section */}
          <div className='col-span-12 lg:col-span-7 flex flex-col gap-8'>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className='relative aspect-[4/5] bg-surface-container-low overflow-hidden'
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className='object-cover'
                referrerPolicy='no-referrer'
                priority
              />
              <div className='absolute top-6 right-6'>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className='w-12 h-12 rounded-full bg-surface/80 backdrop-blur-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300'
                >
                  <Heart
                    size={20}
                    strokeWidth={1.5}
                    fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </motion.div>

            <div className='grid grid-cols-2 gap-4 md:gap-8'>
              {product.images.slice(1).map((img, idx) => (
                <div
                  key={idx}
                  className={`aspect-[4/5] bg-surface-container-low relative ${idx === 1 ? 'mt-12' : ''}`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} detail ${idx + 1}`}
                    fill
                    className='object-cover'
                    referrerPolicy='no-referrer'
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details Section */}
          <div className='col-span-12 lg:col-span-5 flex flex-col pt-4'>
            <nav className='flex gap-2 text-[10px] text-on-surface-variant mb-8 font-sans tracking-[0.2em] uppercase font-bold'>
              <Link href='/archive' className='hover:text-primary'>
                Archive
              </Link>
              <span>/</span>
              <span className='text-primary'>{product.category}</span>
            </nav>

            <h1 className='text-5xl lg:text-6xl font-serif text-primary leading-tight -tracking-[0.02em] mb-4'>
              {product.name}
            </h1>
            <p className='text-2xl text-secondary font-serif mb-12'>₦ {product.price.toLocaleString()}</p>

            <div className='space-y-12'>
              <section>
                <h3 className='font-sans uppercase tracking-[0.2em] text-[10px] font-bold text-on-surface-variant mb-4'>
                  Description
                </h3>
                <p className='text-lg leading-relaxed text-on-surface/80 max-w-md'>
                  {product.description}
                </p>
              </section>

              <section>
                <div className='flex justify-between items-end mb-4'>
                  <h3 className='font-sans uppercase tracking-[0.2em] text-[10px] font-bold text-on-surface-variant'>
                    Select Size
                  </h3>
                  <button className='text-[10px] uppercase tracking-[0.2em] font-bold border-b border-outline-variant pb-1 text-on-surface-variant hover:text-primary transition-colors'>
                    Size Guide
                  </button>
                </div>
                <div className='flex flex-wrap gap-3'>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 text-[10px] font-sans font-bold uppercase tracking-[0.2em] border transition-all ${
                        selectedSize === size
                          ? 'bg-primary text-white border-primary'
                          : 'bg-surface-container-high text-on-surface hover:bg-surface-variant border-transparent'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </section>

              <div className='flex flex-col gap-4'>
                <button
                  onClick={() => addToBag(product, selectedSize)}
                  className='w-full py-5 bg-primary text-white font-sans font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-primary-container transition-all duration-300 flex items-center justify-center gap-2'
                >
                  Add to Shopping Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className='w-full py-5 border border-primary/20 text-primary font-sans font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-surface-container-low transition-all duration-300'
                >
                  {wishlist.includes(product.id) ? 'Remove from Wishlist' : 'Save to Wishlist'}
                </button>
              </div>

              <div className='space-y-6 pt-8 border-t border-outline-variant/30'>
                <details className='group'>
                  <summary className='flex justify-between items-center cursor-pointer list-none'>
                    <span className='font-sans uppercase tracking-[0.2em] text-[10px] font-bold'>
                      Fabric & Care
                    </span>
                    <ChevronDown size={16} className='transition-transform group-open:rotate-180' />
                  </summary>
                  <div className='pt-4 text-sm text-on-surface-variant leading-relaxed'>
                    {product.details.fabric}
                  </div>
                </details>
                <details className='group'>
                  <summary className='flex justify-between items-center cursor-pointer list-none'>
                    <span className='font-sans uppercase tracking-[0.2em] text-[10px] font-bold'>
                      Shipping & Delivery
                    </span>
                    <ChevronDown size={16} className='transition-transform group-open:rotate-180' />
                  </summary>
                  <div className='pt-4 text-sm text-on-surface-variant leading-relaxed'>
                    {product.details.shipping}
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Spotlight */}
        <section className='mt-32'>
          <div className='bg-surface-container-low p-8 md:p-12 lg:p-24 grid grid-cols-12 items-center gap-8 md:gap-16'>
            <div className='col-span-12 md:col-span-6 order-2 md:order-1'>
              <h2 className='text-4xl md:text-5xl mb-8 leading-tight'>
                Crafting the <br />
                Modern Heirloom
              </h2>
              <p className='text-lg text-on-surface-variant max-w-md leading-relaxed mb-8'>
                Our designs are inspired by the timeless geometry of traditional silhouettes,
                reimagined for the global stage. Every stitch represents our commitment to
                preserving heritage through innovation.
              </p>
              <Link href='/about' className='inline-flex items-center gap-4 group'>
                <span className='font-sans uppercase tracking-[0.2em] text-[10px] font-bold border-b border-primary pb-1'>
                  Discover Our Story
                </span>
                <ArrowRight size={16} className='group-hover:translate-x-2 transition-transform' />
              </Link>
            </div>
            <div className='col-span-12 md:col-span-6 order-1 md:order-2'>
              <div className='aspect-square bg-surface-container-highest relative'>
                <Image
                  src='/products/green_abaya.png'
                  alt='Atelier'
                  fill
                  className='object-cover'
                  referrerPolicy='no-referrer'
                />
              </div>
            </div>
          </div>
        </section>

        {/* Related Pieces */}
        <section className='mt-32'>
          <h2 className='text-3xl mb-12'>Complete the Look</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {[
              {
                name: 'Desert Bloom Silk Hijab',
                category: 'Accessories',
                price: '₦ 200,000',
                image: '/products/red_abaya.png',
              },
              {
                name: 'The Oasis Tote',
                category: 'Leather Goods',
                price: '₦ 250,000',
                image: '/products/blue_abaya.png',
              },
              {
                name: 'Woven Sand Kaftan',
                category: 'Archive',
                price: '₦ 220,000',
                image: '/products/green_abaya.png',
              },
            ].map((item) => (
              <div key={item.name} className='group'>
                <div className='aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative'>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className='object-cover group-hover:scale-105 transition-transform duration-500'
                    referrerPolicy='no-referrer'
                  />
                </div>
                <p className='font-sans uppercase tracking-[0.2em] text-[10px] font-bold text-on-surface-variant mb-2'>
                  {item.category}
                </p>
                <h4 className='font-serif text-lg mb-1'>{item.name}</h4>
                <p className='text-sm opacity-70'>{item.price}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
