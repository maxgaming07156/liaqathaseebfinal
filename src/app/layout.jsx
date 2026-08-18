import '../styles/global.css'
import ScrollReveal from '../components/ScrollReveal'

export const metadata = {
  title: 'Liaqat Haseeb Travel & Tours — Premium Umrah Packages from Lahore',
  description: 'Trusted Lahore-based Umrah & Islamic travel house with 15+ years of experience. VIP, family and group Umrah packages with Saudi MoFA licensed service.',
}

export const viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="image"
          href="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1920&q=80"
          fetchPriority="high"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <ScrollReveal />
        {children}
      </body>
    </html>
  )
}
