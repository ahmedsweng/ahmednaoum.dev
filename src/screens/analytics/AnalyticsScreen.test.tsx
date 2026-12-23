import { render, screen } from '@testing-library/react'
import { AnalyticsScreen } from './AnalyticsScreen'

it('says so when no data source is connected, instead of showing numbers', () => {
  render(<AnalyticsScreen result={{ status: 'not-connected' }} />)
  expect(screen.getByText('Visitor numbers are not connected yet.')).toBeInTheDocument()
  expect(screen.queryByRole('table')).not.toBeInTheDocument()
})
