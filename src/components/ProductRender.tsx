import { useId, useState, type ReactNode } from 'react'

import { PHOTOS, TONES, type Photo, type PhotoKey, type RenderKind, type ToneKey } from '../data'
import { cx } from '../lib/cx'

type Tone = (typeof TONES)[ToneKey]

/** Sharp from the middle out, soft at the left edge, like a shallow lens. */
const FOCUS_MASK = 'linear-gradient(100deg, transparent 6%, #000 38%, #000 88%, rgba(0,0,0,0.6) 100%)'
/** Fades the top edge so a cable leaving the frame never runs under the nav. */
const TOP_FADE = 'linear-gradient(180deg, transparent 9%, #000 26%)'
const focusStyle = (mask: string) => ({ maskImage: mask, WebkitMaskImage: mask, maskComposite: 'intersect' }) as const

/**
 * A product image. Pass `photo` to show an image from PHOTOS: a cut-out is shown
 * whole, any other photo fills the frame. Without a photo, or if it fails to
 * load, the product is drawn as a soft SVG "render" from `kind` and `tone`.
 * `focus` adds the shallow depth of field of the hero shot.
 */
export function ProductRender({
  kind,
  tone,
  angle = 0,
  mark,
  focus = false,
  label,
  photo,
  className,
}: {
  kind: RenderKind
  tone: ToneKey
  angle?: number
  mark?: string
  focus?: boolean
  label?: string
  photo?: PhotoKey
  className?: string
}) {
  const raw = useId()
  const id = 'r' + raw.replace(/[^a-zA-Z0-9]/g, '')
  const t = TONES[tone]
  const [failed, setFailed] = useState<string | null>(null)
  if (photo && failed !== photo) {
    const p: Photo = PHOTOS[photo]
    const onError = () => setFailed(photo)
    const loading = focus ? 'eager' : 'lazy'
    if (!p.cutout) {
      return <img src={p.src} alt={label ?? p.alt} onError={onError} className={cx('h-full w-full object-cover', className)} loading={loading} decoding="async" />
    }
    const img = 'absolute inset-0 h-full w-full object-contain'
    return (
      <div role={label ? 'img' : undefined} aria-label={label} className={cx('relative h-full w-full', className)}>
        {focus && <img src={p.src} alt="" aria-hidden onError={onError} className={cx(img, 'blur-[14px]')} style={focusStyle(TOP_FADE)} loading="eager" decoding="async" />}
        <img
          src={p.src}
          alt={label ? '' : p.alt}
          aria-hidden={label ? true : undefined}
          onError={onError}
          className={img}
          style={focus ? focusStyle(`${FOCUS_MASK}, ${TOP_FADE}`) : undefined}
          loading={loading}
          fetchPriority={focus ? 'high' : undefined}
          decoding="async"
        />
      </div>
    )
  }
  const Body = BODIES[kind]
  const body = <Body id={id} t={t} mark={mark} />
  return (
    <svg
      viewBox="0 0 1200 760"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx('block h-full w-full overflow-visible', className)}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id={`${id}-dof`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={focus ? 16 : 9} />
        </filter>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}-soft-s`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${id}-focus`} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0.1" stopColor="#000" />
          <stop offset="0.42" stopColor="#fff" />
          <stop offset="0.86" stopColor="#fff" />
          <stop offset="1" stopColor="#888" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="-200" y="-200" width="1600" height="1160">
          <rect x="-200" y="-200" width="1600" height="1160" fill={`url(#${id}-focus)`} />
        </mask>
      </defs>
      <g transform={`rotate(${angle} 600 380)`}>
        {focus ? (
          <>
            <g filter={`url(#${id}-dof)`}>{body}</g>
            <g mask={`url(#${id}-mask)`}>{body}</g>
          </>
        ) : (
          body
        )}
      </g>
    </svg>
  )
}

type BodyProps = { id: string; t: Tone; mark?: string }

