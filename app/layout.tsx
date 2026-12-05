import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Havenly — Handpicked Homes & Places Worth Living',
  description:
    'We look beyond square footage and addresses to find homes with character, comfort, and a true sense of place.',
  openGraph: {
    title: 'Havenly — Handpicked Homes & Places Worth Living',
    description:
      'We look beyond square footage and addresses to find homes with character, comfort, and a true sense of place.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Havenly — Handpicked Homes & Places Worth Living',
    description:
      'We look beyond square footage and addresses to find homes with character, comfort, and a true sense of place.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="font-sans antialiased bg-[#F4F4F2] text-[#1A1A18]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
