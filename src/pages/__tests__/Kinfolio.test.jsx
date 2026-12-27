import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router-dom'
import { expect, it } from 'vitest'
import Kinfolio from '../Kinfolio'

it('shows the sample invitation, family permissions and measured search results', async () => {
  const user = userEvent.setup()
  render(
    <HelmetProvider>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Kinfolio />
      </MemoryRouter>
    </HelmetProvider>,
  )

  expect(screen.getByRole('img', { name: /QR code/ })).toHaveAttribute('src', '/media/kinfolio/invite.webp')
  expect(screen.getByRole('img', { name: /drop box/ })).toBeVisible()
  expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('Tree only')
  expect(screen.getByText(/server sends names/)).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'View only' }))
  expect(screen.getByRole('status')).toHaveTextContent('Family tree, Albums and records.')
  expect(screen.getByText(/download original records/)).toBeVisible()
  expect(screen.getByText(/server sends names/)).not.toBeVisible()
  screen.getByRole('button', { name: 'View and add' }).focus()
  await user.keyboard('{Enter}')
  expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('View and add')
  expect(screen.getByRole('status')).toHaveTextContent('Add to a profile')
  expect(screen.getByText(/take back their own contributions/)).toBeVisible()
  expect(screen.getByText('42 of 54')).toBeVisible()
  expect(screen.getByText('2 sec')).toBeVisible()
  expect(screen.getByRole('link', { name: /Rust and Blood benchmarks/ })).toHaveAttribute('href', '/projects/blood#kinfolio')
})
