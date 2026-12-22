// biome-ignore-all lint/a11y/noSvgWithoutTitle: drawn into an image, not a page
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { signature } from '@/components/ui/drawings'
import { site } from '@/lib/site'

export const ogSize = { width: 1200, height: 630 }

const [ink, paper, muted, accent] = ['#ececee', '#141416', '#ababb1', '#9db0ff']

const asset = (file: string) => readFile(join(process.cwd(), 'assets', file))

type Art =
  | 'portrait'
  | {
      drawing: { d: string; view: readonly [number, number] }
      color?: string
      pixels?: { x: number; y: number; size: number; fill: string }[]
    }
  | undefined

type Card = { label: string; title: string; text?: string; art?: Art }

/** One card for every page: what it is, its title, the signature, and one drawing. */
export async function renderOgImage({ label, title, text, art }: Card) {
  const [regular, italic, portrait] = await Promise.all([
    asset('fonts/InstrumentSerif-Regular.ttf'),
    asset('fonts/InstrumentSerif-Italic.ttf'),
    asset('og-portrait.png'),
  ])

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: paper,
        color: ink,
        fontFamily: 'Serif',
      }}
    >
      <div
        style={{
          width: art ? 700 : 1200,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 0 48px 72px',
        }}
      >
        <div style={{ display: 'flex', fontStyle: 'italic', fontSize: 34, color: accent }}>
          {label}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', paddingRight: 40 }}>
          <div style={{ display: 'flex', fontSize: title.length > 22 ? 72 : 108, lineHeight: 1 }}>
            {title}
          </div>
          {text && (
            <div style={{ display: 'flex', marginTop: 24, fontSize: 36, color: muted }}>{text}</div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <svg width="220" height="90" viewBox={signature.viewBox}>
            {signature.strokes.map((stroke) => (
              <path
                key={stroke.d}
                d={stroke.d}
                fill="none"
                stroke={ink}
                strokeWidth={stroke.weight * 1.4}
                strokeLinecap="round"
              />
            ))}
          </svg>
          <div style={{ display: 'flex', marginLeft: 28, fontSize: 28, color: muted }}>
            {new URL(site.url).host}
          </div>
        </div>
      </div>
      {art === 'portrait' && (
        <div style={{ width: 500, display: 'flex', alignItems: 'flex-end' }}>
          {/* biome-ignore lint/performance/noImgElement: drawn into an image, not a page */}
          <img
            alt=""
            width={480}
            height={470}
            src={`data:image/png;base64,${portrait.toString('base64')}`}
          />
        </div>
      )}
      {art && art !== 'portrait' && (
        <div style={{ width: 500, display: 'flex', alignItems: 'center' }}>
          <svg
            width="460"
            height="460"
            viewBox={`-60 -60 ${art.drawing.view[0] + 120} ${art.drawing.view[1] + 120}`}
          >
            <path
              d={art.drawing.d}
              fill="none"
              stroke={art.color ?? ink}
              strokeWidth={Math.max(...art.drawing.view) / 110}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {art.pixels?.map((pixel) => (
              <rect
                key={`${pixel.x}-${pixel.y}`}
                x={pixel.x}
                y={pixel.y}
                width={pixel.size}
                height={pixel.size}
                fill={pixel.fill}
              />
            ))}
          </svg>
        </div>
      )}
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: 'Serif', data: regular, style: 'normal' },
        { name: 'Serif', data: italic, style: 'italic' },
      ],
    },
  )
}
