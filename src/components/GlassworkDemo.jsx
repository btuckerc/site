import { useId, useRef, useState } from 'react'

export const ORIGINAL_IMAGE = {
  base: '/media/glasswork/original',
  label: 'Original',
  alt: 'Original iPhone 16 Pro photo (48 mm equivalent) of a dark metal three-globe street lamp in Bari at night, with green tree foliage and a tan stone building facade sharply in focus behind it.',
}

export const COMPARISON_OPTIONS = [
  {
    id: 'planar-50-f1.4',
    label: 'Planar 50mm f/1.4',
    shortLabel: 'Planar 50mm f/1.4',
    meta: 'f/1.4',
    title: 'Zeiss Planar 50mm f/1.4',
    base: '/media/glasswork/planar-50-f1.4',
    kind: 'lens',
    note: 'Wide open at f/1.4, focused on the lamp post at 2.2 m. The foliage and stone facade fall into soft blur behind the sharp metal post.',
    alt: 'Glasswork render of the Bari street lamp through a ray-traced Zeiss Planar 50mm at f/1.4, keeping the lamp post sharp at 2.2 m while softening the foliage and stone facade behind it.',
  },
  {
    id: 'planar-50-f4',
    label: 'Planar 50mm f/4',
    shortLabel: 'Planar 50mm f/4',
    meta: 'f/4',
    title: 'Zeiss Planar 50mm f/4',
    base: '/media/glasswork/planar-50-f4',
    kind: 'lens',
    note: 'Same Zeiss Planar 50mm stopped down to f/4. A smaller aperture keeps more of the tree leaves and facade detail readable.',
    alt: 'Glasswork render of the Bari street lamp through a ray-traced Zeiss Planar 50mm stopped down to f/4, showing deeper depth of field with milder blur on the foliage and building facade.',
  },
  {
    id: 'summilux-35-f1.4',
    label: 'Summilux 35mm f/1.4',
    shortLabel: 'Summilux 35mm f/1.4',
    meta: 'f/1.4',
    title: 'Leica Summilux 35mm f/1.4 ASPH',
    base: '/media/glasswork/summilux-35-f1.4',
    kind: 'lens',
    note: 'Leica Summilux 35mm f/1.4 ASPH. A wider focal length gives gentler background blur at f/1.4 than the 50mm or 85mm lenses.',
    alt: 'Glasswork render of the Bari street lamp through a ray-traced Leica Summilux 35mm f/1.4 ASPH, with gentler background blur than the longer focal lengths while keeping the lamp post sharp.',
  },
  {
    id: 'nikkor-85-f1.4',
    label: 'Nikkor 85mm f/1.4',
    shortLabel: 'Nikkor 85mm f/1.4',
    meta: 'f/1.4',
    title: 'Nikon 85mm f/1.4D',
    base: '/media/glasswork/nikkor-85-f1.4',
    kind: 'lens',
    note: 'Nikon 85mm f/1.4D. The longest focal length in the set produces the heaviest blur across the tree and building wall behind the lamp post.',
    alt: 'Glasswork render of the Bari street lamp through a ray-traced Nikon 85mm f/1.4D, producing the strongest background blur across the tree and stone facade behind the sharp lamp post.',
  },
  {
    id: 'biotar-58-f2',
    label: 'Biotar 58mm f/2',
    shortLabel: 'Biotar 58mm f/2',
    meta: 'f/2',
    title: 'Zeiss Biotar 58mm f/2',
    base: '/media/glasswork/biotar-58-f2',
    kind: 'lens',
    note: 'Zeiss Biotar 58mm f/2, ancestor of the swirly Helios 44, traced directly from its published optical table.',
    alt: 'Glasswork render of the Bari street lamp through a ray-traced Zeiss Biotar 58mm f/2, keeping the lamp post sharp with distinct off-axis blur toward the edges.',
  },
  {
    id: 'depth',
    label: 'Depth map',
    shortLabel: 'Depth map',
    meta: 'Depth Pro 2',
    title: 'Apple Depth Pro 2 (B model)',
    base: '/media/glasswork/depth',
    kind: 'depth',
    note: 'Metric distance estimated on-device from the single photo: bright green marks the lamp post at 2.2 m, blue marks the foliage and wall behind it, and dark tones mark the sky.',
    alt: 'Colorized Depth Pro 2 metric depth map of the Bari street lamp photo: the close lamp post stands out in bright green, the tree and facade behind it appear in blue, and the night sky is dark.',
  },
]

const clampSplit = (value) => Math.max(0, Math.min(100, Math.round(value)))

export const responsiveSrcSet = (base) => `${base}-600.jpg 600w, ${base}-1200.jpg 1200w`

