import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://rudraditya21.github.io'),
  title: 'Rudraditya Thakur — Portfolio',
  description: 'Portfolio Website',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Rudraditya Thakur',
    description: 'Portfolio Website',
    url: 'https://rudraditya21.github.io',
    siteName: 'Rudraditya Thakur',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rudraditya Thakur',
    description: 'Portfolio Website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark',
  themeColor: '#090909',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="min-w-80 bg-background bg-[radial-gradient(circle_at_8%_24%,rgba(72,88,110,.12),transparent_26rem),radial-gradient(circle_at_92%_48%,rgba(55,72,96,.1),transparent_30rem),radial-gradient(circle_at_18%_78%,rgba(68,82,104,.09),transparent_28rem)] bg-fixed font-sans text-base leading-[1.6] text-foreground antialiased max-[860px]:bg-scroll">{children}</body>
    </html>
  );
}
