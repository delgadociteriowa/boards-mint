import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import AuthProvider from '@/components/user/AuthProvider';
import { Analytics } from '@vercel/analytics/next';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'BOARDS | Virtual board games online',
  description: 'Play classic board games now',
  icons: {
    icon: '/chess.svg',
  },
  keywords: [
    'classic games',
    'online chess',
    'online checkers',
    'virtual board games',
    'play chess',
    'play checkers',
    'free board games',
    'multiplayer chess',
    'chess app',
    'checkers app',
    'chess',
    'checkes',
  ],
  authors: [
    { name: 'Carlos Delgado', url: 'https://delgadociteriowa.github.io/main/' },
  ],
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <AuthProvider>
      <html lang='en'>
        <Providers>
          <body className={`${inter.variable} bg-stone-100 font-texts`}>
            <Header />
            <main>
              {children}
              <Analytics />
            </main>
            <Footer />
          </body>
        </Providers>
      </html>
    </AuthProvider>
  );
};

export default RootLayout;
