import { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { TreeStructure, ArrowRight, Warning, Sparkle, CheckCircle, Users, Clock, Lightning, ChatCircleText, PaperPlaneTilt, Printer, CaretRight, Eye, ArrowDown, Target, Moon, WifiSlash, Plant, Heart } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { TopBar, Seg, Tap, Bar, Btn, Rise, Avatar, Switch, CountUp } from '../../components/ui.jsx'
import { LineChart, Sparkline, rampColor, rampInk, RAMP } from '../../components/charts.jsx'
import { BrandMark } from '../../components/Kancil.jsx'
import { MathText } from '../../components/MathText.jsx'
import { CLASSES, CLUSTERS, ROSTER, HEAT_COLS, PLAN_15, PAIRS } from '../../data/classroom.js'
import { cx } from '../../lib/util.js'

const byName = Object.fromEntries(ROSTER.map((s) => [s.name, s]))

/* =========================== CLASS DASHBOARD =========================== */
export function ClassDash({ id = '2amanah', view: v0 }) {
  const t = useT()
  const lang = useLang()
  const ref = useRef(null)
  const c = CLASSES.find((x) => x.id === id) || CLASSES[0]
  const main = c.id === '2amanah'
  const [view, setView] = useState(v0 || 'overview')
  return (
    <Screen>
      <TopBar title={c.name} sub={tr(c.subject, undefined, lang)} scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad" style={{ paddingTop: 66 }}>
          <div className="eyebrow">{tr(c.subject, undefined, lang)} · {tr(c.topic, undefined, lang)}</div>
          <h1 className="h1" style={{ marginTop: 4 }}>{c.name}</h1>
        </div>
        <div className="pad cd-kpis">
          <div><b className="num"><CountUp to={c.avg} />%</b><span>{t('understanding', 'kefahaman')}</span></div>
          <div><b className="num">{c.active}<small>/{c.students}</small></b><span>{t('active', 'aktif')}</span></div>
          <div><b className="num">{c.readiness}%</b><span>{t('ready', 'sedia')}</span></div>
        </div>
        <div className="pad" style={{ marginTop: 14 }}>
          <Seg value={view} onChange={setView} options={[{ value: 'overview', label: t('Insights', 'Wawasan') }, { value: 'heat', label: t('Heatmap', 'Peta haba') }, { value: 'students', label: t('Students', 'Murid') }]} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={view} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            {view === 'overview' && <Overview c={c} main={main} />}
            {view === 'heat' && <Heatmap />}
            {view === 'students' && <Students />}
          </motion.div>
        </AnimatePresence>
        <div style={{ height: 60 }} />
      </div>
    </Screen>
  )
}

function Overview({ c, main }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state } = useStore()
  const clusters = main ? CLUSTERS : CLUSTERS.slice(1).map((k) => ({ ...k, count: Math.max(2, Math.round(k.count * 0.5)) }))
  const quiet = ROSTER.filter((s) => s.lastSeen >= 5 || s.calib === 'over').slice(0, 3)
  return (
    <div>
      <div className="pad section-head" style={{ marginTop: 20 }}>
        <h3 className="h3 row gap-6"><BrandMark size={18} /> {t('Misconception clusters', 'Kluster salah faham')}</h3>
      </div>
      <div className="pad col gap-10">
        {clusters.map((k, i) => {
          const assigned = state.teacher.assigned[k.id]
          return (
            <Rise key={k.id} delay={i * 0.05}>
              <Tap className={cx('cluster', k.severity)} onClick={() => nav.push('Insight', { id: k.id, cls: c.id })}>
                <div className="row gap-10">
                  <span className="cluster-n num">{k.count}</span>
                  <div className="grow">
                    <div className="cluster-title">{tr(k.title, undefined, lang)}</div>
                    <div className="tiny faint" style={{ marginTop: 2 }}>{t(`${k.count} students`, `${k.count} murid`)}{k.rootStudents.length && main ? t(` · ${k.rootStudents.length} root gap`, ` · ${k.rootStudents.length} jurang asas`) : ''}</div>
                  </div>
                  {assigned ? <span className="chip xs jade"><CheckCircle size={11} weight="fill" /> {t('Assigned', 'Ditugaskan')}</span> : <CaretRight size={16} weight="bold" className="faint" />}
                </div>
                <div className="cluster-ex">
                  <span><MathText>{k.example.q}</MathText></span>
                  <ArrowRight size={12} weight="bold" />
                  <span className="strike-c"><MathText>{k.example.wrong}</MathText></span>
                </div>
                {main && k.rootStudents.length > 0 && (
                  <div className="cluster-root"><TreeStructure size={13} weight="fill" /> {tr(k.root, undefined, lang)}</div>
                )}
                <div className="cluster-avs">
                  {k.students.slice(0, 7).map((n) => <Avatar key={n} name={n} size={24} style={{ marginLeft: -6, border: '2px solid #fff' }} />)}
                  {k.students.length > 7 && <span className="tiny faint" style={{ marginLeft: 4 }}>+{k.students.length - 7}</span>}
                </div>
              </Tap>
            </Rise>
          )
        })}
      </div>

      <div className="pad section-head" style={{ marginTop: 22 }}>
        <h3 className="h3">{t('Class understanding', 'Kefahaman kelas')}</h3>
        <span className="tiny faint">{t('6 weeks', '6 minggu')}</span>
      </div>
      <div className="pad">
        <div className="card pad">
          <LineChart data={c.trend} labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6']} height={130} format={(v) => v + '%'} />
        </div>
      </div>

      {main && (
        <>
          <div className="pad section-head" style={{ marginTop: 22 }}>
            <h3 className="h3">{t('Quietly struggling', 'Bergelut secara senyap')}</h3>
          </div>
          <div className="pad col gap-8">
            {quiet.map((s) => (
              <Tap key={s.id} className="quiet-row" onClick={() => nav.push('StudentDetail', { id: s.id })}>
                <Avatar name={s.name} size={36} />
                <div className="grow">
                  <b className="small">{s.name}</b>
                  <div className="tiny faint">{s.lastSeen >= 5 ? t(`Not seen for ${s.lastSeen} days — was active daily`, `Tidak aktif ${s.lastSeen} hari — dahulu aktif setiap hari`) : t('Very confident, often wrong — hidden misconceptions', 'Sangat yakin, kerap salah — salah faham tersembunyi')}</div>
                </div>
                {s.lastSeen >= 5 ? <Moon size={18} weight="duotone" color="var(--kunyit-ink, #8A5A00)" /> : <Warning size={18} weight="duotone" color="var(--coral)" />}
              </Tap>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function Heatmap() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const [sort, setSort] = useState('312')
  const [tip, setTip] = useState(null)
  const rows = useMemo(() => [...ROSTER].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : a.m[sort] - b.m[sort])), [sort])
  return (
    <div>
      <div className="pad heat-legend">
        <span className="tiny faint">0</span>
        <span className="umap-ramp">{RAMP.map((c) => <i key={c} style={{ background: c }} />)}</span>
        <span className="tiny faint">100</span>
        <span className="grow" />
        <span className="tiny faint">{t('Tap a column to sort', 'Tekan lajur untuk susun')}</span>
      </div>
      <div className="heat-wrap">
        <div className="heat">
          <div className="heat-row head">
            <div className="heat-name" onClick={() => setSort('name')}>{t('Student', 'Murid')}</div>
            {HEAT_COLS.map((c) => (
              <div key={c.id} className={cx('heat-col', sort === c.id && 'on', c.id === '312' && 'focus')} onClick={() => setSort(c.id)}>
                <span>{tr(c.label, undefined, lang)}</span><small>{c.sub}</small>
              </div>
            ))}
          </div>
          {rows.map((s, i) => (
            <motion.div key={s.id} className="heat-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: Math.min(0.5, i * 0.012) }} layout>
              <div className="heat-name" onClick={() => nav.push('StudentDetail', { id: s.id })}>
                {s.rootGap && <i className="heat-flag" title="root gap" />}{s.first}
              </div>
              {HEAT_COLS.map((c) => {
                const v = s.m[c.id]
                return (
                  <div key={c.id} className="heat-cell" style={{ background: rampColor(v), color: rampInk(v) }}
                    onPointerEnter={() => setTip({ s: s.first, c: tr(c.label, undefined, lang), v })} onPointerLeave={() => setTip(null)}>
                    {v}
                  </div>
                )
              })}
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {tip && (
          <motion.div className="heat-tip" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <b>{tip.s}</b> · {tip.c} · <span className="num">{tip.v}%</span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="pad" style={{ marginTop: 12 }}>
        <div className="kssm-note"><TreeStructure size={14} weight="fill" /><span>{t('Left columns are Form 1 prerequisites. A red dot marks a student whose Form 2 struggle traces back to a Form 1 gap.', 'Lajur kiri ialah prasyarat Tingkatan 1. Titik merah menandakan murid yang kesukaran T2 berpunca daripada jurang T1.')}</span></div>
      </div>
    </div>
  )
}

function Students() {
  const nav = useNav()
  const t = useT()
  const rows = [...ROSTER].sort((a, b) => a.avg - b.avg)
  return (
    <div className="pad col gap-6" style={{ marginTop: 14 }}>
      {rows.map((s) => (
        <Tap key={s.id} className="stu-row" onClick={() => nav.push('StudentDetail', { id: s.id })}>
          <Avatar name={s.name} size={36} />
          <div className="grow" style={{ minWidth: 0 }}>
            <div className="row gap-6">
              <b className="small">{s.name}</b>
              {s.b40 && <span className="chip xs ghost">B40</span>}
            </div>
            <div className="row gap-4" style={{ marginTop: 3, flexWrap: 'wrap' }}>
              {s.lastSeen >= 5 && <span className="chip xs kunyit">{t(`${s.lastSeen}d inactive`, `${s.lastSeen}h tidak aktif`)}</span>}
              {s.rootGap && <span className="chip xs coral">{t('Root gap', 'Jurang asas')}</span>}
              {s.calib === 'over' && <span className="chip xs ghost">{t('Overconfident', 'Terlalu yakin')}</span>}
              {!s.rootGap && s.lastSeen < 5 && s.calib !== 'over' && <span className="tiny faint">{t(`${s.days} days active`, `${s.days} hari aktif`)}</span>}
            </div>
          </div>
          <Sparkline data={s.trend} width={48} height={20} color={s.trend[5] >= s.trend[0] ? 'var(--jade-2)' : 'var(--coral)'} />
          <b className="num" style={{ width: 38, textAlign: 'right' }}>{s.avg}%</b>
        </Tap>
      ))}
    </div>
  )
}

/* =========================== INSIGHT =========================== */
export function Insight({ id = 'negcoef' }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state, actions } = useStore()
  const ref = useRef(null)
  const k = CLUSTERS.find((x) => x.id === id) || CLUSTERS[0]
  const assigned = state.teacher.assigned[k.id]
  const root = k.rootStudents
  const slip = k.students.filter((n) => !root.includes(n))
  const a = byName['Aiman Hakimi']
  const b = byName['Tan Mei Ling']
  const hasSplit = root.length > 0

  return (
    <Screen>
      <TopBar title={t('Insight', 'Wawasan')} sub="2 Amanah" scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad" style={{ paddingTop: 66 }}>
          <span className={cx('chip sm', k.severity === 'high' ? 'coral' : k.severity === 'med' ? 'kunyit' : 'ghost')}>
            {k.severity === 'high' ? t('High impact', 'Impak tinggi') : k.severity === 'med' ? t('Medium', 'Sederhana') : t('Low', 'Rendah')} · {t(`${k.count} students`, `${k.count} murid`)}
          </span>
          <h1 className="h2" style={{ marginTop: 10 }}>{tr(k.title, undefined, lang)}</h1>
        </div>

        <div className="pad" style={{ marginTop: 14 }}>
          <div className="card pad ins-ex">
            <div className="tiny faint" style={{ fontWeight: 700 }}>{t('WHAT THEY WROTE', 'APA YANG MEREKA TULIS')}</div>
            <div className="ins-ex-q"><MathText>{k.example.q}</MathText></div>
            <div className="ins-ex-row">
              <div className="ins-ex-a no"><span>{t('Wrong', 'Salah')}</span><MathText>{k.example.wrong}</MathText></div>
              <div className="ins-ex-a ok"><span>{t('Correct', 'Betul')}</span><MathText>{k.example.right}</MathText></div>
            </div>
          </div>
        </div>

        {hasSplit && (
          <>
            <div className="pad section-head" style={{ marginTop: 22 }}>
              <h3 className="h3">{t('Same answer. Different causes.', 'Jawapan sama. Punca berbeza.')}</h3>
            </div>
            <div className="pad">
              <div className="split">
                <div className="split-intro">
                  {t('Kancil asked each student one diagnostic probe:', 'Kancil tanya setiap murid satu soalan diagnostik:')} <b><MathText>−12 ÷ (−3)</MathText></b>
                </div>
                <div className="split-cols">
                  <div className="split-col root">
                    <div className="split-n num">{root.length}</div>
                    <b>{t('Got the probe wrong', 'Salah soalan diagnostik')}</b>
                    <span>{t('Root gap: Form 1 dividing negatives. Repairing Form 1 first.', 'Jurang asas: pembahagian negatif T1. Baiki T1 dahulu.')}</span>
                    <div className="split-avs">{root.map((n) => <Avatar key={n} name={n} size={24} style={{ marginLeft: -5, border: '2px solid #fff' }} />)}</div>
                  </div>
                  <div className="split-col slip">
                    <div className="split-n num">{slip.length}</div>
                    <b>{t('Got the probe right', 'Betul soalan diagnostik')}</b>
                    <span>{t('Application slip only. One worked example + practice.', 'Silap aplikasi sahaja. Satu contoh + latihan.')}</span>
                    <div className="split-avs">{slip.map((n) => <Avatar key={n} name={n} size={24} style={{ marginLeft: -5, border: '2px solid #fff' }} />)}</div>
                  </div>
                </div>
                <div className="split-pair">
                  <PairCard s={a} label={t('Aiman', 'Aiman')} path={[t('Probe ✗', 'Diagnostik ✗'), t('Form 1 repair', 'Baiki T1'), t('Twin ✓', 'Kembar ✓')]} root />
                  <PairCard s={b} label={t('Mei Ling', 'Mei Ling')} path={[t('Probe ✓', 'Diagnostik ✓'), t('Worked example', 'Contoh'), t('Twin ✓', 'Kembar ✓')]} />
                </div>
              </div>
            </div>
          </>
        )}

        <div className="pad section-head" style={{ marginTop: 22 }}>
          <h3 className="h3">{t('Where it comes from — and where it’s going', 'Dari mana asalnya — dan ke mana ia menuju')}</h3>
        </div>
        <div className="pad">
          <div className="card pad trace">
            <TraceNode tag={t('Root', 'Punca')} cls="root" title={tr(k.rootShort, undefined, lang)} sub={tr(k.root, undefined, lang)} />
            <TraceNode tag={t('Now', 'Kini')} cls="now" title={t('Ch 3 · SP 3.1.2', 'Bab 3 · SP 3.1.2')} sub={t('Changing the subject of a formula', 'Menukar perkara rumus')} />
            <TraceNode tag={t('Forecast', 'Ramalan')} cls="future" title={t('If left alone', 'Jika dibiarkan')} sub={tr(k.forecast, undefined, lang)} last />
          </div>
        </div>

        <div className="pad section-head" style={{ marginTop: 22 }}>
          <h3 className="h3 row gap-6"><Clock size={18} weight="bold" /> {t('Recommended 15-minute re-teach', 'Cadangan pengajaran semula 15 minit')}</h3>
        </div>
        <div className="pad">
          <div className="plan">
            {PLAN_15.map((p, i) => (
              <Rise key={i} delay={i * 0.06} className="plan-step">
                <span className="plan-min num">{p.min}<small>min</small></span>
                <div className="grow">
                  <b>{tr(p.title, undefined, lang)}</b>
                  <p>{tr(p.body, undefined, lang)}</p>
                  {i === 2 && (
                    <div className="pairs">
                      {PAIRS.map(([x, y]) => (
                        <span key={x} className="pair"><Avatar name={x} size={22} /><Avatar name={y} size={22} style={{ marginLeft: -6 }} /><small>{x.split(' ')[0]} + {y.split(' ')[0]}</small></span>
                      ))}
                    </div>
                  )}
                </div>
              </Rise>
            ))}
          </div>
        </div>

        <div className="pad" style={{ marginTop: 16 }}>
          <div className="kancil-did">
            <BrandMark size={20} />
            <div className="grow">
              <b>{t('Already done by Kancil', 'Sudah dibuat oleh Kancil')}</b>
              <span>{t(`Personal repair paths sent to all ${k.count} students. 3 have already fixed it.`, `Laluan pembaikan peribadi dihantar kepada ${k.count} murid. 3 sudah membaikinya.`)}</span>
            </div>
          </div>
        </div>

        <div className="pad col gap-8" style={{ marginTop: 16 }}>
          {assigned ? (
            <div className="assigned-box">
              <CheckCircle size={22} weight="fill" />
              <div><b>{t('Assigned for tomorrow, Period 3', 'Ditugaskan untuk esok, Waktu 3')}</b><span>{t('Exit-ticket results will appear here before recess.', 'Keputusan tiket keluar akan muncul di sini sebelum rehat.')}</span></div>
            </div>
          ) : (
            <Btn kind="ink" block icon={<Lightning size={18} weight="fill" />} onClick={() => nav.push('Assign', { id: k.id }, 'up')}>{t('Use this plan + assign exit ticket', 'Guna pelan ini + tugaskan tiket keluar')}</Btn>
          )}
          <Btn kind="outline" block icon={<Printer size={18} weight="bold" />} onClick={() => nav.toast(t('Slides sent to your DELIMa Drive', 'Slaid dihantar ke DELIMa Drive anda'), { icon: <Printer size={16} weight="fill" /> })}>{t('Get 3 slides for the board', 'Dapatkan 3 slaid untuk papan')}</Btn>
        </div>
        <div style={{ height: 60 }} />
      </div>
    </Screen>
  )
}

function PairCard({ s, label, path, root }) {
  return (
    <div className={cx('pair-card', root && 'root')}>
      <div className="row gap-8"><Avatar name={s.name} size={28} /><b className="small">{label}</b></div>
      <div className="pair-path">
        {path.map((p, i) => (
          <span key={i} className="pp">{p}{i < path.length - 1 && <ArrowDown size={10} weight="bold" />}</span>
        ))}
      </div>
    </div>
  )
}

function TraceNode({ tag, cls, title, sub, last }) {
  return (
    <div className={cx('trace-node', cls)}>
      <div className="trace-rail"><i />{!last && <em />}</div>
      <div className="grow">
        <span className="trace-tag">{tag}</span>
        <b>{title}</b>
        <span>{sub}</span>
      </div>
    </div>
  )
}

/* =========================== STUDENT DETAIL =========================== */
export function StudentDetail({ id }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const ref = useRef(null)
  const s = ROSTER.find((x) => x.id === id) || ROSTER[0]
  const haziq = s.lastSeen >= 5
  const mis = CLUSTERS.filter((k) => k.students.includes(s.name))
  return (
    <Screen>
      <TopBar title={s.name} sub="2 Amanah" scrollRef={ref} />
      <div className="scroll" ref={ref}>
        <div className="pad sd-head" style={{ paddingTop: 66 }}>
          <Avatar name={s.name} size={64} />
          <div className="grow">
            <h1 className="h2">{s.name}</h1>
            <div className="row gap-6" style={{ marginTop: 6, flexWrap: 'wrap' }}>
              <span className="chip xs ghost">2 Amanah</span>
              {s.b40 && <span className="chip xs ghost">B40 · {t('offline pack on', 'pek luar talian')}</span>}
              {s.rootGap && <span className="chip xs coral">{t('Root gap', 'Jurang asas')}</span>}
            </div>
          </div>
        </div>

        {haziq && (
          <div className="pad" style={{ marginTop: 14 }}>
            <div className="risk-box">
              <div className="row gap-8"><Moon size={18} weight="fill" /><b>{t(`Inactive for ${s.lastSeen} days`, `Tidak aktif selama ${s.lastSeen} hari`)}</b></div>
              <p>{t('Haziq was practising daily, then stopped after a hard question on substitution where he used 3 hints and still got it wrong. Pattern suggests discouragement, not lack of ability.', 'Haziq berlatih setiap hari, kemudian berhenti selepas soalan sukar tentang penggantian di mana dia guna 3 petunjuk dan masih salah. Corak menunjukkan dia patah semangat, bukan kurang keupayaan.')}</p>
              <div className="risk-rec"><Sparkle size={14} weight="fill" /> {t('Suggested: a 3-question “easy win” set + a short word from you', 'Cadangan: set “kemenangan mudah” 3 soalan + sepatah kata daripada cikgu')}</div>
              <div className="row gap-8" style={{ marginTop: 12 }}>
                <Btn kind="ink" size="sm" className="grow" icon={<Heart size={15} weight="fill" />} onClick={() => nav.toast(t('Easy-win set + your note sent to Haziq', 'Set mudah + nota cikgu dihantar kepada Haziq'), { icon: <PaperPlaneTilt size={16} weight="fill" /> })}>{t('Send encouragement', 'Hantar galakan')}</Btn>
                <Btn kind="outline" size="sm" onClick={() => nav.toast(t('Message drafted for parent (WhatsApp)', 'Mesej untuk ibu bapa dirangka (WhatsApp)'), { icon: <ChatCircleText size={16} weight="fill" /> })}>{t('Parent', 'Ibu bapa')}</Btn>
              </div>
            </div>
          </div>
        )}

        <div className="pad sd-stats" style={{ marginTop: 14 }}>
          <div><b className="num">{s.avg}%</b><span>{t('understanding', 'kefahaman')}</span></div>
          <div><b className="num">{100 - s.hint}%</b><span>{t('no-hint solves', 'tanpa petunjuk')}</span></div>
          <div><b className="num">{s.days}/7</b><span>{t('days active', 'hari aktif')}</span></div>
        </div>

        <div className="pad section-head" style={{ marginTop: 20 }}><h3 className="h3">{t('Skills', 'Kemahiran')}</h3></div>
        <div className="pad">
          <div className="card sp-list">
            {HEAT_COLS.map((c, i) => (
              <div key={c.id} className="sp-row">
                <span className="sp-code num">{c.sub}</span>
                <div className="grow">
                  <div className="sp-name">{tr(c.label, undefined, lang)}</div>
                  <div className="row gap-8" style={{ marginTop: 6 }}>
                    <Bar value={s.m[c.id]} className="thin grow" color={s.m[c.id] < 45 ? 'var(--coral)' : 'var(--jade-2)'} delay={0.05 * i} />
                    <span className="tiny num" style={{ fontWeight: 700, width: 30, textAlign: 'right' }}>{s.m[c.id]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {mis.length > 0 && (
          <>
            <div className="pad section-head" style={{ marginTop: 20 }}><h3 className="h3">{t('Misconceptions', 'Salah faham')}</h3></div>
            <div className="pad col gap-8">
              {mis.map((k) => (
                <Tap key={k.id} className="alert-row coral" onClick={() => nav.push('Insight', { id: k.id })}>
                  <span className="alert-ico"><Warning size={18} weight="fill" /></span>
                  <div className="grow"><div className="alert-title">{tr(k.title, undefined, lang)}</div><div className="alert-sub">{k.rootStudents.includes(s.name) ? t('Root: Form 1 integers', 'Punca: integer T1') : t('Application slip', 'Silap aplikasi')}</div></div>
                  <CaretRight size={16} weight="bold" className="faint" />
                </Tap>
              ))}
            </div>
          </>
        )}

        <div className="pad section-head" style={{ marginTop: 20 }}><h3 className="h3">{t('How they learn best', 'Cara terbaik mereka belajar')}</h3></div>
        <div className="pad">
          <div className="card pad learn-style">
            <div><Eye size={16} weight="duotone" /><span>{t('Responds best to visual explanations (debt/number line) — 82% fix rate vs 54% for text-only', 'Paling berkesan dengan penerangan visual (hutang/garis nombor) — 82% berjaya vs 54% teks sahaja')}</span></div>
            <div><Target size={16} weight="duotone" /><span>{s.calib === 'over' ? t('Often “sure” but wrong → hidden misconceptions. Ask “how do you know?”', 'Kerap “yakin” tetapi salah → salah faham tersembunyi. Tanya “bagaimana kamu tahu?”') : s.calib === 'under' ? t('Underconfident: often right while “guessing”. Praise the reasoning.', 'Kurang yakin: kerap betul semasa “meneka”. Puji cara berfikirnya.') : t('Well-calibrated — knows what they know.', 'Kalibrasi baik — tahu apa yang diketahui.')}</span></div>
            <div><Clock size={16} weight="duotone" /><span>{t('Most active 8–10 pm on weekdays', 'Paling aktif 8–10 mlm hari bekerja')}</span></div>
          </div>
        </div>
        <div style={{ height: 60 }} />
      </div>
    </Screen>
  )
}

/* =========================== ASSIGN =========================== */
export function Assign({ id = 'negcoef' }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { actions } = useStore()
  const k = CLUSTERS.find((x) => x.id === id)
  const hw = !k
  const [who, setWho] = useState(hw ? 'class' : 'cluster')
  const [when, setWhen] = useState('tomorrow')
  const [exit, setExit] = useState(true)
  const [parent, setParent] = useState(false)
  const [busy, setBusy] = useState(false)
  const n = who === 'cluster' && k ? k.count : 32

  const go = () => {
    setBusy(true)
    setTimeout(() => {
      actions.assign(id, { who, when, exit, parent })
      nav.pop()
      setTimeout(() => nav.toast(t(`Assigned to ${n} students`, `Ditugaskan kepada ${n} murid`), { icon: <CheckCircle size={16} weight="fill" />, sub: hw ? t('Each gets a personalised set', 'Setiap murid dapat set peribadi') : t('Repair paths + exit ticket ready', 'Laluan pembaikan + tiket keluar sedia') }), 350)
    }, 900)
  }

  return (
    <Screen>
      <div className="assign">
        <div className="assign-top">
          <button className="link" onClick={() => nav.pop()}>{t('Cancel', 'Batal')}</button>
          <b>{hw ? t('Adaptive homework', 'Kerja rumah adaptif') : t('Assign plan', 'Tugaskan pelan')}</b>
          <span style={{ width: 50 }} />
        </div>
        <div className="scroll" style={{ paddingTop: 70 }}>
          <div className="pad">
            <div className="assign-what">
              <BrandMark size={22} />
              <div className="grow">
                <b>{hw ? t('Ch 3 · Algebraic Formulae', 'Bab 3 · Rumus Algebra') : tr(k.title, undefined, lang)}</b>
                <span>{hw ? t('10 questions · difficulty adapts to each student', '10 soalan · kesukaran menyesuaikan setiap murid') : t('15-min plan · repair path · 3-question exit ticket', 'Pelan 15 min · laluan pembaikan · tiket keluar 3 soalan')}</span>
              </div>
            </div>
          </div>
          <div className="pad" style={{ marginTop: 18 }}>
            <div className="group-title">{t('Who', 'Siapa')}</div>
            <Seg value={who} onChange={setWho} options={[...(k ? [{ value: 'cluster', label: t(`${k.count} in cluster`, `${k.count} dalam kluster`) }] : []), { value: 'class', label: t('Whole class (32)', 'Seluruh kelas (32)') }]} />
          </div>
          <div className="pad" style={{ marginTop: 18 }}>
            <div className="group-title">{t('When', 'Bila')}</div>
            <Seg value={when} onChange={setWhen} options={[{ value: 'now', label: t('Now', 'Sekarang') }, { value: 'tomorrow', label: t('Tomorrow P3', 'Esok W3') }, { value: 'week', label: t('This week', 'Minggu ini') }]} />
          </div>
          <div className="pad" style={{ marginTop: 18 }}>
            <div className="list">
              <div className="list-row"><span className="list-ico"><Target size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('Exit ticket (auto-marked)', 'Tiket keluar (tanda automatik)')}</div><div className="list-sub">{t('Results before recess', 'Keputusan sebelum rehat')}</div></div><Switch on={exit} onChange={setExit} /></div>
              <div className="list-row"><span className="list-ico"><ChatCircleText size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('Tell parents', 'Maklumkan ibu bapa')}</div><div className="list-sub">{t('A friendly WhatsApp note', 'Nota WhatsApp mesra')}</div></div><Switch on={parent} onChange={setParent} /></div>
              <div className="list-row"><span className="list-ico"><WifiSlash size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('Available offline', 'Boleh guna luar talian')}</div><div className="list-sub">{t('For students without home data', 'Untuk murid tanpa data di rumah')}</div></div><CheckCircle size={22} weight="fill" color="var(--jade-2)" /></div>
            </div>
          </div>
          <div className="pad" style={{ marginTop: 18 }}>
            <div className="assign-preview">
              <span className="tiny faint" style={{ fontWeight: 700 }}>{t('EVERY STUDENT GETS A DIFFERENT SET', 'SETIAP MURID DAPAT SET BERBEZA')}</span>
              <div className="ap-row"><Avatar name="Aiman Hakimi" size={26} /><span className="grow small">Aiman</span><span className="chip xs coral">{t('Form 1 repair first', 'Baiki T1 dahulu')}</span></div>
              <div className="ap-row"><Avatar name="Tan Mei Ling" size={26} /><span className="grow small">Mei Ling</span><span className="chip xs kunyit">{t('Worked example + 4', 'Contoh + 4')}</span></div>
              <div className="ap-row"><Avatar name="Lim Wei Jie" size={26} /><span className="grow small">Wei Jie</span><span className="chip xs lime">{t('Stretch: SP 3.1.4', 'Cabaran: SP 3.1.4')}</span></div>
            </div>
          </div>
          <div style={{ height: 120 }} />
        </div>
        <div className="float-cta">
          <Btn kind="ink" block onClick={go} icon={busy ? <span className="spinner" /> : <PaperPlaneTilt size={18} weight="fill" />}>{busy ? t('Personalising…', 'Memperibadikan…') : t(`Assign to ${n} students`, `Tugaskan kepada ${n} murid`)}</Btn>
        </div>
      </div>
    </Screen>
  )
}
