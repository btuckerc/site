import { render, screen, fireEvent } from '@testing-library/react'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import SpawnPark from '../SpawnPark'
import report from '../../../data/spawn-park.json'

describe('Spawn Park', () => {
  it('links to the live game and lets readers inspect estimates and features', () => {
    render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <SpawnPark />
        </MemoryRouter>
      </HelmetProvider>,
    )
    expect(screen.getByRole('link', { name: 'build report' })).toHaveAttribute('href', '#report')
    expect(screen.getByRole('link', { name: 'play Spawn Park' })).toHaveAttribute(
      'href',
      'https://spawnpark.com/',
    )
    expect(screen.getByText('13h 27m')).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Activity window'), { target: { value: '2' } })
    expect(screen.getByText('7h 17m')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Alpenpark · Last Lift' }))
    expect(screen.getByText('Chairlift')).toBeInTheDocument()
  })
  it('accounts for each human input once across the project', () => {
    const features = report.areas.flatMap((area) => area.features)
    expect(features).toHaveLength(61)
    expect(new Set(features.flatMap((f) => f.minutes)).size).toBe(263)
    expect(report.milestones).toHaveLength(18)
    for (const area of report.areas) {
      expect(area.features.flatMap((f) => f.minutes)).toHaveLength(area.inputs)
    }
  })
})