export default function GlassworkDemo() {
  const [selectedId, setSelectedId] = useState(COMPARISON_OPTIONS[0].id)
  const [split, setSplit] = useState(50)
  const stageRef = useRef(null)
  const draggingRef = useRef(false)
  const sliderId = useId()

  const selected = COMPARISON_OPTIONS.find((option) => option.id === selectedId) || COMPARISON_OPTIONS[0]

  const updateSplitFromClientX = (clientX) => {
    if (!Number.isFinite(clientX)) return
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    if (rect.width <= 0) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setSplit(clampSplit(next))
  }

  const handleStagePointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return
    updateSplitFromClientX(event.clientX)
    if (event.pointerType === 'mouse') {
      draggingRef.current = true
      event.currentTarget.setPointerCapture?.(event.pointerId)
    }
  }

  const handleDividerPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return
    event.stopPropagation()
    draggingRef.current = true
    event.currentTarget.setPointerCapture?.(event.pointerId)
    updateSplitFromClientX(event.clientX)
  }

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return
    updateSplitFromClientX(event.clientX)
  }

  const handlePointerEnd = (event) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const valueText =
    split === 0
      ? `Showing full ${selected.shortLabel}`
      : split === 100
        ? 'Showing full original photo'
        : `${split}% original on the left, ${100 - split}% ${selected.shortLabel} on the right`

  const rightToggleLabel = selected.kind === 'depth' ? 'depth map' : 'lens render'

  return (
    <figure className="gw-demo">
      <div className="gw-demo-grid">
        <div className="gw-stage-column">
          <div
            ref={stageRef}
            className="gw-stage"
            onPointerDown={handleStagePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
          >
            <img
              src={`${selected.base}-1200.jpg`}
              srcSet={responsiveSrcSet(selected.base)}
              sizes="(max-width: 640px) calc(100vw - 3rem), 416px"
              alt={selected.alt}
              width={1200}
              height={1600}
              decoding="async"
              draggable={false}
              className="gw-stage-img gw-stage-after"
            />
            <img
              src={`${ORIGINAL_IMAGE.base}-1200.jpg`}
              srcSet={responsiveSrcSet(ORIGINAL_IMAGE.base)}
              sizes="(max-width: 640px) calc(100vw - 3rem), 416px"
              alt={ORIGINAL_IMAGE.alt}
              width={1200}
              height={1600}
              decoding="async"
              draggable={false}
              className="gw-stage-img gw-stage-before"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            />

            {split >= 16 && (
              <span className="gw-stage-badge gw-stage-badge-left" aria-hidden="true">
                Original
              </span>
            )}
            {split <= 84 && (
              <span className="gw-stage-badge gw-stage-badge-right" aria-hidden="true">
                {selected.shortLabel}
              </span>
            )}

            <div
              className="gw-divider"
              style={{ left: `${split}%` }}
              aria-hidden="true"
              onPointerDown={handleDividerPointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            >
              <span className="gw-divider-line" />
              <span className="gw-divider-knob">
                <span className="gw-divider-grip" />
                <span className="gw-divider-grip" />
              </span>
            </div>
          </div>

          <div className="gw-scrubber-bar font-mono">
            <div className="gw-slider-header">
              <label htmlFor={sliderId}>Compare original and {selected.shortLabel}</label>
              <span className="gw-slider-value" aria-hidden="true">
                {split === 0 ? selected.shortLabel : split === 100 ? 'Original' : `${split}% / ${100 - split}%`}
              </span>
            </div>
            <input
              id={sliderId}
              type="range"
              min={0}
              max={100}
              step={1}
              value={split}
              aria-valuetext={valueText}
              onChange={(event) => setSplit(clampSplit(Number(event.target.value)))}
              className="gw-range"
            />
            <div className="gw-quick-views" role="group" aria-label="Quick comparison views">
              <button
                type="button"
                className="gw-quick-btn"
                aria-pressed={split === 100}
                onClick={() => setSplit(100)}
              >
                original
              </button>
              <button
                type="button"
                className="gw-quick-btn"
                aria-pressed={split === 50}
                onClick={() => setSplit(50)}
              >
                50 / 50
              </button>
              <button
                type="button"
                className="gw-quick-btn"
                aria-pressed={split === 0}
                onClick={() => setSplit(0)}
              >
                {rightToggleLabel}
              </button>
            </div>
          </div>
        </div>

        <div className="gw-controls-column">
          <div>
            <p className="gw-picker-heading font-mono">Lens or depth view</p>
            <div className="gw-picker-grid" role="group" aria-label="Select lens or depth map">
              {COMPARISON_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="gw-lens-btn"
                  aria-pressed={option.id === selected.id}
                  onClick={() => setSelectedId(option.id)}
                >
                  <span className="gw-lens-btn-name">{option.label}</span>
                  <span className="gw-lens-btn-meta">{option.meta}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="gw-active-note" role="status" aria-live="polite">
            <p className="gw-active-note-title">
              <strong>{selected.title}</strong>
            </p>
            <p>{selected.note}</p>
          </div>

          <dl className="gw-facts font-mono">
            <div>
              <dt>Focus distance</dt>
              <dd>2.2 m (lamp post)</dd>
            </div>
            <div>
              <dt>Source camera</dt>
              <dd>iPhone 16 Pro, 48 mm equiv.</dd>
            </div>
          </dl>
        </div>
      </div>

      <figcaption className="gw-credit">
        Photo:{' '}
        <a
          href="https://commons.wikimedia.org/wiki/File:Lampadaire_Lungomare_Araldo_Crollalanza_-_Bari_(IT75)_-_2026-10-29_-_2.jpg"
          className="text-accent underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby="new-tab-note"
        >
          &ldquo;Lampadaire Lungomare Araldo Crollalanza, Bari&rdquo;
        </a>{' '}
        by Chabe01,{' '}
        <a
          href="https://creativecommons.org/licenses/by-sa/4.0/"
          className="text-accent underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby="new-tab-note"
        >
          CC BY-SA 4.0
        </a>
        ; renders are adaptations under the same licence. Shot on an iPhone 16 Pro, 48 mm equivalent.
      </figcaption>
    </figure>
  )
}
