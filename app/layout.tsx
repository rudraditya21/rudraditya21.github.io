import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://rudraditya21.github.io'),
  title: 'Rudraditya Thakur — Portfolio',
  description: 'The work, open-source projects, research, and technical stack of Rudraditya Thakur.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Rudraditya Thakur',
    description: 'Work, open-source projects, research, and technical stack.',
    url: 'https://rudraditya21.github.io',
    siteName: 'Rudraditya Thakur',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rudraditya Thakur',
    description: 'Work, open-source projects, research, and technical stack.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>{children}</body>
    </html>
  );
}
