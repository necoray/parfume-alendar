import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronRight, LockKeyhole, Sparkles, X } from 'lucide-react'
import './App.css'

type Fragrance = {
  day: number
  date: string
  brand: string
  name: string
  image: string
  notes: string[]
  mood: string
  color: string
}

const START_DATE = new Date(2026, 11, 19)
const STORAGE_KEY = 'twelve-fragrances-opened-v1'

const fragrances: Fragrance[] = [
  { day: 1, date: '19 декабря', brand: 'Amouage', name: 'Ashore', image: './images/ashore.webp', notes: ['кардамон', 'жасмин самбак', 'сандал'], mood: 'Солнечный цветочный аромат — как тёплый свет на побережье, сохранённый во флаконе.', color: 'shell' },
  { day: 2, date: '20 декабря', brand: 'Les Néréides', name: 'Rue Paradis', image: './images/rue-paradis.webp', notes: ['бадьян', 'мимоза', 'сандал'], mood: 'Мягкий и немного ностальгический: прогулка по тихой улице, где всё знакомо и всё радует.', color: 'sage' },
  { day: 3, date: '21 декабря', brand: 'Shiseido', name: 'Zen', image: './images/zen.webp', notes: ['цитрусы', 'цветы', 'амбра'], mood: 'Прозрачный, собранный, спокойный. Маленькая пауза посреди насыщенного декабря.', color: 'butter' },
  { day: 4, date: '22 декабря', brand: 'THOO', name: 'Wabisabi', image: './images/wabisabi.webp', notes: ['васаби', 'жасмин', 'ваниль'], mood: 'Необычное сочетание свежести и сладости — для дня, когда хочется удивить саму себя.', color: 'mint' },
  { day: 5, date: '23 декабря', brand: 'Trussardi', name: 'Ruby Red', image: './images/ruby-red.webp', notes: ['красные ягоды', 'ванильная орхидея', 'сандал'], mood: 'Яркий ягодный акцент и тёплая древесная база. Немного смелости перед праздниками.', color: 'rose' },
  { day: 6, date: '24 декабря', brand: 'Les Néréides', name: 'Rue Paradis', image: './images/rue-paradis.webp', notes: ['бадьян', 'мимоза', 'сандал'], mood: 'Ещё одна встреча с нежной мимозой — теперь в самый уютный вечер календаря.', color: 'lilac' },
  { day: 7, date: '25 декабря', brand: 'Ormonde Jayne', name: 'Evernia', image: './images/evernia.webp', notes: ['бергамот', 'ирис', 'дубовый мох'], mood: 'Благородный зелёный шипр: прохладный воздух, мягкий мох и праздничное спокойствие.', color: 'sage' },
  { day: 8, date: '26 декабря', brand: 'Casamorati', name: 'Casa Futura', image: './images/casafutura.webp', notes: ['лаванда', 'роза', 'кедр'], mood: 'Винтажная элегантность с современным характером — аромат для неспешного выходного.', color: 'lilac' },
  { day: 9, date: '27 декабря', brand: 'Brocard', name: 'Царь Девица', image: './images/tsar-devitsa.webp', notes: ['бергамот', 'магнолия', 'амбра'], mood: 'Цветочная сказка с тёплым шлейфом. Нарядный аромат без особого повода.', color: 'shell' },
  { day: 10, date: '28 декабря', brand: 'Antonio Maretti', name: 'Guilty Pleasure', image: './images/guilty-pleasure.webp', notes: ['чёрная смородина', 'можжевельник', 'ветивер'], mood: 'Пряный и выразительный — маленькое удовольствие, которое не требует оправданий.', color: 'rose' },
  { day: 11, date: '29 декабря', brand: 'Maori Collection', name: 'Light Sense', image: './images/light-sense.webp', notes: ['нарцисс', 'водяная лилия', 'амбра'], mood: 'Светлый цветочный акварельный аромат для тихого утра и новых планов.', color: 'butter' },
  { day: 12, date: '30 декабря', brand: 'THOO', name: 'Sapphire Blue', image: './images/sapphire-blue.webp', notes: ['миндаль', 'жасмин', 'ваниль'], mood: 'Гурманский финал календаря: мягкая сладость, цветы и ощущение праздника совсем рядом.', color: 'sky' },
]

function localDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function getDayForDate(date: Date) {
  const key = localDateKey(date)
  const index = fragrances.findIndex((item) => localDateKey(new Date(START_DATE.getFullYear(), START_DATE.getMonth(), START_DATE.getDate() + item.day - 1)) === key)
  return index >= 0 ? index + 1 : null
}

function isUnlocked(day: number, today: Date) {
  const date = new Date(START_DATE)
  date.setDate(START_DATE.getDate() + day - 1)
  return localDateKey(date) <= localDateKey(today)
}

