'use client'

import { CaretDownIcon, ListIcon, XIcon } from '@phosphor-icons/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { navLinks } from '@/lib/site'
import { MoreMenu } from './MoreMenu'
import { useHideOnScroll } from './useHideOnScroll'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)
  const scrolledAway = useHideOnScroll()
  const hidden = scrolledAway && !open

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const link = ({ href, label }: (typeof navLinks)[number]) => {
    const current = href === '/' ? pathname === '/' : pathname.startsWith(href)
    return (
      <li key={href}>
        <Link
          href={href}
          onClick={close}
          aria-current={current ? 'page' : undefined}
          className="group relative flex min-h-11 items-center px-3 text-small text-muted hover:text-ink aria-[current=page]:text-ink"
        >
          {label}
          {/* The current page is circled by hand. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 inset-y-1 hidden h-9 w-full fill-none stroke-accent group-aria-[current=page]:block"
          >
            <path
              d="M18 7C45 1 90 3 96 18C101 33 62 39 38 37C12 35 0 28 4 18C8 8 30 4 64 6"
              vectorEffect="non-scaling-stroke"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </Link>
      </li>
    )
  }

  return (
    <header
      data-hidden={hidden || undefined}
      className="group/bar pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-end px-4 pt-3 transition-transform duration-500 ease-out focus-within:translate-y-0 data-hidden:-translate-y-[120%] motion-reduce:transition-none md:justify-center"
    >
      <nav ref={nav} aria-label="Main" className="pointer-events-auto relative">
        {/* The bar's outline is one pen stroke that redraws each time the bar returns. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 60"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible fill-paper stroke-ink transition-[clip-path] delay-150 duration-700 ease-out [clip-path:inset(-8px_-8px_-8px_-8px)] group-data-hidden/bar:delay-500 group-data-hidden/bar:duration-0 group-data-hidden/bar:[clip-path:inset(-8px_100%_-8px_-8px)] motion-reduce:transition-none"
        >
          <path
            d="M34 3C200 0 420 4 566 3C597 4 601 54 566 56C410 60 190 55 34 57C3 55 0 8 44 2"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="relative flex items-center gap-1 px-3 py-1">
          <ul className="hidden items-center gap-1 md:flex">{navLinks.map(link)}</ul>
          <span aria-hidden="true" className="mx-1 hidden h-5 w-px rotate-12 bg-muted md:block" />
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen((value) => !value)}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-base px-3 text-small text-muted hover:text-ink"
          >
            {open ? (
              <XIcon aria-hidden className="md:hidden" />
            ) : (
              <ListIcon aria-hidden className="md:hidden" />
            )}
            <span className="md:hidden">Menu</span>
            <span className="hidden md:inline">More</span>
            <CaretDownIcon aria-hidden className={`hidden md:block ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
        {open && (
          <div
            id="main-menu"
            data-lenis-prevent
            className="absolute top-full right-0 mt-3 w-[min(22rem,calc(100vw-2rem))] origin-top rounded-[1.75rem] bg-paper/75 backdrop-blur-md transition duration-300 ease-out starting:scale-95 starting:opacity-0 motion-reduce:transition-none md:right-auto md:left-1/2 md:w-[36rem] md:-translate-x-1/2"
          >
            {/* The same pen as the bar draws round the panel. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 400"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full overflow-visible fill-none stroke-ink/60"
            >
              <path
                d="M30 2C200 0 420 3 572 2C592 3 598 12 598 30C600 150 597 270 598 372C598 392 590 398 570 398C400 400 180 397 28 398C8 398 2 390 2 370C0 260 3 130 2 28C3 10 14 1 52 1"
                vectorEffect="non-scaling-stroke"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="relative max-h-[calc(100dvh-6rem)] overflow-y-auto p-5">
              <ul className="mb-4 grid grid-cols-3 pb-3 md:hidden">{navLinks.map(link)}</ul>
              <MoreMenu onNavigate={close} />
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
