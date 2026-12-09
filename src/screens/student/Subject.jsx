import { useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { CaretRight, Lock, CheckCircle, Target, TreeStructure, Play, ChatCircleDots, WarningCircle, Info, ArrowCounterClockwise } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { TopBar, Seg, Tap, Bar, Btn, Rise } from '../../components/ui.jsx'
import { SubjIcon } from '../../components/bits.jsx'
import { Ring, rampColor, rampInk, RAMP } from '../../components/charts.jsx'
import { SUBJECTS, TP, tpFromMastery, masteryLabel } from '../../data/curriculum.js'
import { cx } from '../../lib/util.js'
import { CurriculumPlate } from '../../components/CurriculumPlate.jsx'
import { SyllabusLink } from './Syllabus.jsx'

export function Subject({ id, view: initialView }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode } = useStore()
  const s = pack.subjects.find((x) => x.id === id) || pack.subjects[0]
  const S = SUBJECTS[s.id]
  const ref = useRef(null)
  const [view, setView] = useState(initialView === 'map' && s.map ? 'map' : 'topics')
  const [formFilter, setFormFilter] = useState('all')
  const hasForms = s.topics.some((x) => x.form)
  const shownTopics = hasForms && formFilter !== 'all' ? s.topics.filter((x) => String(x.form) === formFilter) : s.topics
  const done = s.topics.filter((x) => x.status === 'done').length

  const openTopic = (x) => {
    if (x.featured || x.sps) return nav.push('Topic', { subj: s.id, topicId: x.id })
    nav.openSheet((close) => <TopicSheet topic={x} subj={s} close={close} />)
  }

  return (
    <Screen>
      <TopBar title={tr(S.name, undefined, lang)} scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="subj-hero" style={{ '--c': S.color, '--s': S.soft }}>
          <div className="subj-hero-bg"><SubjIcon id={s.id} size={220} weight="duotone" color={S.color} /></div>
          <div className="pad" style={{ paddingTop: 'calc(var(--safe-top) + 56px)' }}>
            <div className="row gap-14">
              <Ring value={s.mastery} size={74} stroke={7} color={S.color} track="rgba(255,255,255,.7)">
                <span className="num" style={{ fontWeight: 750, fontSize: 19 }}>{s.mastery}<small style={{ fontSize: 11 }}>%</small></span>
              </Ring>
              <div className="grow">
                <div className="eyebrow" style={{ color: S.color }}>{t(`${done} of ${s.topics.length} chapters done`, `${done} daripada ${s.topics.length} bab selesai`)}</div>
                <h1 className="subj-hero-title">{tr(S.name, undefined, lang)}</h1>
                <div className="subj-hero-cur">{tr(s.current, undefined, lang)}</div>
              </div>
            </div>
            {s.grade && (
              <div className="grade-card">
                <div><span>{t('Predicted', 'Ramalan')}</span><b>{s.grade.now}</b></div>
                <div className="grade-arrow"><motion.i initial={{ width: 0 }} animate={{ width: `${s.grade.confidence * 100}%` }} transition={{ delay: 0.3, duration: 1 }} /></div>
                <div><span>{t('Target', 'Sasaran')}</span><b>{s.grade.target}</b></div>
                <div className="grade-note">{t(`${Math.round(s.grade.confidence * 100)}% likely if you keep your rhythm`, `${Math.round(s.grade.confidence * 100)}% berkemungkinan jika rentak dikekalkan`)}</div>
              </div>
            )}
            {s.mustPass && (
              <div className="mustpass"><WarningCircle size={15} weight="fill" /> {t('Must-pass for your SPM certificate. Tim keeps this one safe.', 'Wajib lulus untuk sijil SPM. Tim pastikan subjek ini selamat.')}</div>
            )}
          </div>
        </div>

        {s.id === 'mt' && (
          <div className="pad" style={{ marginTop: 16 }}>
            <SyllabusLink />
          </div>
        )}

        {s.map && (
          <div className="pad" style={{ marginTop: 16 }}>
            <Seg value={view} onChange={setView} options={[{ value: 'topics', label: t('Chapters', 'Bab') }, { value: 'map', label: t('My map', 'Peta saya') }]} />
          </div>
        )}

        {view === 'topics' ? (
          <div className="pad topic-list">
            {hasForms && (
              <div style={{ marginBottom: 8 }}>
                <Seg
                  value={formFilter}
                  onChange={setFormFilter}
                  options={[
                    { value: 'all', label: t(`All (${s.topics.length})`, `Semua (${s.topics.length})`) },
                    { value: '4', label: t('Form 4 (8)', 'Tingkatan 4 (8)') },
                    { value: '5', label: t('Form 5 (5)', 'Tingkatan 5 (5)') },
                  ]}
                />
              </div>
            )}
            {shownTopics.map((x, i) => (
              <Rise key={x.id} delay={0.02 * i}>
                <Tap className={cx('topic-row', x.status)} onClick={() => openTopic(x)}>
                  <span className="topic-ch num">{x.status === 'done' ? <CheckCircle size={20} weight="fill" /> : x.status === 'upcoming' ? <Lock size={16} weight="bold" /> : x.ch}</span>
                  <div className="grow" style={{ minWidth: 0 }}>
                    <div className="topic-name">
                      {x.form ? `${t(`F${x.form} Ch ${x.ch}`, `T${x.form} Bab ${x.ch}`)} · ` : ''}{tr(x.name, undefined, lang)}
                    </div>
                    {x.sps && <div className="tiny faint" style={{ marginTop: 2 }}>{x.sps.length} {t('KSSM subtopics', 'subtopik KSSM')}</div>}
                    {x.status !== 'upcoming' && x.status !== 'next' ? (
                      <div className="row gap-8" style={{ marginTop: 7 }}>
                        <Bar value={x.mastery} className="thin grow" color={x.status === 'gap' ? 'var(--coral)' : S.color} delay={0.1 + i * 0.03} />
                        <span className="tiny num faint" style={{ fontWeight: 700, minWidth: 30, textAlign: 'right' }}>{x.mastery}%</span>
                      </div>
                    ) : (
                      <div className="tiny faint" style={{ marginTop: 4 }}>{x.status === 'next' ? t('Up next in class', 'Seterusnya dalam kelas') : t('Later this year', 'Akan datang')}</div>
                    )}
                  </div>
                  {x.status === 'current' && <span className="chip xs lime">{t('Now', 'Kini')}</span>}
                  {x.status === 'gap' && <span className="chip xs coral">{t('Gap', 'Jurang')}</span>}
                  {x.tp && x.status !== 'upcoming' && mode === 'secondary' && <span className="tp sm">TP{x.tp}</span>}
                  <CaretRight size={16} weight="bold" className="faint" />
                </Tap>
              </Rise>
            ))}
          </div>
        ) : (
          <UnderstandingMap />
        )}
        <div style={{ height: 60 }} />
      </div>
    </Screen>
  )
}

