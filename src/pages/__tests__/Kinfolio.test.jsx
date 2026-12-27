import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router-dom'
import { expect, it } from 'vitest'
import Kinfolio from '../Kinfolio'

it('previews a disconnected branch, compares readings and recalculates the line estimate', async () => {
  const user = userEvent.setup()
  render(
    <HelmetProvider>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Kinfolio />
      </MemoryRouter>
    </HelmetProvider>,
  )

  await user.click(screen.getByRole('button', { name: /Remove Ruth/ }))
  expect(screen.getByRole('status')).toHaveTextContent('3 ancestors left')
  await user.click(screen.getByRole('button', { name: /Restore Ruth/ }))
  expect(screen.getByRole('status')).toHaveTextContent('6 ancestors')

  expect(screen.getByText('[grand?]daughter')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Index' }))
  expect(screen.getByText(/Probate index/)).toBeVisible()
  expect(screen.getByText('[grand?]daughter')).not.toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Family notes' }))
  expect(screen.getByText(/same index/)).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Will' }))
  expect(screen.getByText('[grand?]daughter')).toBeVisible()

  expect(screen.getByText('56%')).toBeVisible()
  fireEvent.change(screen.getByRole('slider'), { target: { value: '80' } })
  expect(screen.getByText('64%')).toBeVisible()
})
