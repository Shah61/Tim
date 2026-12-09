import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react'
import { X, Shuffle, ArrowCounterClockwise, Check, ArrowsClockwise, PushPin, Flask, Drop, Fire, Atom, Wind, Cards, PlusMinus, LinkSimple, Magnet, Scales, GridFour, Balloon, ArrowsLeftRight, Gear, Barbell, Calculator, TestTube, Cube, Equals, Timer, ChartLineUp, Thermometer, CookingPot, ArrowsIn, Snowflake, ThermometerSimple, Planet, Radioactive, Swap, ArrowsDownUp, BatteryCharging, Lightning, Factory } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { Btn, IconBtn } from '../../components/ui.jsx'
import { useContentT } from '../../components/Question.jsx'
import { fx } from '../../components/fx.jsx'
import { knownCards, setCardKnown, shuffle } from '../../lib/practiceLocal.js'
import { cx } from '../../lib/util.js'

/** Quick flash-card quiz: tap to flip, then rate yourself (buttons or swipe). Cards you miss come back in a review round.
 *  Every open, deck change and restart deals the cards in a new random order. */
export function Flashcards({ topicId = 'f4-b6', deck: deckParam }) {
  const nav = useNav()
  const t = useT()
  const { tc } = useContentT('km')
  const { pack } = useStore()
  // Each chapter carries its own deck: chapter.flashcards = { cards, decks, start }
  const fc = findChapter(pack, topicId)?.flashcards || { cards: [], decks: [] }
  const all = fc.cards
  const decks = fc.decks
  const startDeck = deckParam || fc.start || 'all'

  const [deck, setDeck] = useState(startDeck)
  const [order, setOrder] = useState(() => cardsFor(all, startDeck))
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [missed, setMissed] = useState([])
  const [got, setGot] = useState(0)
  const [round, setRound] = useState(1)
  const [known, setKnown] = useState(() => knownCards())
  const [exitDir, setExitDir] = useState(-1)
  const rated = useRef(-1) // index of the last card rated, so a double-tap can't count it twice
  const done = i >= order.length
  const card = order[i]

  const counts = useMemo(() => {
    const c = { all: all.length }
    for (const x of all) c[x.deck] = (c[x.deck] || 0) + 1
    return c
  }, [all])

  const start = (cards, d = deck) => {
    rated.current = -1
    setDeck(d)
    setOrder(cards)
    setI(0)
    setFlipped(false)
    setMissed([])
    setGot(0)
  }

  const pickDeck = (d) => {
    setRound(1)
    start(cardsFor(all, d), d)
  }

  const rate = (ok) => {
    if (rated.current === i || !card) return
    rated.current = i
    setExitDir(ok ? 1 : -1)
    setCardKnown(card.id, ok)
    setKnown(knownCards())
    if (ok) setGot((g) => g + 1)
    else setMissed((m) => [...m, card])
    setFlipped(false)
    const nextI = i + 1
    // let the card turn back before the next one slides in
    setTimeout(() => {
      setI(nextI)
      if (nextI >= order.length && ok && missed.length === 0) fx.celebrate()
    }, 120)
  }

  // keyboard: space flips, → got it, ← still learning
  const keys = useRef({})
  keys.current = { done, flipped, rate }
  useEffect(() => {
    const onKey = (e) => {
      const k = keys.current
      if (k.done || e.target.closest?.('input,textarea')) return
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlipped((f) => !f) }
      else if (k.flipped && e.key === 'ArrowRight') k.rate(true)
      else if (k.flipped && e.key === 'ArrowLeft') k.rate(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const left = order.length - i
  const deckKnown = all.filter((c) => (deck === 'all' || c.deck === deck) && known.has(c.id)).length

  return (
    <Screen tone="dark" bg="var(--paper)">
      <div className="practice fc">
        <div className="pr-top">
          <IconBtn className="white" onClick={() => nav.pop()} label="Close"><X size={20} weight="bold" /></IconBtn>
          <div className="fc-progress">
            <motion.i initial={false} animate={{ width: `${(Math.min(i, order.length) / Math.max(1, order.length)) * 100}%` }} transition={{ duration: 0.35 }} />
          </div>
          <span className="fc-count num">{Math.min(i + 1, order.length)}/{order.length}</span>
          <IconBtn className="white" onClick={() => start(shuffle(order))} label={t('Shuffle', 'Kocok')}><Shuffle size={18} weight="bold" /></IconBtn>
        </div>

        <div className="fc-decks">
          {decks.map((d) => (
            <button key={d.id} className={cx('chip', deck === d.id && 'ink')} onClick={() => pickDeck(d.id)}>
              {t(d.label.en, d.label.ms)} <span className="fc-deck-n">{counts[d.id] || 0}</span>
            </button>
          ))}
        </div>
        <div className="fc-known tiny faint">
          {round > 1 ? t(`Review round ${round} · only the cards you missed`, `Pusingan ulang kaji ${round} · kad yang tersilap sahaja`) : t(`${deckKnown} of ${deck === 'all' ? all.length : counts[deck] || 0} marked "Got it"`, `${deckKnown} daripada ${deck === 'all' ? all.length : counts[deck] || 0} ditanda "Faham"`)}
        </div>

        <div className="pr-body fc-body">
          {!done && left > 1 && <div className={cx('fc-ghosts', left > 2 && 'two')} data-deck={order[i + 1]?.deck} aria-hidden />}
          <AnimatePresence mode="wait" custom={exitDir}>
            {!done ? (
              <motion.div
                key={card.id + ':' + round + ':' + i}
                className="fc-stage"
                custom={exitDir}
                variants={{
                  enter: { opacity: 0, y: 26, scale: 0.94 },
                  show: { opacity: 1, y: 0, scale: 1 },
                  exit: (d) => ({ opacity: 0, x: d * 260, rotate: d * 10, transition: { duration: 0.22 } }),
                }}
                initial="enter"
                animate="show"
                exit="exit"
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              >
                <FlashCard
                  card={card}
                  n={i + 1}
                  of={order.length}
                  flipped={flipped}
                  onFlip={() => setFlipped((f) => !f)}
                  onRate={rate}
                  tc={tc}
                  t={t}
                />
              </motion.div>
            ) : (
              <motion.div key="end" className="fc-end" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="fc-end-score num">{got}<span>/{order.length}</span></div>
                <h2 className="h2">{missed.length === 0 ? t('Deck cleared! 🎉', 'Dek selesai! 🎉') : t('Nice work — a few to review', 'Bagus — ada beberapa untuk diulang')}</h2>
                <p className="faint small">
                  {missed.length === 0
                    ? t('You knew every card in this round.', 'Kamu tahu semua kad dalam pusingan ini.')
                    : t(`${missed.length} card${missed.length > 1 ? 's' : ''} marked "Still learning". Go again while it's fresh.`, `${missed.length} kad ditanda "Masih belajar". Ulang sekarang selagi ingat.`)}
                </p>
                {missed.length > 0 && (
                  <div className="fc-missed">
                    {missed.map((c) => (
                      <div key={c.id} className="fc-missed-row">
                        <b>{tc(c.front)}</b>
                        <span>{tc(c.back)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pr-dock">
          {!done ? (
            <AnimatePresence mode="wait" initial={false}>
              {flipped ? (
                <motion.div key="rate" className="fc-rate" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>
                  <Btn kind="ghost" className="grow" onClick={() => rate(false)} icon={<ArrowCounterClockwise size={18} weight="bold" />}>{t('Still learning', 'Masih belajar')}</Btn>
                  <Btn kind="jade" className="grow" onClick={() => rate(true)} icon={<Check size={18} weight="bold" />}>{t('Got it', 'Faham')}</Btn>
                </motion.div>
              ) : (
                <motion.div key="flip" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>
                  <Btn kind="ink" block onClick={() => setFlipped(true)} icon={<ArrowsClockwise size={18} weight="bold" />}>{t('Show answer', 'Tunjuk jawapan')}</Btn>
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <div className="fc-rate col">
              {missed.length > 0 && (
                <Btn kind="jade" block onClick={() => { setRound((r) => r + 1); start(shuffle(missed)) }} icon={<ArrowCounterClockwise size={18} weight="bold" />}>
                  {t(`Review ${missed.length} missed`, `Ulang ${missed.length} yang tersilap`)}
                </Btn>
              )}
              <Btn kind="ghost" block onClick={() => pickDeck(deck)}>{t('Restart deck', 'Mula semula dek')}</Btn>
              <Btn kind="ink" block onClick={() => nav.pop()}>{t('Done', 'Selesai')}</Btn>
            </div>
          )}
        </div>
      </div>
    </Screen>
  )
}

/** The chapter (topic) with this id, from any subject in the pack. */
export function findChapter(pack, id) {
  for (const s of pack.subjects) {
    const x = s.topics.find((y) => y.id === id)
    if (x) return x
  }
  return null
}

function cardsFor(all, deck) {
  return shuffle(deck === 'all' ? all : all.filter((c) => c.deck === deck))
}

const DECK_ICON = {
  // Bab 6 · Acid, Base and Salt
  props: Flask, solubility: Drop, heat: Fire, ions: Atom, acids: Wind,
  // Bab 5 · Chemical Bond
  formation: Atom, ionic: PlusMinus, covalent: LinkSimple, forces: Magnet, compare: Scales,
  // Bab 3 · The Mole Concept, Chemical Formula and Equation
  relmass: Barbell, molecount: Calculator, empform: TestTube, ionform: Cube, equation: Equals,
  // Bab 4 · The Periodic Table of Elements
  layout: GridFour, g18g1: Balloon, halogen: Drop, period3: ArrowsLeftRight, transition: Gear,
  measure: Timer, gradient: ChartLineUp, factor: Thermometer, dailyrate: CookingPot, collide: ArrowsIn,
  // Bab 2 · Matter and the Atomic Structure
  states: Snowflake, meltfreeze: ThermometerSimple, models: Planet, atomstruct: Atom, isotope: Radioactive,
  // Bab 9 (F5 Ch 1) · Redox Equilibrium
  redoxdef: Swap, epot: ArrowsDownUp, voltaic: BatteryCharging, electrol: Lightning, metalrust: Factory,
  // Bab 10 (F5 Ch 2) · Carbon Compounds
  hydro: Fire, homolog: Atom, react: Flask, esters: Drop, isomers: LinkSimple,
  // Bab 11 (F5 Ch 3) · Thermochemistry
  exoendo: PlusMinus, diagram: LinkSimple, calorim: Flask, neutcomb: Fire, fuelpack: Scales,
}

// Short text gets big type; long text steps down so it still fits without scrolling.
const sizeQ = (s) => (s.length <= 70 ? 'xl' : s.length <= 120 ? 'lg' : 'md')
const sizeA = (s) => (s.length <= 34 ? 'xl' : s.length <= 80 ? 'lg' : 'md')

/** One card: front = question on dotted paper, back = answer rows + a sticky-note exam tip.
 *  Once flipped it can be swiped: right = Got it, left = Still learning. */
function FlashCard({ card, n, of, flipped, onFlip, onRate, tc, t }) {
  const dx = useMotionValue(0)
  const rotate = useTransform(dx, [-220, 220], [-9, 9])
  const yes = useTransform(dx, [24, 110], [0, 1])
  const no = useTransform(dx, [-110, -24], [1, 0])
  const dragged = useRef(false)
  const Icon = DECK_ICON[card.deck] || Cards
  const q = tc(card.front)
  const a = tc(card.back)
  const lines = a.split('\n').map((x) => x.trim()).filter(Boolean)

  return (
    <motion.div
      className="fc-swipe"
      style={{ x: dx, rotate }}
      drag={flipped ? 'x' : false}
      dragSnapToOrigin
      dragElastic={0.9}
      onDragStart={() => { dragged.current = true }}
      onDragEnd={(e, info) => {
        setTimeout(() => { dragged.current = false }, 0)
        if (info.offset.x > 110 || info.velocity.x > 700) onRate(true)
        else if (info.offset.x < -110 || info.velocity.x < -700) onRate(false)
      }}
    >
      <button
        className={cx('fc-card', flipped && 'flipped')}
        data-deck={card.deck}
        onClick={() => { if (!dragged.current) onFlip() }}
        aria-label={flipped ? t('Show question', 'Tunjuk soalan') : t('Show answer', 'Tunjuk jawapan')}
      >
        <div className="fc-face fc-front">
          <div className="fc-head">
            <span className="fc-tag">{tc(card.tag)}</span>
            <span className="fc-no num">{String(n).padStart(2, '0')}<i>/{of}</i></span>
          </div>
          <p className={cx('fc-q', sizeQ(q))}>{q}</p>
          <div className="fc-foot">
            <span className="fc-hint"><ArrowsClockwise size={14} weight="bold" /> {t('Tap to flip', 'Tekan untuk terbalikkan')}</span>
          </div>
          <Icon className="fc-mark" weight="duotone" aria-hidden />
        </div>
        <div className="fc-face fc-back">
          <div className="fc-head">
            <span className="fc-tag">{t('Answer', 'Jawapan')}</span>
            <span className="fc-no num">{String(n).padStart(2, '0')}<i>/{of}</i></span>
          </div>
          <div className={cx('fc-a', sizeA(a), lines.length > 1 && 'rows')}>
            {lines.map((l, k) => <div key={k} className="fc-a-line">{l}</div>)}
          </div>
          {card.tip && (
            <div className="fc-tip">
              <PushPin size={15} weight="fill" />
              <b>{t('Exam tip', 'Tip peperiksaan')}</b>
              <span>{tc(card.tip)}</span>
            </div>
          )}
          <div className="fc-swipe-hint">{t('← Still learning · swipe · Got it →', '← Masih belajar · leret · Faham →')}</div>
        </div>
      </button>
      <motion.span className="fc-stamp yes" style={{ opacity: yes }}>{t('Got it', 'Faham')}</motion.span>
      <motion.span className="fc-stamp no" style={{ opacity: no }}>{t('Still learning', 'Masih belajar')}</motion.span>
    </motion.div>
  )
}
