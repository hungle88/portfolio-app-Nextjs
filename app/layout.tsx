import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '../components/navbar/Navbar';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'Hung Le | Frontend Engineer',
    template: '%s | Hung Le',
  },
  description:
    'Frontend Engineer specializing in React, React Native, TypeScript, and accessible, high-performance web experiences.',
  keywords: [
    'Hung Le',
    'Frontend Engineer',
    'React',
    'React Native',
    'Next.js',
    'TypeScript',
  ],
  authors: [{ name: 'Hung Le' }],
  creator: 'Hung Le',
  openGraph: {
    title: 'Hung Le | Frontend Engineer',
    description:
      'Building accessible, scalable web and mobile experiences with React and TypeScript.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Hung Le | Frontend Engineer',
    description:
      'Building accessible, scalable web and mobile experiences with React and TypeScript.',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en' className={`${poppins.className} h-full antialiased`}>
      <body className='min-h-full flex flex-col' suppressHydrationWarning>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
