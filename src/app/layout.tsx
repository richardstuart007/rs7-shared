//==============================================================================================
//  1) DESCRIPTION
//    RootLayout — app root, wrapping every page in DevLayoutHeader
//
//    Parameters:
//      children — the page content to render below the dev header
//==============================================================================================

import type { Metadata } from 'next'
import './globals.css'
import { DevLayoutHeader } from '../UI/DevLayoutHeader'

export const metadata: Metadata = {
  title: 'rs7-shared test'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <DevLayoutHeader />
        {children}
      </body>
    </html>
  )
}