function TopicSheet({ topic, subj, close }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const S = SUBJECTS[subj.id]
  const locked = topic.status === 'upcoming' || topic.status === 'next'
  const featured = subj.topics.find((x) => x.featured)
  return (
    <div className="sheet-body">
      <div className="row gap-12">
        <span className="sheet-ico" style={{ background: S.soft }}>{locked ? <Lock size={22} weight="duotone" color={S.color} /> : <SubjIcon id={subj.id} size={24} />}</span>
        <div className="grow">
          <div className="eyebrow">{t('Chapter', 'Bab')} {topic.ch}</div>
          <div className="h3">{tr(topic.name, undefined, lang)}</div>
        </div>
      </div>
      <p className="sheet-p">
        {locked
          ? t('This chapter unlocks when your class reaches it — so you’re never pushed ahead of your teacher. You can still preview the key ideas.', 'Bab ini dibuka apabila kelas kamu sampai — supaya kamu tidak didesak mendahului guru. Kamu masih boleh pratonton idea utama.')
          : t(`You’ve covered this chapter (TP${topic.tp}). Tim will bring parts of it back in your daily session when they start to fade.`, `Kamu sudah melalui bab ini (TP${topic.tp}). Tim akan bawa semula bahagiannya dalam sesi harian apabila ia mula pudar.`)}
      </p>
      <div className="col gap-8" style={{ marginTop: 16 }}>
        {!locked && <Btn kind="ink" block icon={<ArrowCounterClockwise size={18} weight="bold" />} onClick={() => { close(); nav.push('Practice', { mode: 'refresh' }, 'up') }}>{t('2-minute refresh', 'Segar semula 2 minit')}</Btn>}
        {featured && <Btn kind="outline" block onClick={() => { close(); nav.push('Topic', { subj: subj.id, topicId: featured.id }) }}>{t('Go to current chapter', 'Pergi ke bab semasa')}</Btn>}
        {locked && <Btn kind="ghost" block onClick={close}>{t('Got it', 'Faham')}</Btn>}
      </div>
    </div>
  )
}

