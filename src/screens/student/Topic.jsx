import { useRef, useState } from 'react'
import { BookOpen, Play, ChatCircleDots, CaretDown, ListChecks, Cards, Lightning, CaretRight, Stack } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { TopBar, Tap, Bar, Collapse, Btn } from '../../components/ui.jsx'
import { SUBJECTS, tpFromMastery } from '../../data/curriculum.js'
import { cx } from '../../lib/util.js'
import { knownCards, speedBest, shuffle } from '../../lib/practiceLocal.js'

export function Topic({ subj, topicId }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress } = useStore()
  const ref = useRef(null)
  const [openSp, setOpenSp] = useState(null)

  const s = pack.subjects.find((x) => x.id === subj) || pack.subjects[0]
  const x = s.topics.find((y) => y.id === topicId) || s.topics[0]
  const S = SUBJECTS[s.id]
  const qids = x.qs || []
  const lesson = x.lesson ? pack.lessons[x.lesson] : null
  const tp = x.tp || tpFromMastery(x.mastery)
  // Two separate pools, a question is never in both:
  //  - Objective sets: whole chapter, opened from "Objective" in Practice modes.
  //  - Subtopic practice sets: opened by tapping a subtopic.
  const sets = x.objectiveSets || []
  const practice = x.practiceQids || []
  const range = x.sps?.length ? `${x.sps[0].code} – ${x.sps[x.sps.length - 1].code}` : ''
  const spSets = (code) => practiceSets(practice.filter((id) => pack.questions[id]?.sp === code))
  const openObjective = () => nav.openSheet((close) => <ObjectiveSheet sets={sets} range={range} close={close} />)
  const openSubtopic = (sp) => nav.openSheet((close) => <SubtopicSheet sp={sp} sets={spSets(sp.code)} close={close} />)

  return (
    <Screen>
      <TopBar title={tr(x.name, undefined, lang)} scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad" style={{ paddingTop: 'calc(var(--safe-top) + 56px)' }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="eyebrow" style={{ color: S.color }}>
              {x.form ? t(`Form ${x.form} · Chapter ${x.ch}`, `Tingkatan ${x.form} · Bab ${x.ch}`) : `${t('Chapter', 'Bab')} ${x.ch}`}
            </span>
            <span className="tp">TP{tp}</span>
          </div>
          <h1 className="h1" style={{ marginTop: 6 }}>{tr(x.name, undefined, lang)}</h1>
          <div className="row gap-10" style={{ marginTop: 12 }}>
            <Bar value={x.mastery} className="grow" color={S.color} />
            <span className="small num" style={{ fontWeight: 800 }}>{x.mastery}%</span>
          </div>
        </div>

        <div className="pad topic-actions" style={{ marginTop: 16 }}>
          {lesson && (
            <Tap className="ta-card learn" style={{ minHeight: 104 }} onClick={() => nav.push('Lesson', { id: x.lesson, subj: s.id, qids })}>
              <span className="ta-ico"><BookOpen size={22} weight="fill" /></span>
              <b>{t('Notes', 'Nota')}</b>
              <span>{lesson.minutes} min</span>
            </Tap>
          )}
          {qids.length > 0 && (
            <Tap className="ta-card practise" style={{ minHeight: 104 }} onClick={() => nav.push('Practice', { mode: 'topic', qids, title: x.name }, 'up')}>
              <span className="ta-ico"><Play size={22} weight="fill" /></span>
              <b>{t('Practise', 'Latih')}</b>
              <span>{qids.length} {t('questions', 'soalan')}</span>
            </Tap>
          )}
          <Tap className="ta-card ask" style={{ minHeight: 104 }} onClick={() => nav.push('TutorChat', { prompt: t(`Explain ${tr(x.name, undefined, 'en')} simply`, `Terangkan ${tr(x.name, undefined, 'ms')} secara ringkas`) }, 'up')}>
            <span className="ta-ico"><ChatCircleDots size={22} weight="fill" /></span>
            <b>{t('Ask', 'Tanya')}</b>
            <span>Tim</span>
          </Tap>
        </div>

        {(sets.length > 0 || x.flashcards || x.speed) && <PracticeModes pack={pack} chapter={x} sets={sets} onObjective={openObjective} />}

        {x.sps && (
          <>
            <div className="pad section-head" style={{ marginTop: 22 }}>
              <h3 className="h3">{t('Subtopics', 'Subtopik')}</h3>
              <span className="tiny faint">{sets.length ? t('Tap to practise', 'Tekan untuk berlatih') : t('Tap for summary', 'Tekan untuk ringkasan')}</span>
            </div>
            <div className="pad">
              <div className="card sp-list">
                {x.sps.map((sp) => {
                  const v = sp.skill ? progress.skills[sp.skill] ?? sp.m ?? x.mastery : sp.m ?? x.mastery
                  const isOpen = openSp === sp.code
                  if (sets.length) {
                    const n = spSets(sp.code).length
                    return (
                      <Tap key={sp.code} className="sp-row sp-tap" onClick={() => openSubtopic(sp)}>
                        <span className="sp-code num" style={{ paddingTop: 0 }}>{sp.code}</span>
                        <span className="sp-name grow">{tr(sp.name, undefined, lang)}</span>
                        {n > 0 && <span className="sp-q num">{n} {t(n > 1 ? 'sets' : 'set', 'set')}</span>}
                        <span className="tiny num faint" style={{ fontWeight: 700 }}>{v}%</span>
                        <CaretRight size={15} weight="bold" className="faint" />
                      </Tap>
                    )
                  }
                  return (
                    <div key={sp.code} className="sp-row" style={{ flexDirection: 'column', gap: 0 }}>
                      <button
                        type="button"
                        onClick={() => setOpenSp(isOpen ? null : sp.code)}
                        className="row gap-10"
                        style={{ width: '100%', textAlign: 'left', alignItems: 'center' }}
                      >
                        <span className="sp-code num" style={{ paddingTop: 0 }}>{sp.code}</span>
                        <span className="sp-name grow">{tr(sp.name, undefined, lang)}</span>
                        <span className="tiny num faint" style={{ fontWeight: 700 }}>{v}%</span>
                        <CaretDown
                          size={15}
                          weight="bold"
                          className="faint"
                          style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}
                        />
                      </button>
                      <Collapse open={isOpen}>
                        <div style={{ paddingLeft: 54, paddingTop: 8, paddingBottom: 4 }}>
                          {sp.desc && <div className="sp-desc" style={{ marginTop: 0 }}>{tr(sp.desc, undefined, lang)}</div>}
                          <div style={{ marginTop: 10 }}>
                            <Btn
                              kind="ghost"
                              size="xs"
                              icon={<ChatCircleDots size={14} weight="bold" />}
                              onClick={() => nav.push('TutorChat', { prompt: t(`Help me with ${sp.code} ${tr(sp.name, undefined, 'en')}`, `Bantu saya topik ${sp.code} ${tr(sp.name, undefined, 'ms')}`) }, 'up')}
                            >
                              {t('Ask Tim', 'Tanya Tim')}
                            </Btn>
                          </div>
                        </div>
                      </Collapse>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        <div style={{ height: 60 }} />
      </div>
    </Screen>
  )
}

/** Three ways to practise a chapter: objective MCQs, flash cards, and a quick-fire speed quiz. */
function PracticeModes({ pack, chapter, sets: objSets, onObjective }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const sp = chapter.speed
  const speedSets = sp?.sets || []
  const fc = chapter.flashcards
  const cards = fc?.cards || []
  const known = cards.filter((c) => knownCards().has(c.id)).length
  const mixBest = speedSets[0] ? speedBest(speedSets[0].id) : null
  const nObj = objSets.reduce((n, s) => n + s.qids.length, 0)
  const nSets = objSets.length

  const chooseSpeed = () =>
    nav.openSheet((close) => (
      <ModeSheet
        icon={<Lightning size={22} weight="fill" />}
        tone="speed"
        title={tr(sp.title, undefined, lang)}
        sub={t('15 quick taps. Right answers move on by themselves.', '15 tekanan pantas. Jawapan betul terus ke soalan seterusnya.')}
        rows={speedSets.map((s) => {
          const b = speedBest(s.id)
          return { id: s.id, label: s.label, sub: s.sub, right: b ? `${b.score}/${b.of}` : '' }
        })}
        onPick={(id) => { close(); nav.push('SpeedQuiz', { topicId: chapter.id, set: id }, 'up') }}
      />
    ))

  return (
    <>
      <div className="pad section-head" style={{ marginTop: 22 }}>
        <h3 className="h3">{t('Practice modes', 'Mod latihan')}</h3>
        <span className="tiny faint">{t('Pick how you want to drill', 'Pilih cara latihan')}</span>
      </div>
      <div className="pad pm-list">
        {nSets > 0 && <Tap className="pm-row obj" onClick={onObjective}>
          <span className="pm-ico"><ListChecks size={22} weight="fill" /></span>
          <div className="grow">
            <b>{t('Objective', 'Objektif')}</b>
            <span>{t(`${nSets} set${nSets > 1 ? 's' : ''} · ${nObj} SPM-style MCQs · whole chapter`, `${nSets} set · ${nObj} soalan gaya SPM · satu bab`)}</span>
          </div>
          <CaretRight size={16} weight="bold" className="faint" />
        </Tap>}
        {fc && (
        <Tap className="pm-row flash" onClick={() => nav.push('Flashcards', { topicId: chapter.id, deck: fc.start }, 'up')}>
          <span className="pm-ico"><Cards size={22} weight="fill" /></span>
          <div className="grow">
            <b>{t('Flash cards', 'Kad imbas')}</b>
            <span>{t(`${cards.length} cards · ${known} marked "Got it"`, `${cards.length} kad · ${known} ditanda "Faham"`)}</span>
          </div>
          <CaretRight size={16} weight="bold" className="faint" />
        </Tap>
        )}
        {sp && (
        <Tap className="pm-row speed" onClick={chooseSpeed}>
          <span className="pm-ico"><Lightning size={22} weight="fill" /></span>
          <div className="grow">
            <b>{tr(sp.title, undefined, lang)}</b>
            <span>{tr(sp.blurb, undefined, lang)}{mixBest ? t(` · best ${mixBest.score}/${mixBest.of}`, ` · terbaik ${mixBest.score}/${mixBest.of}`) : ''}</span>
          </div>
          <CaretRight size={16} weight="bold" className="faint" />
        </Tap>
        )}
      </div>
    </>
  )
}

function ModeSheet({ icon, tone, title, sub, rows, onPick }) {
  const t = useT()
  return (
    <div className="pm-sheet">
      <div className="row gap-10">
        <span className={cx('pm-ico', tone)}>{icon}</span>
        <div className="grow">
          <h3 className="h3">{title}</h3>
          <span className="tiny faint">{sub}</span>
        </div>
      </div>
      <div className="pm-sheet-rows">
        {rows.map((r) => (
          <Tap key={r.id} className="pm-sheet-row" onClick={() => onPick(r.id)}>
            <div className="grow">
              <b>{t(r.label.en, r.label.ms)}</b>
              <span>{t(r.sub.en, r.sub.ms)}</span>
            </div>
            {r.right && <span className="pm-badge num">{r.right}</span>}
            <CaretRight size={15} weight="bold" className="faint" />
          </Tap>
        ))}
      </div>
    </div>
  )
}


/** Split a subtopic's practice questions into sets of up to 15 (Set 1, Set 2 …). */
const SET_SIZE = 15
function practiceSets(qids) {
  const out = []
  for (let i = 0; i < qids.length; i += SET_SIZE) {
    const n = out.length + 1
    out.push({ id: `p${n}`, label: { en: `Set ${n}`, ms: `Set ${n}` }, qids: qids.slice(i, i + SET_SIZE) })
  }
  return out
}

/** One playable set row, shared by both sheets. */
function SetRow({ label, sub, onClick }) {
  const lang = useLang()
  return (
    <Tap className="obj-all" onClick={onClick}>
      <span className="obj-set-ico"><Stack size={18} weight="fill" /></span>
      <div className="grow">
        <b>{tr(label, undefined, lang)}</b>
        <span>{sub}</span>
      </div>
      <span className="obj-play"><Play size={16} weight="fill" /></span>
    </Tap>
  )
}

function useStartSet(close) {
  const nav = useNav()
  return (qids, title) => {
    close()
    nav.push('Practice', { mode: 'topic', qids: shuffle(qids), title }, 'up')
  }
}

/** "Objective" in Practice modes: the whole-chapter, SPM-style sets only. */
function ObjectiveSheet({ sets, range, close }) {
  const t = useT()
  const start = useStartSet(close)
  return (
    <div className="pm-sheet obj-sheet">
      <div className="row gap-10">
        <span className="pm-ico obj"><ListChecks size={22} weight="fill" /></span>
        <div className="grow">
          <h3 className="h3">{t('Objective sets', 'Set objektif')}</h3>
          <span className="tiny faint">{t('Whole chapter, SPM style. Shuffled every time.', 'Satu bab, gaya SPM. Disusun rawak setiap kali.')}</span>
        </div>
      </div>
      <div className="obj-subs obj-list">
        {sets.map((s) => (
          <SetRow
            key={s.id}
            label={s.label}
            sub={t(`${s.qids.length} questions · ${range}`, `${s.qids.length} soalan · ${range}`)}
            onClick={() => start(s.qids, s.label)}
          />
        ))}
        <div className="obj-soon">{t('More sets coming soon', 'Set lain akan datang')}</div>
      </div>
    </div>
  )
}

/** Tapping a subtopic: that subtopic's own practice sets. */
function SubtopicSheet({ sp, sets, close }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const start = useStartSet(close)
  const both = (fn) => ({ en: fn('en'), ms: fn('ms') })
  const n = sets.length
  return (
    <div className="pm-sheet obj-sheet">
      <div className="row gap-10">
        <span className="obj-code obj-code-lg num">{sp.code}</span>
        <div className="grow">
          <h3 className="h3">{tr(sp.name, undefined, lang)}</h3>
          <span className="tiny faint">
            {n ? t(`${n} practice set${n > 1 ? 's' : ''} · shuffled every time`, `${n} set latihan · disusun rawak setiap kali`) : t('Practice sets coming soon', 'Set latihan akan datang')}
          </span>
        </div>
      </div>
      {sp.desc && <p className="obj-desc obj-desc-top">{tr(sp.desc, undefined, lang)}</p>}
      <div className="obj-subs obj-list">
        {sets.map((s) => (
          <SetRow
            key={s.id}
            label={s.label}
            sub={t(`${s.qids.length} questions · ${sp.code} only`, `${s.qids.length} soalan · ${sp.code} sahaja`)}
            onClick={() => start(s.qids, both((l) => `${sp.code} ${tr(sp.name, undefined, l)} · ${s.label[l]}`))}
          />
        ))}
        <div className="obj-soon">{t('More sets coming soon', 'Set lain akan datang')}</div>
      </div>
      <div className="obj-ask">
        <Btn
          kind="ghost"
          size="sm"
          icon={<ChatCircleDots size={14} weight="bold" />}
          onClick={() => { close(); nav.push('TutorChat', { prompt: t(`Help me with ${sp.code} ${tr(sp.name, undefined, 'en')}`, `Bantu saya topik ${sp.code} ${tr(sp.name, undefined, 'ms')}`) }, 'up') }}
        >
          {t('Ask Tim about this', 'Tanya Tim tentang ini')}
        </Btn>
      </div>
    </div>
  )
}
