const Bar = ({ w, h = 'h-1', tone = 'bg-white/15', className = '' }) => (
  <div className={`${h} ${tone} rounded-full ${className}`} style={{ width: w }} />
)

const TILES = [
  'linear-gradient(150deg,#2a1f3d,#120e1c)',
  'linear-gradient(150deg,#1d2f38,#0e1519)',
  'linear-gradient(150deg,#3a2418,#1a1009)',
  'linear-gradient(150deg,#24301c,#0f140b)',
]

function Cineverse({ accent }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-display text-[9px] font-extrabold tracking-[0.22em] text-white">
          CINE<span style={{ color: accent }}>VERSE</span>
        </span>
        <div className="flex items-center gap-1">
          <Bar w="14px" />
          <Bar w="14px" />
          <Bar w="22px" tone="bg-white/30" />
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden rounded-md bg-[#101318]">
        <div
          className="absolute -right-6 -top-10 h-28 w-28 rounded-full blur-2xl"
          style={{ background: accent, opacity: 0.18 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 space-y-1.5">
          <Bar w="46px" h="h-1.5" tone="bg-white/80" />
          <Bar w="70px" />
          <div className="flex items-center gap-1.5 pt-1">
            <span
              className="flex h-4 w-4 items-center justify-center rounded-full text-[7px] text-ink"
              style={{ background: accent }}
            >
              ▶
            </span>
            <Bar w="26px" tone="bg-white/30" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {TILES.map((bg, i) => (
          <div key={i} className="h-7 rounded-[3px] sm:h-9" style={{ background: bg }} />
        ))}
      </div>
    </div>
  )
}

function Bynora({ accent }) {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 rounded-md border border-white/[0.06] bg-[#0f1216] px-4">
      <div className="flex items-center justify-between">
        <span className="font-display text-[10px] font-extrabold tracking-[0.24em] text-white">
          BYNORA<span style={{ color: accent }}>.</span>
        </span>
        <div className="flex gap-1">
          <Bar w="12px" />
          <Bar w="12px" />
          <Bar w="18px" tone="bg-white/25" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Bar w="78%" h="h-2" tone="bg-white/75" />
        <Bar w="58%" h="h-2" tone="bg-white/55" />
        <Bar w="66%" />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {['Web', 'Design', 'Dev'].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[6px] text-muted"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="h-2.5 w-16 rounded-full" style={{ background: accent }} />
    </div>
  )
}

function Ecommerce({ accent }) {
  const products = [
    'linear-gradient(160deg,#28323a,#141a1f)',
    'linear-gradient(160deg,#332a22,#1a1410)',
    'linear-gradient(160deg,#232f2a,#121a16)',
  ]
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-display text-[9px] font-bold tracking-wider text-white">SHOP<span style={{ color: accent }}>LY</span></span>
        <div className="flex items-center gap-2">
          <Bar w="18px" />
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white/20 text-[6px] text-white">C</span>
        </div>
      </div>
      <Bar w="55%" h="h-1.5" tone="bg-white/60" />
      <div className="grid flex-1 grid-cols-3 gap-1.5">
        {products.map((bg, i) => (
          <div key={i} className="flex flex-col gap-1 rounded-[4px] border border-white/[0.07] bg-white/[0.02] p-1">
            <div className="flex-1 rounded-[2px]" style={{ background: bg }} />
            <Bar w="80%" tone="bg-white/35" />
            <Bar w="40%" tone="bg-white/15" />
          </div>
        ))}
      </div>
    </div>
  )
}

function Dashboard({ accent }) {
  return (
    <div className="flex h-full gap-2">
      <div className="flex w-[18%] flex-col gap-1.5 rounded-md bg-white/[0.03] p-1.5">
        <div className="h-2 w-2 rounded-full" style={{ background: accent }} />
        {[70, 55, 80, 60].map((w, i) => (
          <Bar key={i} w={`${w}%`} tone={i === 1 ? 'bg-lime/40' : 'bg-white/15'} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Bar w="42%" h="h-1.5" tone="bg-white/60" />
          <Bar w="18px" tone="bg-white/20" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-[4px] border border-white/[0.07] bg-white/[0.03] p-1.5">
              <Bar w="60%" tone="bg-white/20" />
              <div className="mt-1 font-mono text-[8px] font-bold text-white">{[92, 48, 76][i]}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1 rounded-[4px] border border-white/[0.07] bg-white/[0.02] p-2">
          {[38, 62, 45, 78, 55, 88, 66].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-[2px]"
              style={{
                height: `${h}%`,
                background: i % 2 === 0 ? accent : 'rgba(255,255,255,0.14)',
                opacity: i % 2 === 0 ? 0.65 : 1,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Boutique({ accent }) {
  return (
    <div className="flex h-full overflow-hidden rounded-md bg-[#171216]">
      <div className="flex w-1/2 flex-col justify-center gap-2 px-3">
        <span className="font-display text-[9px] font-semibold italic tracking-wide text-white/90">
          Luxe Stitch
        </span>
        <Bar w="85%" h="h-1.5" tone="bg-white/50" />
        <Bar w="65%" />
        <Bar w="45%" tone="bg-white/10" />
        <div className="mt-1 h-2.5 w-14 rounded-full" style={{ background: accent }} />
      </div>
      <div className="relative flex w-1/2 items-center justify-center bg-gradient-to-br from-[#3a2832] to-[#1d151b]">
        <div
          className="absolute h-24 w-16 rounded-t-[50%] rounded-b-[35%] blur-[1px]"
          style={{ background: 'linear-gradient(180deg,rgba(240,199,216,0.55),rgba(240,199,216,0.08))' }}
        />
        <div className="absolute bottom-1.5 h-1 w-16 rounded-full" style={{ background: accent, opacity: 0.6 }} />
      </div>
    </div>
  )
}

function Game({ accent }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 rounded-md bg-[#0e1210]">
      <span className="font-display text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
        Tic Tac Toe
      </span>
      <div className="grid grid-cols-3 gap-1">
        {['X', '', 'O', '', 'X', '', 'O', '', ''].map((cell, i) => (
          <div
            key={i}
            className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-white/10 bg-white/[0.03] font-mono text-[10px] font-bold sm:h-9 sm:w-9 sm:text-xs"
            style={{ color: cell === 'X' ? accent : '#9ae6ff' }}
          >
            {cell}
          </div>
        ))}
      </div>
      <div className="h-1.5 w-16 rounded-full" style={{ background: accent, opacity: 0.7 }} />
    </div>
  )
}

function Travel({ accent }) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-md bg-[#11100e] p-1">
      <div className="flex items-center justify-between">
        <span className="font-display text-[9px] font-bold tracking-wide text-white">Cabs<span style={{ color: accent }}>Tour</span></span>
        <Bar w="20px" tone="bg-white/20" />
      </div>
      <div className="relative flex-1 overflow-hidden rounded-[4px] bg-gradient-to-br from-[#2c2620] to-[#14120f]">
        <div className="absolute bottom-2 left-2 h-3 w-16 rounded-sm" style={{ background: accent, opacity: 0.55 }} />
        <div className="absolute bottom-2 right-3 h-4 w-10 rounded-t-md bg-white/15" />
        <div className="absolute right-5 top-3 h-2 w-2 rounded-full" style={{ background: accent, opacity: 0.8 }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
      <div className="flex gap-1.5">
        <div className="h-2 flex-1 rounded-full" style={{ background: accent, opacity: 0.75 }} />
        <div className="h-2 w-10 rounded-full bg-white/15" />
      </div>
    </div>
  )
}

const VARIANTS = {
  cineverse: Cineverse,
  bynora: Bynora,
  ecommerce: Ecommerce,
  dashboard: Dashboard,
  boutique: Boutique,
  game: Game,
  travel: Travel,
}

export default function ProjectMockup({ variant = 'cineverse', accent = '#B6FF5C' }) {
  const Preview = VARIANTS[variant] || Cineverse

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0c0e12] p-2.5 shadow-2xl sm:p-3">
      <div className="mb-2 flex items-center gap-1.5 px-0.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, opacity: 0.7 }} />
        <div className="mx-auto h-1.5 w-14 rounded-full bg-white/10 sm:w-20" />
      </div>
      <div className="h-[calc(100%-1rem)]">
        <Preview accent={accent} />
      </div>
      <div
        className="pointer-events-none absolute -bottom-16 left-1/2 h-32 w-2/3 -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: accent, opacity: 0.08 }}
      />
    </div>
  )
}
