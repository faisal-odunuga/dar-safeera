'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CreditCard, ShieldCheck } from 'lucide-react';
import Footer from '@/components/Footer';
import { useStoreContext } from '@/components/StoreProvider';
import Breadcrumb from '@/components/Breadcrumb';

export default function CheckoutPage() {
  const { bag } = useStoreContext();
  const subtotal = bag.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 5000; // Fixed shipping for demo
  const total = subtotal + shipping;

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='flex-grow pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-screen-2xl mx-auto w-full'>
        <Breadcrumb items={[{ label: 'Shopping Bag', href: '/bag' }, { label: 'Checkout' }]} />

        <header className='mb-16'>
          <h1 className='text-5xl md:text-6xl font-serif tracking-tight text-primary'>Checkout</h1>
          <p className='text-on-surface-variant mt-4 font-sans tracking-wide'>
            Finalizing your selection from the Dar Safeera archive.
          </p>
        </header>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-20'>
          {/* Left Column: Form Steps */}
          <div className='lg:col-span-7 space-y-24'>
            {/* Shipping Information */}
            <section>
              <div className='flex items-center gap-4 mb-10'>
                <span className='text-[10px] font-bold tracking-[0.3em] text-on-surface-variant uppercase'>
                  01
                </span>
                <h2 className='text-2xl font-serif italic'>Shipping Information</h2>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10'>
                {[
                  { label: 'First Name', placeholder: 'Enter first name' },
                  { label: 'Last Name', placeholder: 'Enter last name' },
                  { label: 'Address', placeholder: 'Street address, apartment, suite', full: true },
                  { label: 'City', placeholder: 'Lagos' },
                  { label: 'State', placeholder: 'Lagos State' },
                ].map((field) => (
                  <div
                    key={field.label}
                    className={`space-y-1 ${field.full ? 'md:col-span-2' : ''}`}
                  >
                    <label className='text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold font-sans'>
                      {field.label}
                    </label>
                    <input
                      type='text'
                      placeholder={field.placeholder}
                      className='border-b border-primary/20 bg-transparent w-full py-3 focus:outline-none focus:border-primary transition-all placeholder:text-primary/20'
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Shipping Method */}
            <section>
              <div className='flex items-center gap-4 mb-10'>
                <span className='text-[10px] font-bold tracking-[0.3em] text-on-surface-variant uppercase'>
                  02
                </span>
                <h2 className='text-2xl font-serif italic'>Shipping Method</h2>
              </div>
              <div className='space-y-4'>
                <label className='flex items-center justify-between p-6 bg-surface-container-low cursor-pointer group transition-all duration-300'>
                  <div className='flex items-center gap-4'>
                    <input
                      type='radio'
                      name='shipping'
                      defaultChecked
                      className='text-primary focus:ring-primary'
                    />
                    <div>
                      <p className='font-sans font-bold text-sm'>Standard Delivery</p>
                      <p className='text-xs text-on-surface-variant'>3-5 business days</p>
                    </div>
                  </div>
                  <span className='font-serif italic text-primary'>₦5,000</span>
                </label>
                <label className='flex items-center justify-between p-6 bg-white border border-outline-variant/15 cursor-pointer group transition-all duration-300'>
                  <div className='flex items-center gap-4'>
                    <input
                      type='radio'
                      name='shipping'
                      className='text-primary focus:ring-primary'
                    />
                    <div>
                      <p className='font-sans font-bold text-sm'>Priority Courier</p>
                      <p className='text-xs text-on-surface-variant'>Next business day</p>
                    </div>
                  </div>
                  <span className='font-serif italic text-primary'>₦12,500</span>
                </label>
              </div>
            </section>

            {/* Payment Details */}
            <section>
              <div className='flex items-center gap-4 mb-10'>
                <span className='text-[10px] font-bold tracking-[0.3em] text-on-surface-variant uppercase'>
                  03
                </span>
                <h2 className='text-2xl font-serif italic'>Payment Details</h2>
              </div>
              <div className='bg-surface-container-low p-8 space-y-10'>
                <div className='space-y-1'>
                  <label className='text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold font-sans'>
                    Card Number
                  </label>
                  <div className='relative'>
                    <input
                      type='text'
                      placeholder='0000 0000 0000 0000'
                      className='border-b border-primary/20 bg-transparent w-full py-3 focus:outline-none focus:border-primary transition-all placeholder:text-primary/20'
                    />
                    <div className='absolute right-0 bottom-3'>
                      <CreditCard size={20} className='text-primary/40' />
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-2 gap-12'>
                  <div className='space-y-1'>
                    <label className='text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold font-sans'>
                      Expiry Date
                    </label>
                    <input
                      type='text'
                      placeholder='MM/YY'
                      className='border-b border-primary/20 bg-transparent w-full py-3 focus:outline-none focus:border-primary transition-all placeholder:text-primary/20'
                    />
                  </div>
                  <div className='space-y-1'>
                    <label className='text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold font-sans'>
                      CVV
                    </label>
                    <input
                      type='text'
                      placeholder='***'
                      className='border-b border-primary/20 bg-transparent w-full py-3 focus:outline-none focus:border-primary transition-all placeholder:text-primary/20'
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className='hidden lg:block pt-10'>
              <Link
                href='/order-confirmed'
                className='w-full py-6 bg-primary-container text-white font-sans font-bold text-[10px] tracking-[0.3em] uppercase hover:bg-primary transition-all duration-300 block text-center'
              >
                Place Order
              </Link>
              <p className='text-center text-[10px] text-on-surface-variant mt-6 uppercase tracking-[0.2em] font-bold'>
                By placing order, you agree to our terms of archival service.
              </p>
            </div>
          </div>

          {/* Right Column: Sticky Summary */}
          <div className='lg:col-span-5'>
            <div className='sticky top-32 space-y-8'>
              <div className='bg-surface-container-low p-10'>
                <h3 className='text-xl font-serif mb-8 border-b border-outline-variant/20 pb-4'>
                  Order Summary
                </h3>
                <div className='space-y-8 mb-10'>
                  {bag.map((item) => (
                    <div key={`${item.id}-${item.selectedSize}`} className='flex gap-6 items-start'>
                      <div className='w-20 aspect-[4/5] bg-white overflow-hidden relative'>
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          fill
                          className='object-cover grayscale-[0.2]'
                          referrerPolicy='no-referrer'
                        />
                      </div>
                      <div className='flex-grow'>
                        <p className='font-serif text-primary'>{item.name}</p>
                        <p className='text-[10px] text-on-surface-variant font-bold uppercase tracking-[0.2em] mt-1'>
                          Size: {item.selectedSize} x {item.quantity}
                        </p>
                        <p className='mt-2 font-sans text-sm'>
                          ₦ {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className='space-y-4 pt-8 border-t border-outline-variant/20'>
                  <div className='flex justify-between text-sm font-sans'>
                    <span className='text-on-surface-variant font-bold uppercase tracking-[0.2em] text-[10px]'>
                      Subtotal
                    </span>
                    <span>₦ {subtotal.toLocaleString()}</span>
                  </div>
                  <div className='flex justify-between text-sm font-sans'>
                    <span className='text-on-surface-variant font-bold uppercase tracking-[0.2em] text-[10px]'>
                      Shipping
                    </span>
                    <span>₦ {shipping.toLocaleString()}</span>
                  </div>
                  <div className='flex justify-between pt-6 mt-4 border-t border-primary/10'>
                    <span className='text-primary font-serif italic text-lg'>Total</span>
                    <span className='text-primary font-serif italic text-2xl tracking-tighter'>
                      ₦ {total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
              <div className='flex items-center gap-4 p-6 bg-white border border-primary/5'>
                <ShieldCheck size={24} className='text-secondary' />
                <p className='text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant'>
                  Secure checkout with Dar Safeera archival encryption.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
