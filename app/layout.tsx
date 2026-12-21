import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Great Conversation Network | GCN',
  description: 'Honest conversations with the founders and operators building African business, plus practical masterclasses and advisory.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      <link rel="stylesheet" href="/application.cdn.bbcmaestro.com/packs/css/4dXVg4NDVr9d.css"/>
      <link rel="stylesheet" href="/gcn/landing.css"/>
      <link rel="stylesheet" href="/gcn/mockup-pages.css"/>
      <link rel="stylesheet" href="/gcn/ten-questions.css"/>
      <link rel="stylesheet" href="/gcn/masterclass-dialog.css"/>
      <link rel="stylesheet" href="/gcn/advisory.css"/>
      <link rel="stylesheet" href="/gcn/who-we-are.css"/>
      <link rel="stylesheet" href="/gcn/people.css"/>
      <link rel="stylesheet" href="/gcn/partnership.css"/>
      <link rel="stylesheet" href="/gcn/operators.css"/>
      <link rel="stylesheet" href="/gcn/contact.css"/>
    </head>
    <body className="gcn-mockup-page">
      {children}
      <Script src="/gcn/landing.js" strategy="afterInteractive"/>
      <Script src="/gcn/mockup-pages.js" strategy="afterInteractive"/>
      <Script src="/gcn/masterclass-dialog.js" strategy="afterInteractive"/>
      <Script src="/gcn/advisory-enquiry.js" strategy="afterInteractive"/>
      <Script src="/gcn/contact-enquiry.js" strategy="afterInteractive"/>
    </body>
  </html>
}




