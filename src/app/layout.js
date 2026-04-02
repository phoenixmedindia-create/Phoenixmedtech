import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Phoenix Medtech India Pvt Ltd | Sole Importer of TOP Corporation, Japan',
  description: 'Phoenix Medtech India Pvt Ltd is the sole authorized importer of TOP Corporation (Tokyo, Japan) medical devices in India. Premium syringes, pain management, enteral feeding, ophthalmic instruments and more.',
  keywords: 'Phoenix Medtech, TOP Corporation, medical devices India, syringes, pain management, enteral feeding, ophthalmic instruments, sole importer Japan',
  openGraph: {
    title: 'Phoenix Medtech India Pvt Ltd',
    description: 'Sole Authorized Importer of TOP Corporation, Japan — Premium Medical Devices for Healthcare Professionals',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
