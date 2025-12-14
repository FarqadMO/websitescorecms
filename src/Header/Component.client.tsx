'use client'
import clsx from 'clsx'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav, NavMenu, NavActions } from './Nav'
import { MobileNav } from './Nav/MobileNav'
import { cn } from '@/utilities/ui'

interface HeaderClientProps {
  data: Header
  siteIdentity?: {
      logo?: any
      title?: string
  }
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, siteIdentity }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const style = (data as any).style || 'default'
  const isSticky = (data as any).sticky ?? true
  const navItems = (data as any).navItems || []

  // Split logic
  const half = Math.ceil(navItems.length / 2)
  const leftItems = navItems.slice(0, half)
  const rightItems = navItems.slice(half)

  // Fake data objects for Split Navs
  const dataLeft = { ...data, navItems: leftItems }
  const dataRight = { ...data, navItems: rightItems }

  return (
    <header
        className={cn("w-full z-50 transition-all duration-300", {
            'fixed top-0 left-0 bg-background/80 backdrop-blur-md border-b': isSticky && isScrolled,
            'relative bg-transparent': !isSticky || !isScrolled,
            'py-4': !isScrolled,
            'py-2': isScrolled && isSticky,
        })}
        {...(theme ? { 'data-theme': theme } : {})}
    >
      <div className="container">
          {/* DEFAULT VARIANT */}
          {style === 'default' && (
            <div className="flex items-center justify-between">
                <Link href="/" className="flex shrink-0">
                    <div className="relative w-[150px] h-[50px] flex items-center overflow-hidden">
                        <Logo loading="eager" priority="high" className="invert dark:invert-0" data={siteIdentity} />
                    </div>
                </Link>
                <HeaderNav data={data} className="hidden md:flex" />
                <MobileNav data={data} siteIdentity={siteIdentity} />
            </div>
          )}

          {/* CENTERED VARIANT (Stacked on Desktop, Standard on Mobile) */}
          {style === 'centered' && (
             <div className="flex flex-col md:items-center gap-4">
                 <div className="flex items-center justify-between w-full md:justify-center">
                    {/* Mobile: Logo Left. Desktop: Logo Center */}
                    <Link href="/">
                        <div className="relative w-[150px] md:w-[200px] h-[50px] md:h-[60px] flex items-center overflow-hidden">
                            <Logo loading="eager" priority="high" className="invert dark:invert-0" data={siteIdentity} />
                        </div>
                    </Link>
                    <div className="md:hidden">
                        <MobileNav data={data} siteIdentity={siteIdentity} />
                    </div>
                </div>
                <HeaderNav data={data} className="hidden md:flex" />
             </div>
          )}

          {/* SPLIT VARIANT (Inline Centered on Desktop, Standard on Mobile) */}
          {style === 'split' && (
             <div className="flex items-center justify-between">
                <div className="hidden md:flex flex-1 justify-end pr-8">
                    <HeaderNav data={dataLeft} className="justify-end" />
                </div>

                <Link href="/" className="shrink-0 md:mx-4">
                    <div className="relative w-[150px] h-[50px] flex items-center justify-center overflow-hidden">
                         <Logo loading="eager" priority="high" className="invert dark:invert-0" data={siteIdentity} />
                    </div>
                </Link>

                <div className="md:hidden">
                    <MobileNav data={data} siteIdentity={siteIdentity} />
                </div>

                <div className="hidden md:flex flex-1 justify-start pl-8">
                     <HeaderNav data={dataRight} className="justify-start" />
                </div>
             </div>
          )}

          {/* MINIMAL VARIANT */}
          {style === 'minimal' && (
             <div className="flex items-center justify-between md:border md:border-border/50 md:rounded-full md:px-6 md:py-2 md:bg-background/50 md:backdrop-blur-sm md:shadow-sm px-2 gap-2">
                <Link href="/" className="flex shrink-0">
                    <div className="relative w-[100px] md:w-[120px] h-[35px] md:h-[40px] flex items-center overflow-hidden">
                        <Logo loading="eager" priority="high" className="invert dark:invert-0" data={siteIdentity} />
                    </div>
                </Link>
                <HeaderNav data={data} className="hidden md:flex" />
                <MobileNav data={data} siteIdentity={siteIdentity} />
             </div>
          )}

          {/* MODERN VARIANT (Spaced: Logo Left, Menu Center, Actions Right) */}
          {style === 'modern' && (
             <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
                {/* Left: Logo */}
                <Link href="/" className="flex shrink-0">
                    <div className="relative w-[150px] h-[50px] flex items-center overflow-hidden">
                        <Logo loading="eager" priority="high" className="invert dark:invert-0" data={siteIdentity} />
                    </div>
                </Link>

                {/* Center: Menu */}
                <div className="hidden md:flex justify-center">
                    <NavMenu navItems={navItems} />
                </div>

                {/* Right: Actions */}
                <div className="hidden md:flex justify-end">
                    <NavActions />
                </div>

                {/* Mobile Trigger (Right) */}
                <div className="md:hidden justify-self-end">
                     <MobileNav data={data} siteIdentity={siteIdentity} />
                </div>
             </div>
          )}
      </div>
    </header>
  )
}
