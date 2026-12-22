import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { SiteHeader } from './SiteHeader'

vi.mock('next/navigation', () => ({ usePathname: () => '/projects' }))

it('marks the current page', () => {
  render(<SiteHeader />)
  expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page')
})

it('opens the More menu, then closes it with Escape and returns focus', async () => {
  const user = userEvent.setup()
  render(<SiteHeader />)
  const button = screen.getByRole('button', { name: /More/ })

  await user.click(button)
  expect(screen.getByRole('link', { name: /Analytics/ })).toHaveAttribute('href', '/analytics')
  expect(screen.getByRole('button', { name: 'Dark theme' })).toBeInTheDocument()
  await user.keyboard('{Escape}')

  expect(screen.queryByRole('link', { name: /Analytics/ })).not.toBeInTheDocument()
  expect(button).toHaveFocus()
})

it('hides on the way down and returns on the way up', () => {
  render(<SiteHeader />)
  const scrollTo = (y: number) => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
    fireEvent.scroll(window)
  }

  scrollTo(600)
  expect(screen.getByRole('banner')).toHaveAttribute('data-hidden')
  scrollTo(400)
  expect(screen.getByRole('banner')).not.toHaveAttribute('data-hidden')
})