/* ========================= Understanding Map ========================= */
function UnderstandingMap() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress } = useStore()
  const M = pack.map
  const W = 380
  const pos = Object.fromEntries(M.nodes.map((n) => [n.id, n]))
  const m = (id) => progress.skills[id] ?? 0
  const rootWeak = m(M.root) < 55
  // trace path from root to current
  const pathEdges = useMemo(() => {
    const set = new Set()
    const dfs = (from, seen = []) => {
      if (from === M.current) { seen.forEach((e) => set.add(e)); return true }
      let ok = false
      M.edges.filter(([a]) => a === from).forEach(([a, b]) => { if (dfs(b, [...seen, a + '>' + b])) ok = true })
      return ok
    }
    if (rootWeak) dfs(M.root)
    return set
  }, []) // eslint-disable-line

  const open = (id) => nav.openSheet((close) => <NodeSheet id={id} close={close} />)

  return (
    <div className="umap-wrap">
      <div className="subject-plate"><CurriculumPlate pack={pack} onOpen={open} /></div>
      <details className="map-network"><summary>{t('Full skill map', 'Peta kemahiran penuh')}</summary>
      <div className="pad umap-legend">
        <span className="tiny faint">{t('Weak', 'Lemah')}</span>
        <span className="umap-ramp">{RAMP.map((c) => <i key={c} style={{ background: c }} />)}</span>
        <span className="tiny faint">{t('Mastered', 'Mahir')}</span>
        <span className="grow" />
        <span className="umap-key"><i className="here" />{t('You’re here', 'Kamu di sini')}</span>
        {rootWeak && <span className="umap-key"><i className="root" />{t('Root gap', 'Jurang asas')}</span>}
      </div>
      <div className="umap">
        <svg viewBox={`0 0 ${W} ${M.height + 34}`} width="100%" style={{ display: 'block' }}>
          <defs>
            <pattern id="umap-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="rgba(19,34,28,.08)" /></pattern>
          </defs>
          <rect width={W} height={M.height + 34} fill="url(#umap-dots)" />
          {M.sections.map((s, i) => (
            <g key={i}>
              {i > 0 && <line x1="16" x2={W - 16} y1={s.y - 14} y2={s.y - 14} stroke="rgba(19,34,28,.12)" strokeDasharray="3 5" />}
              <text x="18" y={s.y + 4} className="umap-sec">{tr(s.label, undefined, lang).toUpperCase()}</text>
            </g>
          ))}
          {M.edges.map(([a, b], i) => {
            const A = pos[a], B = pos[b]
            if (!A || !B) return null
            const hot = pathEdges.has(a + '>' + b)
            const my = (A.y + B.y) / 2
            const d = `M${A.x} ${A.y} C${A.x} ${my}, ${B.x} ${my}, ${B.x} ${B.y}`
            return (
              <motion.path key={i} d={d} fill="none" stroke={hot ? 'var(--coral)' : 'rgba(19,34,28,.16)'} strokeWidth={hot ? 2.5 : 1.6} strokeDasharray={hot ? '6 5' : undefined}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 + i * 0.03, duration: 0.8 }} className={hot ? 'umap-flow' : ''} />
            )
          })}
          {M.nodes.map((n, i) => {
            const v = m(n.id)
            const isCur = n.id === M.current
            const isRoot = n.id === M.root && rootWeak
            const isNext = n.id === M.next
            const locked = v === 0
            const name = tr(pack.skills[n.id]?.name, undefined, lang)
            const words = wrap(name, 14)
            return (
              <motion.g key={n.id} className="umap-node" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.04, type: 'spring', stiffness: 260, damping: 18 }} style={{ transformOrigin: `${n.x}px ${n.y}px`, cursor: 'pointer' }} onClick={() => open(n.id)}>
                {isCur && <circle cx={n.x} cy={n.y} r="34" fill="none" stroke="var(--lime-ink, #8DB41C)" strokeWidth="2" className="umap-pulse" style={{ transformOrigin: `${n.x}px ${n.y}px` }} />}
                {isRoot && <circle cx={n.x} cy={n.y} r="33" fill="none" stroke="var(--coral)" strokeWidth="2.5" strokeDasharray="4 4" className="umap-spin" style={{ transformOrigin: `${n.x}px ${n.y}px` }} />}
                <circle cx={n.x} cy={n.y} r="25" fill={locked ? '#fff' : rampColor(v)} stroke={isCur ? 'var(--ink)' : '#fff'} strokeWidth={isCur ? 3 : 3} strokeDasharray={locked ? '4 4' : undefined} style={locked ? { stroke: 'rgba(19,34,28,.25)' } : undefined} />
                {locked ? (
                  <text x={n.x} y={n.y + 4} textAnchor="middle" className="umap-lock">{isNext ? t('next', 'seterus') : '·'}</text>
                ) : (
                  <text x={n.x} y={n.y + 4.5} textAnchor="middle" className="umap-val" fill={rampInk(v)}>{v}</text>
                )}
                {words.map((w, k) => (
                  <text key={k} x={n.x} y={n.y + 42 + k * 12.5} textAnchor="middle" className="umap-label">{w}</text>
                ))}
                {isCur && (
                  <g transform={`translate(${n.x + 18}, ${n.y - 36})`}>
                    <rect x="0" y="0" rx="9" width="64" height="19" fill="var(--ink)" />
                    <text x="32" y="13" textAnchor="middle" className="umap-tag">{t('you’re here', 'kamu di sini')}</text>
                  </g>
                )}
                {isRoot && (
                  <g transform={`translate(${n.x + 16}, ${n.y - 36})`}>
                    <rect x="0" y="0" rx="9" width="58" height="19" fill="var(--coral)" />
                    <text x="29" y="13" textAnchor="middle" className="umap-tag">{t('root gap', 'jurang')}</text>
                  </g>
                )}
              </motion.g>
            )
          })}
        </svg>
      </div>
      {rootWeak && (
        <div className="pad">
          <Tap className="umap-callout" onClick={() => open(M.root)}>
            <TreeStructure size={20} weight="duotone" />
            <div className="grow">
              <b>{t('Why this chapter feels hard', 'Kenapa bab ini terasa sukar')}</b>
              <span>{t(`It sits on ${tr(pack.skills[M.root].name, undefined, 'en')} (${tr(pack.skills[M.root].where, undefined, 'en')}), which is still shaky. Fixing that first makes everything above it easier.`, `Ia bergantung pada ${tr(pack.skills[M.root].name, undefined, 'ms')} (${tr(pack.skills[M.root].where, undefined, 'ms')}), yang masih belum kukuh. Membaikinya dahulu memudahkan semua di atasnya.`)}</span>
            </div>
            <CaretRight size={16} weight="bold" />
          </Tap>
        </div>
      )}
      </details>
    </div>
  )
}

