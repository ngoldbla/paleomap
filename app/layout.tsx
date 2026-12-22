import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import { Providers } from '@/components/Providers'

export const metadata: Metadata = {
  title: 'PaleoMap - Continental Drift Visualization',
  description: 'Interactive paleomaps showing continental drift from Pangea to present day',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Providers>{children}</Providers>
        {/* Asks first; loads Vercel Web Analytics only after a yes. */}
        <Script src="/consent.js" strategy="afterInteractive" data-site="this site" data-privacy="/privacy" />
      </body>
    </html>
  )
}
