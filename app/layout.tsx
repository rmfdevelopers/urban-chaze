import { Outfit, Sora } from 'next/font/google';
import './globals.css';

const headingFont = Outfit({ 
  subsets: ['latin'], 
  variable: '--font-heading',
  weight: ['400', '700', '900']
});

const bodyFont = Sora({ 
  subsets: ['latin'], 
  variable: '--font-body',
  weight: ['300', '400', '600']
});

export const metadata = {
  title: 'Urban Chaze | Bold Taste. Soft Soul.',
  description: "Lagos' premier food vendor crafting well-portioned, fresh, and soulful meals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}