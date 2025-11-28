import type { Metadata, Viewport } from 'next';
import { SITE_NAME, SITE_URL, OWNER_NAME } from '@/lib/constants';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import StickyContactButtons from '@/components/common/StickyContactButtons';
import './globals.css';

const siteDescription = `Dịch vụ xe riêng và đưa đón sân bay Phú Quốc. Anh Nhân, tài xế địa phương, cung cấp các tour riêng và đưa đón khách sạn, resort. Đặt xe ngay!`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Dịch vụ xe riêng & Tour tại Phú Quốc`,
    template: `%s | ${SITE_NAME}`,
  },
  description: siteDescription,
  openGraph: {
    title: `${SITE_NAME} - Dịch vụ xe riêng & Tour tại Phú Quốc`,
    description: siteDescription,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: '/og-image.jpg', // Should be replaced with an actual image
        width: 1200,
        height: 630,
        alt: `Xe riêng và tài xế ${OWNER_NAME} tại Phú Quốc`,
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} - Dịch vụ xe riêng & Tour tại Phú Quốc`,
    description: siteDescription,
    images: ['/og-image.jpg'], // Should be replaced with an actual image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#008080',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <StickyContactButtons />
        <Toaster />
      </body>
    </html>
  );
}
