import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import React from 'react'

import type { Header } from '@/payload-types'

import { getLocale } from '@/utilities/getLocale'

export async function Header() {
  const locale = await getLocale()
  const headerData: Header = await getCachedGlobal('header', 1, locale)()
  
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

  return <HeaderClient data={headerData} siteIdentity={siteIdentity} />
}
