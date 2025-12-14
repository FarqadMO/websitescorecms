import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'

import { getPayload } from 'payload'
import configPromise from '@payload-config'

import { getLocale } from '@/utilities/getLocale'

export async function Footer() {
  const locale = await getLocale()
  const footerData: Footer = await getCachedGlobal('footer', 1, locale)()
  
  let siteIdentity: { logo: any; title: string } = { logo: null, title: 'Payload' }
  try {
    const payload = await getPayload({ config: configPromise })
    // @ts-ignore
    const siteSettings = await payload.findGlobal({
        slug: 'site-settings',
        depth: 1,
        locale,
    })
    siteIdentity = {
        logo: siteSettings?.logo,
        title: (siteSettings?.siteTitle as string) || 'Website'
    }
  } catch (e) {
      // ignore
  }

  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-8 gap-8 flex flex-col md:flex-row md:justify-between">
        <Link className="flex items-center" href="/">
          <div className="relative h-12 w-48">
             <Logo data={siteIdentity} />
          </div>
        </Link>

        <div className="flex flex-col-reverse items-start md:flex-row gap-4 md:items-center">
          <ThemeSelector />
          <nav className="flex flex-col md:flex-row gap-4">
            {navItems.map(({ link }, i) => {
              return <CMSLink className="text-white" key={i} {...link} />
            })}
          </nav>
        </div>
      </div>
    </footer>
  )
}
