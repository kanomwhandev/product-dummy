import './globals.css'
import { Press_Start_2P } from 'next/font/google';
import React from 'react'

// Load Google Font: Inter
const pixel = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (  
    <html lang="en" suppressHydrationWarning>
      <body className={`${pixel.variable} font-sans`}>
          <main>{children}</main>
      </body>
    </html>
  )
}   