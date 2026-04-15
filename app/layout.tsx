import type { Metadata } from 'next';
import { Noto_Serif, Manrope } from 'next/font/google';
import './globals.css';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Dar Safeera | Luxury Modest Wear',
  description: 'Defining the future of luxury modest wear through heritage and innovation.',
  icons: {
    icon: '/logo-light.png'
  }
};

import { StoreProvider } from '@/components/StoreProvider';
import Navbar from '@/components/Navbar';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${notoSerif.variable} ${manrope.variable}`}>
      <body className='bg-[#fff8f7] text-[#241917] antialiased' suppressHydrationWarning>
        <StoreProvider>
          <Navbar />

          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