function Mark({ x, y, children, fill, size = 30, rotate = 0 }: { x: number; y: number; children?: ReactNode; fill: string; size?: number; rotate?: number }) {
  if (!children) return null
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily="Inter Tight, ui-sans-serif, sans-serif"
      fontSize={size}
      fontWeight={500}
      letterSpacing="-0.02em"
      opacity={0.55}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  )
}

/** A wireless charging disc seen from below, cable leaving to the upper right. */
function Puck({ id, t, mark }: BodyProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-pb`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={t.light} />
          <stop offset="0.45" stopColor={t.base} />
          <stop offset="1" stopColor={t.shade} />
        </linearGradient>
        <linearGradient id={`${id}-ps`} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={t.light} stopOpacity="0.9" />
          <stop offset="0.6" stopColor={t.base} />
          <stop offset="1" stopColor={t.deep} />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-foot`} x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor={t.light} />
          <stop offset="0.5" stopColor={t.base} />
          <stop offset="1" stopColor={t.shade} />
        </linearGradient>
        <radialGradient id={`${id}-pad`} cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor="#cdd3d5" />
          <stop offset="0.55" stopColor={t.light} />
          <stop offset="1" stopColor={t.base} />
        </radialGradient>
        <linearGradient id={`${id}-cable`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={t.base} />
          <stop offset="0.5" stopColor={t.light} />
          <stop offset="1" stopColor={t.base} />
        </linearGradient>
      </defs>
      {/* side wall */}
      <ellipse cx="622" cy="420" rx="556" ry="262" fill={`url(#${id}-ps)`} />
      <ellipse cx="622" cy="420" rx="556" ry="262" fill="none" stroke={t.deep} strokeOpacity="0.25" strokeWidth="2" />
      {/* main body */}
      <ellipse cx="600" cy="380" rx="545" ry="250" fill={`url(#${id}-pb)`} />
      <ellipse cx="600" cy="380" rx="541" ry="246" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="9" />
      {/* the shoulder step */}
      <ellipse cx="596" cy="392" rx="486" ry="214" fill={t.base} opacity="0.55" />
      <ellipse cx="596" cy="392" rx="486" ry="214" fill="none" stroke={t.shade} strokeOpacity="0.35" strokeWidth="2" />
      {/* foot shadow */}
      <ellipse cx="590" cy="452" rx="370" ry="172" fill={t.deep} opacity="0.55" filter={`url(#${id}-soft)`} />
      {/* foot */}
      <ellipse cx="548" cy="424" rx="352" ry="166" fill={`url(#${id}-foot)`} />
      <ellipse cx="548" cy="424" rx="350" ry="164" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />
      {/* charging pad */}
      <ellipse cx="536" cy="414" rx="306" ry="140" fill={t.shade} opacity="0.55" filter={`url(#${id}-soft-s)`} />
      <ellipse cx="530" cy="408" rx="302" ry="136" fill={`url(#${id}-pad)`} />
      <ellipse cx="520" cy="398" rx="250" ry="104" fill="#fff" opacity="0.12" />
      <Mark x={655} y={172} fill={t.deep} size={30}>
        {mark}
      </Mark>
      {/* cable and connector */}
      <path d="M 905 262 C 1000 190, 1120 80, 1290 -70" stroke={t.shade} strokeOpacity="0.4" strokeWidth="34" strokeLinecap="round" fill="none" filter={`url(#${id}-soft-s)`} />
      <path d="M 900 250 C 995 180, 1115 70, 1285 -80" stroke={`url(#${id}-cable)`} strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d="M 902 242 C 997 172, 1117 62, 1287 -88" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" fill="none" />
      <g transform="rotate(-36 880 268)">
        <rect x="820" y="236" width="118" height="64" rx="18" fill={t.shade} />
        <rect x="822" y="232" width="114" height="60" rx="17" fill={`url(#${id}-foot)`} />
        <rect x="834" y="242" width="90" height="38" rx="11" fill="#fff" opacity="0.35" />
      </g>
    </g>
  )
}

