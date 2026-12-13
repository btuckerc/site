import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import ModelStack from '../ModelStack'
import {
  CouncilExample,
  FinishingGap,
  RealCheckCases,
  ToolingSystemMap,
  WorktreeDiagram,
} from '../WorkflowVisuals'

describe('WorkflowVisuals', () => {
  it.each([false, true])('shows both models without interaction (detailed=%s)', (detailed) => {
    render(<ModelStack detailed={detailed} />)
    const stack = screen.getByRole('group', { name: 'Current model stack' })
    const models = within(stack).getAllByRole('heading')
    expect(models).toHaveLength(2)
    expect(models[0]).toHaveTextContent('GPT-6.3 Astra')
    expect(models[1]).toHaveTextContent('Gemini 4 Neon')
    expect(stack).toHaveTextContent('sidebar')
    expect(stack).toHaveTextContent('screenshot')
    expect(stack).toHaveTextContent('Codex')
    expect(stack).toHaveTextContent('Antigravity')
    expect(stack.querySelectorAll('.model-note')).toHaveLength(detailed ? 1 : 0)
  })

  it('switches both requests and the project detail together by keyboard and pointer', async () => {
    const user = userEvent.setup()
    render(<ModelStack detailed />)
    const stack = screen.getByRole('group', { name: 'Current model stack' })
    const project = name => within(stack).getByRole('button', { name })
    expect(project('angl browser')).toHaveAttribute('aria-pressed', 'true')
    expect(stack).toHaveTextContent(/420\s*ms/)
    project('Dictation').focus()
    await user.keyboard('{Enter}')
    expect(project('Dictation')).toHaveAttribute('aria-pressed', 'true')
    expect(project('angl browser')).toHaveAttribute('aria-pressed', 'false')
    expect(stack).toHaveTextContent(/recording light/i)
    expect(stack).toHaveTextContent(/delay/i)
    expect(stack).not.toHaveTextContent(/screenshot/)
    await user.click(project('Herdwick'))
    expect(stack).toHaveTextContent(/how many times/i)
    expect(stack).toHaveTextContent(/scrolling back/i)
    expect(within(stack).getAllByRole('button', { pressed: true })).toHaveLength(1)
  })

  it('adds independent questions for riskier changes and a full council', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><CouncilExample /></MemoryRouter>)
    const reviews = screen.getByRole('list', { name: 'Example questions' })
    const reviewers = () => within(reviews).getAllByRole('listitem').map(item => item.querySelector('strong').textContent)
    const two = screen.getByRole('radio', { name: 'Council' })
    expect(two).toBeChecked()
    expect(reviewers()).toEqual(['Astra', 'Neon'])
    expect(reviews).toHaveTextContent(/sleeping tab/)

    two.focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('radio', { name: 'Higher risk' })).toBeChecked()
    expect(reviewers()).toEqual(['Astra', 'Neon', 'Astra'])

    await user.click(screen.getByRole('radio', { name: 'Full council' }))
    expect(screen.getByRole('radio', { name: 'Full council' })).toBeChecked()
    expect(reviewers()).toEqual(['Astra', 'Neon', 'Astra', 'Neon'])
    const questions = within(reviews).getAllByRole('listitem').map(item => item.querySelector('span').textContent)
    expect(new Set(questions).size).toBe(4)

    await user.click(two)
    expect(reviewers()).toEqual(['Astra', 'Neon'])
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
        <CouncilExample />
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
