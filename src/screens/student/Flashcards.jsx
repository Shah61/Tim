import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react'
import { X, Shuffle, ArrowCounterClockwise, Check, ArrowsClockwise, PushPin, Flask, Drop, Fire, Atom, Wind, Cards, PlusMinus, LinkSimple, Magnet, Scales, GridFour, Balloon, ArrowsLeftRight, Gear, Barbell, Calculator, TestTube, Cube, Equals, Timer, ChartLineUp, Thermometer, CookingPot, ArrowsIn, Snowflake, ThermometerSimple, Planet, Radioactive, Swap, ArrowsDownUp, BatteryCharging, Lightning, Factory, Lightbulb, MagnifyingGlass, Eyeglasses, Archive, Warning, Hexagon, Medal, Wine, BowlFood, Stack, Link, Spiral, Tree, Tire, Hand, Leaf, Sparkle, Bread, Pill, Recycle, Function as FunctionIcon, ChartLine, Sliders, Crosshair, Ruler, Table, Hash, Divide, Binary, MathOperations, Question, ListChecks, Signpost, TreeStructure, Brain, Intersect, Unite, Selection, CirclesThree, Graph, Path, ArrowFatLinesRight, Coins, Percent, PuzzlePiece, ArrowsSplit, Gauge, Polygon, Car, DotsNine, Sigma, Rectangle, DiceFive, CoinVertical, Target, ListNumbers, Flag, HandCoins, Wallet, PiggyBank } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT } from '../../lib/i18n.js'
import { Btn, IconBtn } from '../../components/ui.jsx'
import { useContentT } from '../../components/Question.jsx'
import { MathText } from '../../components/MathText.jsx'
import { fx } from '../../components/fx.jsx'
import { knownCards, setCardKnown, shuffle } from '../../lib/practiceLocal.js'
import { cx } from '../../lib/util.js'
import { form3Practice } from '../../data/maths/form3/index.js'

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
  return form3Practice(id)
}

function cardsFor(all, deck) {
  return shuffle(deck === 'all' ? all : all.filter((c) => c.deck === deck))
}

const DECK_ICON = {
  m3c1d_1: Hash, m3c1d_2: MathOperations, m3c1d_3: Divide, m3c1d_4: Stack, m3c1d_5: Lightbulb,
  m3c2_1: ListNumbers, m3c2_2: Ruler, m3c2_3: Hash, m3c2_4: Calculator, m3c2_5: Lightbulb,
  m3c3_1: PiggyBank, m3c3_2: ChartLineUp, m3c3_3: Coins, m3c3_4: Wallet, m3c3_5: Lightbulb,
  m3c4_1: Scales, m3c4_2: Ruler, m3c4_3: GridFour, m3c4_4: Signpost, m3c4_5: Lightbulb,
  m3c5_1: Polygon, m3c5_2: Target, m3c5_3: Calculator, m3c5_4: Sliders, m3c5_5: Lightbulb,
  m3c6_1: Target, m3c6_2: Crosshair, m3c6_3: Polygon, m3c6_4: Ruler, m3c6_5: Lightbulb,
  m3c7_1: Rectangle, m3c7_2: Cube, m3c7_3: ArrowsLeftRight, m3c7_4: Stack, m3c7_5: Lightbulb,
  m3c8_1: Target, m3c8_2: Ruler, m3c8_3: ArrowsSplit, m3c8_4: Intersect, m3c8_5: Lightbulb,
  m3c9_1: ChartLineUp, m3c9_2: ArrowsDownUp, m3c9_3: ArrowsLeftRight, m3c9_4: ChartLine, m3c9_5: Lightbulb,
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
  // Bab 1
  chemlife: Lightbulb, scimethod: MagnifyingGlass, ppe: Eyeglasses, storage: Archive, hazard: Warning,
  // Bab 8
  alloy: Hexagon, alloyuse: Medal, glass: Wine, ceramic: BowlFood, composite: Stack,
  // T5 Bab 4 (DSKP 12)
  polybasic: Link, polyrxn: Spiral, latex: Tree, vulcan: Tire, synrub: Hand,
  // T5 Bab 5 (DSKP 13)
  oilfat: Leaf, cleaner: Sparkle, additive: Bread, medcos: Pill, nanogreen: Recycle,
  // Bab 10 (F5 Ch 2) · Carbon Compounds
  hydro: Fire, homolog: Atom, react: Flask, esters: Drop, isomers: LinkSimple,
  // Bab 11 (F5 Ch 3) · Thermochemistry
  exoendo: PlusMinus, diagram: LinkSimple, calorim: Flask, neutcomb: Fire, fuelpack: Scales,
  // Matematik T4 Bab 1 · Quadratic Functions and Equations
  qexpr: FunctionIcon, qshape: ChartLine, qabc: Sliders, qsolve: Crosshair, qform: Ruler,
  // Matematik T4 Bab 2 · Number Bases
  nbplace: Table, nbto10: Hash, nbfrom10: Divide, nbshort: Binary, nbcalc: MathOperations,
  // Matematik T4 Bab 3 · Logical Reasoning
  lstate: Question, lneg: ListChecks, limpl: Signpost, lded: TreeStructure, lind: Brain,
  snote: Percent, sint: Intersect, suni: Unite, sshade: Selection, scount: CirclesThree,
  nbasic: Graph, ntype: PuzzlePiece, ndir: ArrowFatLinesRight, ntree: TreeStructure, npath: Path,
  iword: Hash, iline: Ruler, iside: ArrowsSplit, isys: Intersect, isolve: Coins,
  // Matematik T4 Bab 7–10
  gdt: ChartLine, gunit: Gauge, gst: ChartLineUp, garea: Polygon, gsolve: Car,
  dspread: DotsNine, drange: Ruler, dvar: Sigma, dbox: Rectangle, dchange: Sliders,
  pcomb: DiceFive, pind: CoinVertical, ptree: TreeStructure, pexcl: Intersect, papp: Target,
  fproc: ListNumbers, fgoal: Flag, fincome: HandCoins, fbudget: Wallet, fplan: PiggyBank,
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
          <p className={cx('fc-q', sizeQ(q))}>{card.deck.startsWith('m3c1d_') ? <MathText prose>{q}</MathText> : q}</p>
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
            {lines.map((l, k) => <div key={k} className="fc-a-line">{card.deck.startsWith('m3c1d_') ? <MathText prose>{l}</MathText> : l}</div>)}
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