function BotanicalDrawing() {
  return (
    <svg className="botanical" viewBox="0 0 390 350" fill="none" aria-hidden="true">
      <path d="M188 315C181 253 188 195 219 132C241 88 267 54 298 24" />
      <path d="M197 264C153 222 129 173 123 111" />
      <path d="M202 237C249 210 283 174 306 127" />
      <path d="M214 152C184 124 169 93 169 56" />
      <path d="M128 151C98 133 81 107 77 73" />
      <path d="M283 63C257 65 240 55 230 32C256 27 276 38 283 63Z" />
      <path d="M247 97C272 91 288 98 300 119C275 127 256 119 247 97Z" />
      <path d="M174 89C146 86 129 72 122 45C151 43 169 58 174 89Z" />
      <path d="M126 111C145 86 164 79 190 88C177 115 155 122 126 111Z" />
      <path d="M85 91C58 88 42 73 36 47C63 45 80 60 85 91Z" />
      <path d="M283 170C309 156 330 160 347 179C322 195 300 191 283 170Z" />
      <path d="M157 226C131 225 111 213 99 188C126 181 147 194 157 226Z" />
      <path d="M186 315H237" />
      <path d="M157 315C162 331 173 338 194 338H221C238 338 247 330 250 315" />
      <circle cx="307" cy="121" r="5" />
      <circle cx="72" cy="64" r="4" />
      <path className="spark-path" d="M327 55V77M316 66H338M53 181V201M43 191H63" />
    </svg>
  )
}

function MiniSpark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 1C12.8 7.6 16.4 11.2 23 12C16.4 12.8 12.8 16.4 12 23C11.2 16.4 7.6 12.8 1 12C7.6 11.2 11.2 7.6 12 1Z" fill="currentColor" /></svg>
}

