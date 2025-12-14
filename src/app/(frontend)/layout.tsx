import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import { ThemeConfigurationProvider } from '@/providers/Theme/ThemeConfigurationProvider'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={cn(GeistSans.variable, GeistMono.variable)} lang="en" suppressHydrationWarning>
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <ThemeConfigurationProvider>
            <Header />
            {children}
            <Footer />
          </ThemeConfigurationProvider>
        </Providers>
      </body>
    </html>
  )
}

import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function generateMetadata(): Promise<Metadata> {
  let title = 'Payload Website'
  try {
    const payload = await getPayload({ config: configPromise })
    // @ts-ignore
    const siteSettings = await payload.findGlobal({
        slug: 'site-settings',
        depth: 1,
    })
    if (siteSettings?.siteTitle) {
        title = siteSettings.siteTitle as string
    }
  } catch (e) {
      // ignore
  }

  return {
    title,
    metadataBase: new URL(getServerSideURL()),
    openGraph: mergeOpenGraph({
        title,
    }),
    twitter: {
      card: 'summary_large_image',
      creator: '@payloadcms',
    },
  }
}