function wrap(s, n) {
  const out = []
  let cur = ''
  s.split(' ').forEach((w) => {
    if ((cur + ' ' + w).trim().length > n && cur) { out.push(cur); cur = w } else cur = (cur + ' ' + w).trim()
  })
  if (cur) out.push(cur)
  return out.slice(0, 3)
}

function NodeSheet({ id, close }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress } = useStore()
  const sk = pack.skills[id]
  const v = progress.skills[id] ?? 0
  const tp = tpFromMastery(v)
  const ml = masteryLabel(v)
  const kids = Object.entries(pack.skills).filter(([, x]) => x.parent === id).map(([k]) => k)
  const ids = [id, ...kids]
  const qids = Object.values(pack.questions).filter((q) => ids.includes(q.skill)).map((q) => q.id)
  const mis = Object.entries(pack.mis).filter(([, x]) => x.root === id || ids.includes(x.root))
  const misState = progress.mis
  const deps = pack.map.edges.filter(([, b]) => b === id).map(([a]) => a)
  return (
    <div className="sheet-body">
      <div className="row gap-12">
        <span className="node-chip" style={{ background: v ? rampColor(v) : '#fff', color: rampInk(v) }}>{v || '—'}</span>
        <div className="grow">
          <div className="eyebrow">{tr(sk.where, undefined, lang)}</div>
          <div className="h3">{tr(sk.name, undefined, lang)}</div>
        </div>
        {v > 0 && <span className={cx('chip sm', ml.tone)}>{tr(ml, undefined, lang)}</span>}
      </div>
      {v > 0 && (
        <div className="node-tp">
          <span className="tp">TP{tp}</span>
          <span className="small">{tr(TP[tp], undefined, lang)}</span>
        </div>
      )}
      {deps.length > 0 && (
        <div className="node-deps">
          <span className="tiny faint" style={{ fontWeight: 700 }}>{t('BUILT ON', 'DIBINA ATAS')}</span>
          {deps.map((d) => (
            <span key={d} className="node-dep"><i style={{ background: rampColor(progress.skills[d] ?? 0) }} />{tr(pack.skills[d].name, undefined, lang)} <b className="num">{progress.skills[d] ?? 0}</b></span>
          ))}
        </div>
      )}
      {mis.length > 0 && (
        <div className="node-mis">
          {mis.slice(0, 3).map(([k, x]) => (
            <div key={k} className="node-mis-row">
              <span className={cx('mis-dot', misState[k] || 'none')} />
              <span className="grow small">{tr(x.name, undefined, lang)}</span>
              <span className="tiny faint">{misState[k] === 'active' ? t('active', 'aktif') : misState[k] === 'checking' ? t('re-checking', 'disemak') : misState[k] === 'fixed' ? t('fixed', 'dibaiki') : t('not seen', 'tiada')}</span>
            </div>
          ))}
        </div>
      )}
      <div className="col gap-8" style={{ marginTop: 18 }}>
        {qids.length > 0 ? (
          <Btn kind="ink" block icon={<Play size={17} weight="fill" />} onClick={() => { close(); nav.push('Practice', { mode: 'topic', qids: qids.slice(0, 6) }, 'up') }}>{t(`Practise (${Math.min(6, qids.length)})`, `Latih (${Math.min(6, qids.length)})`)}</Btn>
        ) : v === 0 ? (
          <div className="sheet-note"><Info size={15} weight="bold" /> {t('Unlocks when your class reaches it.', 'Dibuka apabila kelas kamu sampai.')}</div>
        ) : (
          <Btn kind="ink" block icon={<Play size={17} weight="fill" />} onClick={() => { close(); nav.push('Practice', { mode: 'refresh' }, 'up') }}>{t('Quick refresh', 'Segar semula')}</Btn>
        )}
      </div>
    </div>
  )
}
