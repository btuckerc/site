import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router-dom'
import { expect, it } from 'vitest'
import Blood from '../Blood'

it('compares time and memory on the same input with separate scales', async () => {
  const user = userEvent.setup()
  render(
    <HelmetProvider>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Blood />
      </MemoryRouter>
    </HelmetProvider>,
  )
  const chart = within(screen.getAllByRole('figure')[0])
  expect(chart.getByText('1,525.1 ms')).toBeInTheDocument()
  expect(chart.getByText('104 ms')).toBeInTheDocument()
  const memory = chart.getByRole('button', { name: 'Peak memory' })
  memory.focus()
  await user.keyboard('{Enter}')
  expect(memory).toHaveAttribute('aria-pressed', 'true')
  expect(chart.getByText('11.5 MiB')).toBeInTheDocument()
  expect(chart.getByText('66.1 MiB')).toBeVisible()
  expect(chart.getByText('212.1 ms')).not.toBeVisible()
  await user.click(chart.getByRole('button', { name: 'Elapsed time' }))
  expect(chart.getByText('212.1 ms')).toBeVisible()
})
