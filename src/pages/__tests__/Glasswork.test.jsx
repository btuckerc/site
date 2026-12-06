import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Glasswork from '../Glasswork'
import { COMPARISON_OPTIONS } from '../../components/GlassworkDemo'

const renderPage = () =>
  render(
    <HelmetProvider>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Glasswork />
      </MemoryRouter>
    </HelmetProvider>,
  )

describe('Glasswork page and interactive demo', () => {
  it('renders the walkthrough sections, lens table, distance modes, and status', () => {
    renderPage()

    expect(screen.getByRole('heading', { level: 1, name: 'Glasswork' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Compare the renders' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Why phone photos look like phone photos' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Step 1: Distance in meters from one photo' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Step 2: Real lenses, traced ray by ray' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Step 3: Layered rendering on Metal' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Status and source' })).toBeInTheDocument()

    expect(screen.getByText(/58\.04 mm against its 58\.04 mm published figure/)).toBeInTheDocument()
    expect(screen.getByText('Real Dist')).toBeInTheDocument()
    expect(screen.getByText('Equiv. Mag')).toBeInTheDocument()
    expect(screen.getByText(/mean difference under 3\/255/i)).toBeInTheDocument()
  })

  it('switches lens/aperture renders and the depth map and updates comparison split via slider and quick buttons', async () => {
    const user = userEvent.setup()
    const { container } = renderPage()

    const slider = screen.getByRole('slider', { name: /compare original and planar 50mm f\/1\.4/i })
    expect(slider).toHaveValue('50')
    expect(slider).toHaveAttribute(
      'aria-valuetext',
      '50% original on the left, 50% Planar 50mm f/1.4 on the right',
    )

    const beforeImg = container.querySelector('.gw-stage-before')
    const afterImg = container.querySelector('.gw-stage-after')
    expect(beforeImg).toHaveAttribute('src', '/media/glasswork/original-1200.jpg')
    expect(beforeImg).toHaveAttribute(
      'srcset',
      '/media/glasswork/original-600.jpg 600w, /media/glasswork/original-1200.jpg 1200w',
    )
    expect(afterImg).toHaveAttribute('src', '/media/glasswork/planar-50-f1.4-1200.jpg')
    expect(afterImg).toHaveAttribute(
      'srcset',
      '/media/glasswork/planar-50-f1.4-600.jpg 600w, /media/glasswork/planar-50-f1.4-1200.jpg 1200w',
    )

    // Switch through every lens option and the depth map.
    for (const option of COMPARISON_OPTIONS.slice(1)) {
      const btn = screen.getByRole('button', { name: new RegExp(option.label.replace('/', '\\/'), 'i') })
      await user.click(btn)
      expect(btn).toHaveAttribute('aria-pressed', 'true')
      expect(container.querySelector('.gw-stage-after')).toHaveAttribute('src', `${option.base}-1200.jpg`)
      expect(container.querySelector('.gw-stage-after')).toHaveAttribute(
        'srcset',
        `${option.base}-600.jpg 600w, ${option.base}-1200.jpg 1200w`,
      )
    }

    // With depth map selected, quick right toggle reads "depth map" and sets split to 0%.
    const depthViewBtn = screen.getByRole('button', { name: 'depth map' })
    await user.click(depthViewBtn)
    expect(depthViewBtn).toHaveAttribute('aria-pressed', 'true')
    const updatedSlider = screen.getByRole('slider', { name: /compare original and depth map/i })
    expect(updatedSlider).toHaveValue('0')
    expect(updatedSlider).toHaveAttribute('aria-valuetext', 'Showing full Depth map')
    expect(container.querySelector('.gw-stage-before')).toHaveStyle({ clipPath: 'inset(0 100% 0 0)' })

    // Quick original button sets split to 100%.
    const originalBtn = screen.getByRole('button', { name: 'original' })
    await user.click(originalBtn)
    expect(updatedSlider).toHaveValue('100')
    expect(updatedSlider).toHaveAttribute('aria-valuetext', 'Showing full original photo')
    expect(container.querySelector('.gw-stage-before')).toHaveStyle({ clipPath: 'inset(0 0% 0 0)' })

    // Direct range slider change updates the split smoothly.
    fireEvent.change(updatedSlider, { target: { value: '30' } })
    expect(updatedSlider).toHaveValue('30')
    expect(container.querySelector('.gw-stage-before')).toHaveStyle({ clipPath: 'inset(0 70% 0 0)' })

    // Pointer interaction on the stage updates the divider from clientX.
    const stage = container.querySelector('.gw-stage')
    stage.getBoundingClientRect = () => ({ left: 100, width: 400, top: 0, height: 533, right: 500, bottom: 533 })
    const downEvent = new MouseEvent('pointerdown', { bubbles: true, clientX: 380, button: 0 })
    Object.defineProperty(downEvent, 'pointerType', { value: 'mouse' })
    Object.defineProperty(downEvent, 'pointerId', { value: 1 })
    fireEvent(stage, downEvent)
    expect(updatedSlider).toHaveValue('70')
    expect(container.querySelector('.gw-stage-before')).toHaveStyle({ clipPath: 'inset(0 30% 0 0)' })
    const upEvent = new MouseEvent('pointerup', { bubbles: true, clientX: 380, button: 0 })
    Object.defineProperty(upEvent, 'pointerId', { value: 1 })
    fireEvent(stage, upEvent)
  })

  it('includes photo credit next to the demo, lazy-loads below-the-fold figures, and follows link conventions', () => {
    const { container } = renderPage()

    // Photo credit must sit inside the demo figure with Wikimedia and CC BY-SA 4.0 links.
    const demoFigure = container.querySelector('figure.gw-demo')
    expect(demoFigure).not.toBeNull()
    const credit = within(demoFigure).getByText(/Chabe01/i)
    expect(credit).toBeInTheDocument()
    const commonsLink = within(demoFigure).getByRole('link', {
      name: /Lampadaire Lungomare Araldo Crollalanza, Bari/i,
    })
    expect(commonsLink).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Lampadaire_Lungomare_Araldo_Crollalanza_-_Bari_(IT75)_-_2026-10-29_-_2.jpg',
    )
    expect(commonsLink).toHaveAttribute('aria-describedby', 'new-tab-note')

    const ccLink = within(demoFigure).getByRole('link', { name: 'CC BY-SA 4.0' })
    expect(ccLink).toHaveAttribute('href', 'https://creativecommons.org/licenses/by-sa/4.0/')
    expect(ccLink).toHaveAttribute('aria-describedby', 'new-tab-note')

    // Below-the-fold figures are lazy-loaded and every image has non-empty alt text.
    const belowFoldImgs = container.querySelectorAll('figure.gw-figure img')
    expect(belowFoldImgs).toHaveLength(3)
    belowFoldImgs.forEach((img) => {
      expect(img).toHaveAttribute('loading', 'lazy')
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(10)
    })

    // External links use new-tab-note; no link or button label carries arrows.
    screen.getAllByRole('link').forEach((link) => {
      expect(link.textContent).not.toMatch(/[→↗←]/)
      const href = link.getAttribute('href') || ''
      if (href.startsWith('https://')) {
        expect(link).toHaveAttribute('target', '_blank')
        expect(link).toHaveAttribute('rel', 'noopener noreferrer')
        expect(link).toHaveAttribute('aria-describedby', 'new-tab-note')
      } else {
        expect(link).not.toHaveAttribute('target')
      }
    })
    screen.getAllByRole('button').forEach((btn) => {
      expect(btn.textContent).not.toMatch(/[→↗←]/)
    })
  })

  it('publishes route-specific SEO and Markdown discovery metadata', async () => {
    renderPage()

    await waitFor(() => {
      expect(document.title).toBe('Glasswork: Ray-Traced Full-Frame Lens Emulation on iPhone — Tucker Craig')
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        'https://btuckerc.dev/projects/glasswork',
      )
      expect(document.querySelector('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute(
        'href',
        'https://btuckerc.dev/projects/glasswork.md',
      )
    })
  })
})
