'use client';

import React, { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, ChevronDown, ArrowUpDown, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

import { products } from '@/lib/products';
import { useStoreContext } from '@/components/StoreProvider';
import { useProductFilters } from '@/hooks/useProductFilters';

function CollectionsContent() {
  const { toggleWishlist, wishlist, addToBag, bag, updateQuantity } = useStoreContext();

  const {
    filters,
    activeDropdown,
    setActiveDropdown,
    uniqueOptions,
    filteredProducts,
    updateFilter
  } = useProductFilters();

  const getBagItem = (productId: string) => {
    return bag.find((item) => item.id === productId);
  };

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='flex-grow pt-32 px-6 md:px-12 max-w-[1600px] mx-auto w-full'>
        <Breadcrumb items={[{ label: 'Collections' }]} />

        {/* Header Section */}
        <header className='mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8'>
          <div className='max-w-2xl'>
            <span className='text-[10px] font-bold tracking-[0.3em] text-primary/60 uppercase mb-4 block'>
              Curated Series
            </span>
            <h1 className='text-5xl md:text-6xl font-serif text-primary -tracking-[0.02em] leading-tight'>
              Spring Collections
            </h1>
            <p className='mt-6 text-lg text-on-surface-variant max-w-lg'>
              A meticulous exploration of movement and silhouette, where traditional heritage meets
              contemporary architectural grace.
            </p>
          </div>

          <div className='flex flex-wrap gap-8 items-center font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-primary border-b border-primary/10 pb-4 w-full md:w-auto relative'>
            {(['Collection', 'Color', 'Fabric'] as const).map((filterType) => (
              <div key={filterType} className='relative group'>
                <div
                  onClick={() => setActiveDropdown(activeDropdown === filterType ? null : filterType)}
                  className='flex items-center gap-2 cursor-pointer hover:text-primary-container transition-colors'
                >
                  <span className="capitalize">{filterType}{filters[filterType] ? `: ${filters[filterType]}` : ''}</span>
                  <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === filterType ? 'rotate-180' : ''}`} />
                </div>
                
                {activeDropdown === filterType && (
                  <div className='absolute top-full left-0 mt-4 bg-white border border-primary/10 shadow-xl z-50 min-w-48 overflow-hidden'>
                    <div
                      onClick={() => updateFilter(filterType, '')}
                      className='px-6 py-4 hover:bg-surface-container-low cursor-pointer transition-colors border-b border-primary/5'
                    >
                      All
                    </div>
                    {uniqueOptions[filterType as keyof typeof uniqueOptions].map((opt) => (
                      <div
                        key={opt}
                        onClick={() => updateFilter(filterType, opt)}
                        className={`px-6 py-4 hover:bg-surface-container-low cursor-pointer transition-colors capitalize ${filters[filterType]?.toLowerCase() === opt.toLowerCase() ? 'bg-surface-container text-primary font-bold' : ''}`}
                      >
                        {opt}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className='md:ml-auto flex items-center gap-2 cursor-pointer hover:text-primary-container transition-colors'>
              <span>Sort by: Featured</span>
              <ArrowUpDown size={14} />
            </div>
          </div>
        </header>

        {/* Product Grid */}
        <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12 pb-32'>
          {filteredProducts.map((product, index) => {
            const bagItem = getBagItem(product.id);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`group flex flex-col gap-6 ${index % 3 === 1 ? 'lg:mt-24' : ''}`}
              >
                <div className='relative aspect-[4/5] bg-surface-container-low overflow-hidden'>
                  <Link href={`/product/${product.id}`}>
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className='object-cover transition-transform duration-700 group-hover:scale-[1.02]'
                      referrerPolicy='no-referrer'
                    />
                  </Link>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className='absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-surface/40 backdrop-blur-md text-primary hover:bg-surface/80 transition-all z-10'
                  >
                    <Heart
                      size={18}
                      strokeWidth={1.5}
                      fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}
                    />
                  </button>

                  {/* Hover Actions */}
                  <div className='absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-6 bg-gradient-to-t from-primary/80 to-transparent z-10'>
                    {bagItem ? (
                      <div className='flex items-center justify-between bg-white px-4 py-3 rounded-none'>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            updateQuantity(product.id, bagItem.selectedSize, -1);
                          }}
                          className='text-primary hover:opacity-60 transition-opacity'
                        >
                          <Minus size={16} />
                        </button>
                        <span className='text-[10px] font-bold font-sans text-primary uppercase tracking-[0.2em]'>
                          {bagItem.quantity} in bag
                        </span>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            updateQuantity(product.id, bagItem.selectedSize, 1);
                          }}
                          className='text-primary hover:opacity-60 transition-opacity'
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToBag(product, product.sizes[0])}
                        className='w-full bg-primary text-white py-4 font-sans text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-primary-container transition-colors'
                      >
                        Add to Bag
                      </button>
                    )}
                  </div>
                </div>
                <div className='flex justify-between items-start'>
                  <div>
                    <Link href={`/product/${product.id}`}>
                      <h3 className='text-xl font-serif text-primary hover:opacity-70 transition-opacity'>
                        {product.name}
                      </h3>
                    </Link>
                    <p className='text-[10px] text-on-surface-variant font-sans tracking-[0.2em] uppercase mt-1'>
                      {product.material}
                    </p>
                  </div>
                  <span className='text-lg font-medium text-primary'>₦ {product.price.toLocaleString()}</span>
                </div>
                <div className='flex gap-2'>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className='px-3 py-1 border text-[10px] font-bold transition-colors border-primary/10 text-primary/60 hover:border-primary hover:text-primary'
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* Pagination */}
        <div className='w-full flex flex-col items-center gap-6 pb-24 border-t border-primary/5 pt-12'>
          <p className='text-[10px] font-sans tracking-[0.2em] uppercase text-on-surface-variant'>
            Showing {filteredProducts.length} of {products.length} Artifacts
          </p>
          <div className='w-64 h-[1px] bg-outline-variant/30 relative'>
            <div className='absolute left-0 top-0 h-full w-1/6 bg-primary'></div>
          </div>
          <button className='mt-4 px-12 py-4 border border-primary text-primary font-sans text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all duration-300'>
            Explore More
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center pt-32 text-primary font-sans text-xs uppercase tracking-[0.2em]">
        Loading Collections...
      </div>
    }>
      <CollectionsContent />
    </Suspense>
  );
}
