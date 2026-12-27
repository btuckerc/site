import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import ModelStack from '../ModelStack'
import {
  ReferenceExample,
  FinishingGap,
  RealCheckCases,
  ToolingSystemMap,
  WorktreeDiagram,
} from '../WorkflowVisuals'

describe('WorkflowVisuals', () => {
  it('shows the default model, technical second opinion and optimizer', () => {
    render(<ModelStack />)
    const models = screen.getAllByRole('term')
    expect(models.map(model => model.textContent)).toEqual(['GPT-6.3 Astra', 'Claude Opus', 'Gemini 4 Neon'])
    const jobs = screen.getAllByRole('definition')
    expect(jobs[0]).toHaveTextContent(/default/)
    expect(jobs[1]).toHaveTextContent(/technical/)
    expect(jobs[2]).toHaveTextContent(/optimization/i)
  })

  it('switches all three steps and the measured result by keyboard and pointer', async () => {
    const user = userEvent.setup()
    render(<ReferenceExample />)
    const project = name => screen.getByRole('button', { name })
    expect(project('angl browser')).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/44.7 MB → 24.1 MB/)).toBeVisible()
    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(3)
    project('Dictation').focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('list')).toHaveTextContent('240 generated examples')
    expect(project('angl browser')).toHaveAttribute('aria-pressed', 'false')
    await user.click(project('Kinfolio'))
    expect(screen.getByRole('list')).toHaveTextContent('162,608')
    expect(screen.getByRole('status')).toHaveTextContent('Known articles found changed from 31 of 54 to 42 of 54.')
    expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('Kinfolio')
  })

  it('switches verification cases with honest range bands, process diagram, transcription benchmark, and SSH topology', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <MemoryRouter>
        <RealCheckCases />
      </MemoryRouter>
    )

    const activeWinPanel = screen.getByRole('tabpanel')
    expect(activeWinPanel).toHaveTextContent(/262 MB/)
    expect(activeWinPanel).toHaveTextContent(/788–931 MB/)
    const winFills = activeWinPanel.querySelectorAll('.wf-bar-fill-win')
    expect(winFills).toHaveLength(3)
    expect(winFills[0].style.width).toBe('28%')
    expect(winFills[1].style.width).toBe('58%')
    expect(winFills[2].style.width).toBe('35%')
    expect(activeWinPanel.querySelectorAll('.wf-bar-range-band')).toHaveLength(2)

    const anglTab = screen.getByRole('tab', { name: /angl browser/i })
    await user.click(anglTab)
    expect(anglTab).toHaveAttribute('aria-selected', 'true')
    const anglPanel = screen.getByRole('tabpanel')
    expect(anglPanel).toHaveTextContent(/227 MB/)
    expect(anglPanel).toHaveTextContent(/287 MB/)
    expect(anglPanel.querySelector('.wf-bar-fill-win').style.width).toBe('79%')
    expect(anglPanel).toHaveTextContent(/short-lived helper/i)

    const dictationTab = screen.getByRole('tab', { name: /dictation/i })
    await user.click(dictationTab)
    expect(dictationTab).toHaveAttribute('aria-selected', 'true')
    const dictationPanel = screen.getByRole('tabpanel')
    expect(dictationPanel).toHaveTextContent(/Parakeet/)
    expect(dictationPanel).toHaveTextContent(/419 ms/)
    expect(dictationPanel).toHaveTextContent(/synthetic clip/)
    expect(dictationPanel.querySelector('.wf-bar-fill-win').style.width).toBe('22%')
    expect(screen.getByRole('link', { name: /Dictation benchmark/i })).toHaveAttribute('href', 'https://github.com/btuckerc/dictation/blob/main/docs/benchmark-baseline.md')

    const herdwickTab = screen.getByRole('tab', { name: /herdwick/i })
    await user.click(herdwickTab)
    expect(herdwickTab).toHaveAttribute('aria-selected', 'true')
    const herdwickPanel = screen.getByRole('tabpanel')
    expect(herdwickPanel).toHaveTextContent(/SSH \/ Tailscale/i)
    expect(herdwickPanel).toHaveTextContent(/iOS Keychain/i)

    const dictationSlot = container.querySelector('[id$="-case-panel-dictation"]')
    expect(dictationSlot.hasAttribute('inert')).toBe(true)
  })

  it('toggles between isolated worktrees and a shared checkout with zero-shift stacked stages', async () => {
    const user = userEvent.setup()
    const { container } = render(<WorktreeDiagram />)

    const isolatedBtn = screen.getByRole('button', { name: /separate git worktrees/i })
    const sharedBtn = screen.getByRole('button', { name: /one shared checkout/i })

    expect(isolatedBtn).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(/review and test each change/i)

    const stageSlots = container.querySelectorAll('.wf-wt-stage > .wf-panel-slot')
    expect(stageSlots).toHaveLength(2)
    expect(stageSlots[0]).toHaveAttribute('data-active', 'true')
    expect(stageSlots[1]).toHaveAttribute('data-active', 'false')
    expect(stageSlots[1].hasAttribute('inert')).toBe(true)

    await user.click(sharedBtn)
    expect(sharedBtn).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(/share one checkout/i)
    expect(stageSlots[0].hasAttribute('inert')).toBe(true)
    expect(stageSlots[1].hasAttribute('inert')).toBe(false)
  })

  it('renders the four stage-wired tooling cards with accessible external links and real stack copy', () => {
    render(<ToolingSystemMap />)

    expect(screen.getByText(/^mac and linux$/i)).toBeInTheDocument()
    expect(screen.getByText(/needs input or finishes/i)).toBeInTheDocument()
    expect(screen.getByText(/01 plan/i)).toBeInTheDocument()
    expect(screen.getByText(/usage limit/i)).toBeInTheDocument()

    const externalLinks = screen.getAllByRole('link')
    expect(externalLinks).toHaveLength(7)
    externalLinks.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('aria-describedby', 'new-tab-note')
      expect(link.textContent).not.toMatch(/[→↗←]/)
    })
  })

  it('renders every visual figure with an explicit figcaption and paired finishing ledger', () => {
    const { container } = render(
      <MemoryRouter>
        <ReferenceExample />
        <RealCheckCases />
        <WorktreeDiagram />
        <ToolingSystemMap />
        <FinishingGap />
      </MemoryRouter>
    )
    const figures = container.querySelectorAll('figure')
    expect(figures).toHaveLength(5)
    figures.forEach((figure) => {
      expect(figure.querySelector('figcaption')).not.toBeNull()
    })
    const rows = container.querySelectorAll('.wf-finish-row')
    expect(rows).toHaveLength(4)
    rows.forEach((row) => {
      const kickers = row.querySelectorAll('.wf-finish-cell-kicker')
      expect(kickers).toHaveLength(2)
      expect(kickers[0]).toHaveTextContent('What I ran into')
      expect(kickers[1]).toHaveTextContent('What I changed')
      expect(kickers[0]).not.toHaveAttribute('aria-hidden', 'true')
      expect(kickers[1]).not.toHaveAttribute('aria-hidden', 'true')
    })
  })
})
