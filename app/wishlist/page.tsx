'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, X, Heart, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

import { products } from '@/lib/products';
import { useStoreContext } from '@/components/StoreProvider';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToBag, bag, updateQuantity } = useStoreContext();

  const wishlistItems = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full'>
        <Breadcrumb items={[{ label: 'Wishlist' }]} />

        <header className='mb-16'>
          <h1 className='text-5xl font-serif text-primary tracking-tight mb-2'>Wishlist</h1>
          <p className='text-on-surface-variant font-sans text-lg'>
            {wishlistItems.length} items saved to your archive
          </p>
        </header>

        {wishlistItems.length === 0 ? (
          <div className='text-center py-20'>
            <p className='text-on-surface-variant mb-8'>Your wishlist is empty.</p>
            <Link
              href='/collections'
              className='inline-flex items-center px-10 py-5 bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-primary-container transition-all'
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12'>
            {wishlistItems.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className='group flex flex-col gap-6'
              >
                <div className='relative aspect-[4/5] bg-surface-container-low overflow-hidden'>
                  <Link href={`/product/${product.id}`}>
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className='object-cover transition-transform duration-700 group-hover:scale-105'
                      referrerPolicy='no-referrer'
                    />
                  </Link>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className='absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-primary hover:bg-red-50 transition-all z-10'
                  >
                    <X size={14} />
                  </button>
                </div>
                <div className='space-y-4'>
                  <div className='flex justify-between items-start'>
                    <div>
                      <h3 className='text-xl font-serif text-primary'>{product.name}</h3>
                      <p className='text-[10px] text-on-surface-variant font-sans tracking-[0.2em] uppercase mt-1'>
                        {product.material}
                      </p>
                    </div>
                    <span className='text-lg font-medium text-primary'>
                      ₦ {product.price.toLocaleString()}
                    </span>
                  </div>
                  {(() => {
                    const bagItem = bag.find((item) => item.id === product.id);
                    if (bagItem) {
                      return (
                        <div className="flex items-center justify-between border border-primary/20 w-full">
                          <button
                            onClick={() => updateQuantity(bagItem.id, bagItem.selectedSize, -1)}
                            className="p-4 hover:bg-surface-container transition-colors text-primary"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="font-sans text-sm font-bold text-primary">
                            {bagItem.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(bagItem.id, bagItem.selectedSize, 1)}
                            className="p-4 hover:bg-surface-container transition-colors text-primary"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      );
                    }
                    return (
                      <button
                        onClick={() => addToBag(product, product.sizes[0])}
                        className='w-full py-4 bg-primary text-white font-sans text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-primary-container transition-all'
                      >
                        Add to Bag
                      </button>
                    );
                  })()}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
