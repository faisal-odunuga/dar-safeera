'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '@/components/Footer';

import { products } from '@/lib/products';

export default function HomePage() {
  const curatedProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">

      <main className="flex-grow">
        {/* Hero Section */}
        <header className="relative min-h-screen flex items-center overflow-hidden bg-surface-container-low pt-20">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-12 gap-6 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="col-span-12 lg:col-span-5 z-10"
            >
              <span className="block font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-primary-container mb-6">
                Autumn/Winter 2024
              </span>
              <h1 className="text-6xl md:text-8xl lg:text-9xl leading-[0.9] -tracking-[0.04em] text-primary mb-8">
                Ethereal<br />Modesty.
              </h1>
              <p className="text-lg text-on-surface-variant max-w-sm leading-relaxed mb-10">
                Exploring the intersection of ancestral tradition and contemporary silhouettes. Exquisite abayas meticulously crafted for the elegant woman.
              </p>
              <Link 
                href="/collections" 
                className="inline-flex items-center px-10 py-5 bg-primary text-white font-sans text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary-container transition-all duration-300 group"
              >
                Explore the Collection
                <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <div className="col-span-12 lg:col-span-7 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="aspect-[4/5] w-full bg-surface-container overflow-hidden"
              >
                <Image
                  src="/products/blue_abaya.png"
                  alt="Editorial portrait"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                  priority
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-12 -left-12 hidden xl:block w-64 aspect-[3/4] bg-white p-2 border border-surface-container-highest shadow-2xl"
              >
                <div className="relative w-full h-full">
                  <Image
                    src="/products/black_abaya.png"
                    alt="Abaya Detail shot"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </header>

        {/* Curated Collections */}
        <section className="py-32 bg-surface">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl -tracking-tight text-primary mb-4">Curated Stories</h2>
                <div className="h-0.5 w-24 bg-primary"></div>
              </div>
              <Link href="/collections" className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-primary border-b border-primary pb-2 hover:opacity-70 transition-opacity">
                View all narratives
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
              {curatedProducts.map((product, index) => (
                <motion.div 
                  key={product.id}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 30 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`group ${index === 1 ? 'md:mt-24' : ''}`}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-8 relative">
                    <Link href={`/product/${product.id}`}>
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </Link>
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <span className="bg-white/90 px-6 py-3 font-sans text-[10px] tracking-[0.2em] font-bold text-primary uppercase">Discover</span>
                    </div>
                  </div>
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant mb-2 block">Edition 0{index + 1}</span>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="text-2xl text-primary mb-2 hover:opacity-70 transition-opacity">{product.name}</h3>
                  </Link>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{product.material}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Craftsmanship Section */}
        <section className="py-32 bg-surface-container-low">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-12 gap-12 items-center">
            <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
              <div className="relative lg:pr-12">
                <div className="aspect-[16/9] overflow-hidden bg-surface-container mb-6 relative">
                  <Image
                    src="/products/red_abaya.png"
                    alt="Red Abaya Craftsmanship"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="absolute -right-4 -bottom-12 w-1/2 aspect-square border-4 border-surface p-2 bg-white hidden md:block"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src="/products/blue_abaya.png"
                      alt="Blue Abaya Detail"
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8 order-1 lg:order-2">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-on-surface-variant mb-6 block">Our Heritage</span>
              <h2 className="text-4xl md:text-5xl -tracking-tight text-primary mb-8 leading-tight">The Soul of the Stitch.</h2>
              <div className="space-y-6 text-on-surface-variant leading-relaxed">
                <p>At Dar Safeera, we believe that an abaya is more than just a garment; it is an architectural space that carries history, values, and identity.</p>
                <p>Every piece is born in our atelier, where master craftsmen spend upwards of 60 hours on a single creation. We source our textiles from the world&apos;s most prestigious mills.</p>
                <p className="font-serif italic text-xl text-primary">&quot;Fashion is fleeting, but the dignity of craftsmanship remains eternal.&quot;</p>
              </div>
              <button className="mt-12 text-primary font-sans text-[10px] uppercase tracking-[0.2em] font-bold border-b border-primary-container pb-2 hover:opacity-70 transition-opacity">
                Meet our artisans
              </button>
            </div>
          </div>
        </section>

        {/* Bespoke Invitation */}
        <section className="py-40 bg-surface relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-serif text-surface-container opacity-50 whitespace-nowrap select-none pointer-events-none uppercase tracking-[0.2em]">
            Dar Safeera
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
            <h2 className="text-4xl md:text-5xl text-primary mb-8">Personalized Perfection</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-12">
              Experience our Bespoke Service. From initial sketch to final fitting, we collaborate with you to create a one-of-a-kind masterpiece tailored to your exact measurements and aesthetic desires.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="px-12 py-5 bg-primary text-white font-sans text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary-container transition-all">
                Book a Consultation
              </button>
              <button className="px-12 py-5 border border-primary-container text-primary font-sans text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-surface-container-low transition-all">
                The Bespoke Process
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
