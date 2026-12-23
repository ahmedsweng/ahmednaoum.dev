'use client'

import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

const options = [
  { value: 'system', label: 'System theme', Icon: DesktopIcon },
  { value: 'light', label: 'Light theme', Icon: SunIcon },
  { value: 'dark', label: 'Dark theme', Icon: MoonIcon },
]

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  // The saved choice is only known in the browser.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <fieldset className="flex gap-1">
      <legend className="sr-only">Theme</legend>
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={mounted && theme === value}
          onClick={() => setTheme(value)}
          className="ink-loop grid size-11 cursor-pointer place-items-center text-muted hover:text-ink aria-pressed:text-ink"
        >
          <Icon aria-hidden className="size-5" />
        </button>
      ))}
    </fieldset>
  )
}