/** A capsule speaker in knitted fabric with an aluminium end cap and a carry loop. */
function Speaker({ id, t, mark }: BodyProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-fab`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.light} />
          <stop offset="0.45" stopColor={t.base} />
          <stop offset="1" stopColor={t.deep} />
        </linearGradient>
        <pattern id={`${id}-mesh`} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="6.5" cy="6.5" r="2.3" fill={t.deep} opacity="0.32" />
        </pattern>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f5f6" />
          <stop offset="0.5" stopColor="#c3c6ca" />
          <stop offset="1" stopColor="#8b8e93" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect x="150" y="226" width="900" height="308" rx="154" />
        </clipPath>
      </defs>
      <ellipse cx="610" cy="574" rx="440" ry="34" fill="#000" opacity="0.14" filter={`url(#${id}-soft)`} />
      {/* carry loop */}
      <path d="M 470 236 C 470 110, 730 110, 730 236" fill="none" stroke={t.deep} strokeWidth="30" strokeLinecap="round" />
      <path d="M 474 230 C 476 122, 724 122, 726 230" fill="none" stroke={t.shade} strokeWidth="14" strokeLinecap="round" />
      <rect x="150" y="226" width="900" height="308" rx="154" fill={`url(#${id}-fab)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="150" y="226" width="900" height="308" fill={`url(#${id}-mesh)`} />
        <rect x="150" y="246" width="900" height="44" fill="#fff" opacity="0.28" filter={`url(#${id}-soft-s)`} />
        <ellipse cx="300" cy="380" rx="180" ry="200" fill="#fff" opacity="0.12" filter={`url(#${id}-soft)`} />
      </g>
      {/* end cap */}
      <ellipse cx="1004" cy="380" rx="60" ry="152" fill="#7d8085" />
      <ellipse cx="996" cy="380" rx="58" ry="150" fill={`url(#${id}-cap)`} />
      <ellipse cx="996" cy="380" rx="34" ry="96" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" />
      <circle cx="996" cy="380" r="9" fill={t.deep} opacity="0.7" />
      {/* fabric tag */}
      {mark && (
        <g>
          <rect x="250" y="470" width="96" height="40" rx="12" fill={t.deep} opacity="0.78" />
          <text x="298" y="497" textAnchor="middle" fill={t.light} fontFamily="Inter Tight, sans-serif" fontSize="20" fontWeight={600}>
            {mark}
          </text>
        </g>
      )}
    </g>
  )
}

/** A mushroom table lamp: glazed dome, glowing lip, slim stem and a squat base. */
function Lamp({ id, t, mark }: BodyProps) {
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-dome`} cx="0.35" cy="0.25" r="0.9">
          <stop offset="0" stopColor={t.light} />
          <stop offset="0.5" stopColor={t.base} />
          <stop offset="1" stopColor={t.shade} />
        </radialGradient>
        <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={t.shade} />
          <stop offset="0.35" stopColor={t.light} />
          <stop offset="0.7" stopColor={t.base} />
          <stop offset="1" stopColor={t.deep} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0" r="0.8">
          <stop offset="0" stopColor="#fff6e2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff6e2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="610" cy="712" rx="330" ry="30" fill="#000" opacity="0.16" filter={`url(#${id}-soft)`} />
      <ellipse cx="600" cy="560" rx="420" ry="150" fill={`url(#${id}-glow)`} opacity="0.9" />
      {/* base */}
      <ellipse cx="600" cy="690" rx="210" ry="34" fill={t.deep} />
      <rect x="390" y="630" width="420" height="60" fill={`url(#${id}-cyl)`} />
      <ellipse cx="600" cy="630" rx="210" ry="34" fill={t.light} />
      <ellipse cx="600" cy="630" rx="200" ry="30" fill={t.base} opacity="0.6" />
      {/* stem */}
      <rect x="578" y="420" width="44" height="214" fill={`url(#${id}-cyl)`} />
      {/* dome */}
      <path d="M 280 420 A 320 250 0 0 1 920 420 Q 922 446 896 450 L 304 450 Q 278 446 280 420 Z" fill={`url(#${id}-dome)`} />
      <ellipse cx="600" cy="450" rx="296" ry="26" fill="#fff4dc" />
      <ellipse cx="600" cy="452" rx="220" ry="14" fill="#fffaf0" />
      <path d="M 380 300 C 430 230, 520 196, 600 192" stroke="#fff" strokeOpacity="0.5" strokeWidth="10" strokeLinecap="round" fill="none" filter={`url(#${id}-soft-s)`} />
      <Mark x={600} y={668} fill={t.deep} size={22}>
        {mark && <tspan textAnchor="middle">{mark}</tspan>}
      </Mark>
    </g>
  )
}

/** A wall thermostat: knurled ring around a dark glass lens with one number. */
function Dial({ id, t, mark }: BodyProps) {
  const steps = Array.from({ length: 14 }, (_, i) => i)
  return (
    <g>
      <defs>
        <pattern id={`${id}-knurl`} width="10" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
          <rect width="10" height="40" fill={t.shade} />
          <rect width="4" height="40" fill={t.light} opacity="0.7" />
        </pattern>
        <linearGradient id={`${id}-sideshade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id={`${id}-face`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor={t.light} />
          <stop offset="0.6" stopColor={t.base} />
          <stop offset="1" stopColor={t.shade} />
        </radialGradient>
        <radialGradient id={`${id}-lens`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#3a3c42" />
          <stop offset="1" stopColor="#0f1012" />
        </radialGradient>
      </defs>
      <ellipse cx="700" cy="470" rx="300" ry="270" fill="#000" opacity="0.18" filter={`url(#${id}-soft)`} />
      {/* knurled side, built from stacked ellipses */}
      <g>
        {steps.map((i) => (
          <ellipse key={i} cx={600 + i * 5} cy={370 + i * 3} rx="290" ry="262" fill={`url(#${id}-knurl)`} />
        ))}
        {steps.map((i) => (
          <ellipse key={`s${i}`} cx={600 + i * 5} cy={370 + i * 3} rx="290" ry="262" fill={`url(#${id}-sideshade)`} opacity="0.12" />
        ))}
      </g>
      {/* front face */}
      <ellipse cx="600" cy="370" rx="290" ry="262" fill={`url(#${id}-face)`} />
      <ellipse cx="600" cy="370" rx="286" ry="258" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" />
      {/* lens */}
      <ellipse cx="604" cy="374" rx="206" ry="186" fill={t.deep} opacity="0.5" />
      <ellipse cx="600" cy="370" rx="200" ry="180" fill={`url(#${id}-lens)`} />
      <path d="M 450 290 C 500 220, 580 200, 650 205" stroke="#fff" strokeOpacity="0.22" strokeWidth="18" strokeLinecap="round" fill="none" />
      <text x="600" y="400" textAnchor="middle" fill="#f3f4f4" fontFamily="Inter Tight, sans-serif" fontSize="96" fontWeight={500} letterSpacing="-0.04em">
        21.5
      </text>
      <text x="600" y="448" textAnchor="middle" fill={t.light} opacity="0.75" fontFamily="Inter Tight, sans-serif" fontSize="22" fontWeight={500}>
        {mark ?? 'heating'}
      </text>
      <circle cx="600" cy="138" r="9" fill="#f4f5f6" />
    </g>
  )
}

const BODIES: Record<RenderKind, (p: BodyProps) => ReactNode> = { puck: Puck, speaker: Speaker, lamp: Lamp, dial: Dial }
