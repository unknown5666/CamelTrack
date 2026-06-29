import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CamelTrack — Smart Health Monitoring for Camels',
  description: 'The world\'s first IoT health collar for camels. Real-time vitals, GPS, and AI-powered alerts — engineered for the desert. Abu Dhabi, UAE.',
  keywords: ['camel health monitoring', 'IoT collar', 'camel GPS tracking', 'GCC AgriTech', 'camel racing technology'],
  openGraph: {
    title: 'CamelTrack — Know Before It\'s Too Late',
    description: 'Real-time vitals, GPS, and AI-powered alerts for camels. Engineered for the desert.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;0,9..40,900;1,9..40,300&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  )
}
