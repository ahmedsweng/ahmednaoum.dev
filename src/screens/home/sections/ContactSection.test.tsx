import { render, screen } from '@testing-library/react'
import { ContactSection } from './ContactSection'

it('offers WhatsApp and email', () => {
  render(<ContactSection />)
  expect(screen.getByRole('link', { name: 'Message on WhatsApp' })).toHaveAttribute(
    'href',
    'https://wa.me/213540471332',
  )
  expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute(
    'href',
    'mailto:raoufnaoum15@gmail.com',
  )
})