export default function App() {
  const [today] = useState(() => new Date())
  const currentDay = getDayForDate(today)
  const [opened, setOpened] = useState<number[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      return Array.isArray(stored) ? stored.filter((day) => Number.isInteger(day) && day >= 1 && day <= 12) : []
    } catch {
      return []
    }
  })
  const [selected, setSelected] = useState<Fragrance | null>(null)
  const [notice, setNotice] = useState('')
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showNotice = (message: string) => {
    setNotice(message)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setNotice(''), 3400)
  }

  const openFragrance = (fragrance: Fragrance, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger
    if (!opened.includes(fragrance.day)) {
      const next = [...opened, fragrance.day].sort((a, b) => a - b)
      setOpened(next)
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* local storage may be unavailable */ }
    }
    setSelected(fragrance)
  }

  const handleCard = (fragrance: Fragrance, trigger: HTMLElement) => {
    if (!isUnlocked(fragrance.day, today)) {
      showNotice(`Этот аромат откроется ${fragrance.date}. Пусть ожидание будет приятным.`)
      return
    }
    openFragrance(fragrance, trigger)
  }

  const handleToday = (trigger: HTMLElement) => {
    if (currentDay) {
      openFragrance(fragrances[currentDay - 1], trigger)
    } else {
      document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    if (!selected) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = setTimeout(() => closeButtonRef.current?.focus(), 50)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'Tab') {
        const dialog = document.querySelector<HTMLElement>('.fragrance-dialog')
        const focusable = dialog?.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      lastTriggerRef.current?.focus()
    }
  }, [selected])

  useEffect(() => () => { if (toastTimerRef.current) clearTimeout(toastTimerRef.current) }, [])

  const todayFragrance = currentDay ? fragrances[currentDay - 1] : null

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Двенадцать ароматов — наверх">
          <MiniSpark />
          <span>двенадцать ароматов</span>
        </a>
        <div className="header-note"><span /> твой декабрьский ритуал</div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span>Парфюмерный адвент</span><span className="eyebrow-line" /></p>
            <h1 id="hero-title">Двенадцать дней.<br /><em>Двенадцать ароматов.</em></h1>
            <p className="hero-description">Каждый день — маленький сюрприз, новое настроение<br className="desktop-break" /> и ещё один повод полюбить этот декабрь.</p>
            <button className="primary-button" onClick={(event) => handleToday(event.currentTarget)}>
              <span>{todayFragrance ? 'Открыть сегодняшний аромат' : 'Перейти к календарю'}</span>
              {todayFragrance ? <Sparkles size={18} strokeWidth={1.6} /> : <ArrowDown size={18} strokeWidth={1.6} />}
            </button>
            <p className="hero-footnote">с 19 по 30 декабря · один аромат в день</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit"><span>12</span><small>маленьких<br />открытий</small></div>
            <BotanicalDrawing />
            <MiniSpark className="art-spark art-spark-one" />
            <MiniSpark className="art-spark art-spark-two" />
            <p>немного волшебства<br />каждый день</p>
          </div>
        </section>

        <section className="calendar-section" id="calendar" aria-labelledby="calendar-title">
          <div className="calendar-heading">
            <div>
              <p className="section-kicker">Твой календарь</p>
              <h2 id="calendar-title">Открывай по одному окошку</h2>
            </div>
            <div className="progress-block" aria-label={`Открыто ${opened.length} из 12 ароматов`}>
              <div className="progress-copy"><span>уже открыто</span><strong>{String(opened.length).padStart(2, '0')} <i>/ 12</i></strong></div>
              <div className="progress-track"><span style={{ width: `${opened.length / 12 * 100}%` }} /></div>
            </div>
          </div>

          <div className="calendar-grid">
            {fragrances.map((fragrance) => {
              const unlocked = isUnlocked(fragrance.day, today)
              const isOpened = opened.includes(fragrance.day)
              const isToday = currentDay === fragrance.day
              return (
                <button
                  key={fragrance.day}
                  className={`day-card tone-${fragrance.color} ${isToday ? 'is-today' : ''} ${isOpened ? 'is-opened' : ''} ${!unlocked ? 'is-locked' : ''}`}
                  onClick={(event) => handleCard(fragrance, event.currentTarget)}
                  aria-label={isOpened ? `День ${fragrance.day}: ${fragrance.brand} ${fragrance.name}. Открыть снова` : unlocked ? `Открыть аромат дня ${fragrance.day}, ${fragrance.date}` : `День ${fragrance.day}, ${fragrance.date}. Откроется позже`}
                  aria-disabled={!unlocked}
                  aria-current={isToday ? 'date' : undefined}
                >
                  <span className="card-topline">
                    <span className="card-date">{fragrance.date}</span>
                    {!unlocked ? <LockKeyhole size={15} strokeWidth={1.5} /> : isOpened ? <Check size={16} strokeWidth={1.7} /> : <ArrowUpRight size={17} strokeWidth={1.5} />}
                  </span>
                  {isOpened ? (
                    <span className="opened-content">
                      <span className="opened-image-wrap"><img src={fragrance.image} alt="" /></span>
                      <span className="opened-name"><small>{fragrance.brand}</small><strong>{fragrance.name}</strong></span>
                    </span>
                  ) : (
                    <span className="closed-content">
                      <span className="day-number">{String(fragrance.day).padStart(2, '0')}</span>
                      {isToday ? <span className="today-label"><MiniSpark />сегодня</span> : <span className="card-hint">{unlocked ? 'можно открыть' : 'скоро откроется'}</span>}
                    </span>
                  )}
                  <span className="card-bottom"><span>{isOpened ? 'открыть снова' : unlocked ? 'открыть окошко' : 'ждёт своего дня'}</span><ChevronRight size={15} strokeWidth={1.4} /></span>
                </button>
              )
            })}
          </div>
          <p className="calendar-note"><LockKeyhole size={13} strokeWidth={1.5} /> Будущие окошки сохраняют интригу. Прошедшие всегда можно открыть снова.</p>
        </section>

        <section className="closing-note">
          <MiniSpark />
          <p>Не нужно ждать особого повода.<br /><em>Аромат сам создаёт настроение.</em></p>
          <span>маленький ритуал на каждый день</span>
        </section>
      </main>

      <footer className="site-footer">
        <span>сделано с нежностью к ароматам</span>
        <MiniSpark />
        <span>декабрь · 2026</span>
      </footer>

      {selected && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}>
          <section className={`fragrance-dialog tone-${selected.color}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <button ref={closeButtonRef} className="dialog-close" onClick={() => setSelected(null)} aria-label="Закрыть окно"><X size={21} strokeWidth={1.5} /></button>
            <div className="dialog-visual">
              <span className="dialog-day">{String(selected.day).padStart(2, '0')}</span>
              <img src={selected.image} alt={`Флакон ${selected.brand} ${selected.name}`} />
              <MiniSpark className="dialog-spark" />
            </div>
            <div className="dialog-content">
              <p className="dialog-kicker"><Sparkles size={14} strokeWidth={1.5} /> аромат дня · {selected.date}</p>
              <p className="dialog-brand">{selected.brand}</p>
              <h2 id="dialog-title">{selected.name}</h2>
              <div className="notes" aria-label="Основные ноты">
                {selected.notes.map((note) => <span key={note}>{note}</span>)}
              </div>
              <p className="dialog-mood">{selected.mood}</p>
              <div className="ritual-note">
                <span>маленький ритуал</span>
                <p>Нанеси немного на кожу и дай аромату раскрыться. Сегодня он — только твой.</p>
              </div>
              <button className="text-button" onClick={() => setSelected(null)}>Сохранить настроение <Check size={16} strokeWidth={1.5} /></button>
            </div>
          </section>
        </div>
      )}

      <div className={`toast ${notice ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <LockKeyhole size={17} strokeWidth={1.5} /><span>{notice}</span>
      </div>
    </div>
  )
}
