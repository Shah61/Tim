import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SunHorizon, UsersThree, ClipboardText, DotsNine, ArrowRight, Clock, Warning, Lightning, CaretRight, CheckCircle, FileXls, Sparkle, TreeStructure, Student, Buildings, ChatCircleText, Translate, BookBookmark, MagicWand, Hourglass, Bell } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Tap, Bar, Btn, Rise, Avatar, Seg, CountUp } from '../../components/ui.jsx'
import { Sparkline, RAMP } from '../../components/charts.jsx'
import { BrandMark } from '../../components/Brand.jsx'
import { MathText } from '../../components/MathText.jsx'
import { useDemoJumps } from '../../components/DemoPanels.jsx'
import { TEACHER, CLASSES, CLUSTERS, ALERTS, ROSTER, PBD_SPS } from '../../data/classroom.js'
import { tpFromMastery, TP } from '../../data/curriculum.js'
import { DAYS_LONG, todayIdx, greetingKey, cx } from '../../lib/util.js'

export function TeacherTabs() {
  const nav = useNav()
  const tab = ['today', 'classes', 'pbd', 'more'].includes(nav.tab) ? nav.tab : 'today'
  const Comp = { today: Today, classes: Classes, pbd: PBD, more: More }[tab]
  return (
    <Screen tone="dark">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={tab} style={{ position: 'absolute', inset: 0 }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
          <Comp />
        </motion.div>
      </AnimatePresence>
      <TBar tab={tab} />
    </Screen>
  )
}

function TBar({ tab }) {
  const nav = useNav()
  const t = useT()
  const items = [
    { k: 'today', icon: SunHorizon, label: t('Today', 'Hari ini') },
    { k: 'classes', icon: UsersThree, label: t('Classes', 'Kelas') },
    { k: 'pbd', icon: ClipboardText, label: 'PBD' },
    { k: 'more', icon: DotsNine, label: t('More', 'Lagi') },
  ]
  return (
    <nav className="tabbar teacher" aria-label={t('Teacher navigation', 'Navigasi guru')}>
      {items.map((it) => {
        const I = it.icon
        const on = tab === it.k
        return (
          <button key={it.k} className={cx('tab', on && 'on')} aria-current={on ? 'page' : undefined} onClick={() => nav.setTab(it.k)}>
            {on && <motion.span aria-hidden="true" layoutId="ttabpill" className="tab-bookmark" transition={{ duration: .22 }} />}
            <I size={23} weight={on ? 'fill' : 'regular'} />
            <span>{it.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

/* ============================ TODAY ============================ */
function Today() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state } = useStore()
  const g = greetingKey()
  const c = CLASSES[0]
  const cl = CLUSTERS[0]
  const assigned = state.teacher.assigned.negcoef
  const haziq = ROSTER.find((s) => s.name === 'Muhammad Haziq')

  return (
    <Screen>
      <div className="scroll">
        <div className="pad home-head">
          <div className="grow">
            <div className="home-date">{DAYS_LONG[lang][todayIdx()]} · {TEACHER.school}</div>
            <h1 className="home-hi">{t(g[0], g[1])},<br /><span>{TEACHER.title}.</span></h1>
          </div>
          <Avatar name={TEACHER.name} size={44} color="#FFD38A" />
        </div>

        <div className="pad">
          <Rise className="t-next">
            <div className="row gap-8">
              <span className="chip sm glass"><Clock size={13} weight="bold" /> {tr(c.period, undefined, lang)}</span>
              <span className="tiny" style={{ opacity: 0.7 }}>{c.room}</span>
            </div>
            <div className="t-next-title">{t('Next:', 'Seterusnya:')} {c.name}</div>
            <div className="t-next-sub">{tr(c.topic, undefined, lang)}</div>
            <div className="t-ready">
              <div className="t-ready-num num"><CountUp to={c.readiness} />%</div>
              <div className="grow">
                <div className="t-ready-label">{t('ready for today’s lesson', 'sedia untuk pelajaran hari ini')}</div>
                <div className="t-ready-bar"><motion.i initial={{ width: 0 }} animate={{ width: c.readiness + '%' }} transition={{ duration: 1, delay: 0.3 }} /></div>
              </div>
            </div>

            <div className="t-brief">
              <div className="t-brief-head"><BrandMark size={18} light /> {t('Class Learning Intelligence', 'Kecerdasan Pembelajaran Kelas')}</div>
              <p>
                {lang === 'ms'
                  ? <><b>11 murid</b> menghadapi kesukaran menukar perkara rumus. <b>7 daripadanya</b> berpunca daripada pembahagian nombor negatif di <b>Tingkatan 1</b>.</>
                  : <><b>11 students</b> are struggling to change the subject of a formula. <b>7 of them</b> trace back to dividing negative numbers in <b>Form 1</b>.</>}
              </p>
              <div className="t-brief-ex">
                <span className="tiny" style={{ opacity: 0.6 }}>{t('Typical answer', 'Jawapan biasa')}</span>
                <span><MathText>{cl.example.q}</MathText> → <span className="strike-c"><MathText>{cl.example.wrong}</MathText></span></span>
              </div>
              <div className="t-brief-rec"><Sparkle size={14} weight="fill" /> {t('Recommended: a 15-minute targeted re-teach at the start of class', 'Disyorkan: pengajaran semula bersasar 15 minit pada awal kelas')}</div>
              <div className="row gap-8" style={{ marginTop: 14 }}>
                <Btn kind="lime" className="grow" size="sm" onClick={() => nav.push('Insight', { id: 'negcoef' })} iconRight={<ArrowRight size={15} weight="bold" />}>{assigned ? t('View plan · assigned ✓', 'Lihat pelan · ditugaskan ✓') : t('See the plan', 'Lihat pelan')}</Btn>
                <Btn kind="glass" size="sm" onClick={() => nav.push('ClassDash', { id: c.id })}>{t('Class', 'Kelas')}</Btn>
              </div>
            </div>
          </Rise>
        </div>

        <div className="pad section-head" style={{ marginTop: 22 }}>
          <h3 className="h3">{t('Needs your attention', 'Perlukan perhatian')}</h3>
          <span className="tiny faint">{ALERTS.length}</span>
        </div>
        <div className="pad col gap-8">
          {ALERTS.map((a, i) => (
            <Rise key={a.id} delay={0.04 * i}>
              <Tap className={cx('alert-row', a.tone)} onClick={() => {
                if (a.kind === 'cluster') nav.push('Insight', { id: 'negcoef' })
                else if (a.kind === 'risk') nav.push('StudentDetail', { id: haziq.id })
                else nav.setTab('pbd')
              }}>
                <span className="alert-ico">{a.kind === 'cluster' ? <TreeStructure size={18} weight="fill" /> : a.kind === 'risk' ? <Warning size={18} weight="fill" /> : <ClipboardText size={18} weight="fill" />}</span>
                <div className="grow">
                  <div className="alert-title">{tr(a.title, undefined, lang)}</div>
                  <div className="alert-sub">{tr(a.sub, undefined, lang)}</div>
                </div>
                <CaretRight size={16} weight="bold" className="faint" />
              </Tap>
            </Rise>
          ))}
        </div>

        <div className="pad" style={{ marginTop: 18 }}>
          <div className="card pad saved-card">
            <div className="row gap-12">
              <span className="saved-ico"><Hourglass size={22} weight="duotone" /></span>
              <div className="grow">
                <div className="eyebrow">{t('Time given back to you this week', 'Masa dijimatkan minggu ini')}</div>
                <div className="saved-big num"><CountUp to={TEACHER.hoursSaved} decimals={1} /> {t('hours', 'jam')}</div>
              </div>
            </div>
            <div className="saved-split">
              <span><i style={{ background: RAMP[6] }} />{t('Marking 3.5h', 'Penandaan 3.5j')}</span>
              <span><i style={{ background: RAMP[4] }} />{t('PBD 2h', 'PBD 2j')}</span>
              <span><i style={{ background: RAMP[2] }} />{t('Prep 1h', 'Persediaan 1j')}</span>
            </div>
          </div>
        </div>

        <div className="pad section-head" style={{ marginTop: 22 }}>
          <h3 className="h3">{t('Your classes today', 'Kelas anda hari ini')}</h3>
        </div>
        <div className="pad col gap-8">
          {CLASSES.map((k) => <ClassRow key={k.id} c={k} />)}
        </div>
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

function ClassRow({ c }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  return (
    <Tap className="class-row" onClick={() => nav.push('ClassDash', { id: c.id })}>
      <div className="class-row-badge">{c.name.split(' ')[0]}</div>
      <div className="grow">
        <div className="class-row-name">{c.name}</div>
        <div className="class-row-sub">{tr(c.period, undefined, lang)}</div>
        <div className="class-row-sub">{tr(c.topic, undefined, lang)}</div>
      </div>
      <Sparkline data={c.trend} width={56} height={24} />
      <div className="class-row-end">
        <b className="num">{c.avg}%</b>
        {c.alerts > 0 ? <span className="chip xs coral">{c.alerts} {c.alerts === 1 ? t('alert', 'amaran') : t('alerts', 'amaran')}</span> : <span className="chip xs ghost">{t('on track', 'di landasan')}</span>}
      </div>
    </Tap>
  )
}

/* ============================ CLASSES ============================ */
function Classes() {
  const t = useT()
  return (
    <Screen>
      <div className="scroll">
        <div className="pad tab-head">
          <div className="eyebrow">{TEACHER.school}</div>
          <h1 className="h1">{t('My classes', 'Kelas saya')}</h1>
        </div>
        <div className="pad col gap-10">
          {CLASSES.map((c, i) => <Rise key={c.id} delay={i * 0.05}><ClassCard c={c} /></Rise>)}
        </div>
        <div className="pad" style={{ marginTop: 16 }}>
          <div className="kssm-note"><Sparkle size={14} weight="fill" /><span>{t('Every class updates live as students practise — no tests to mark, no data to enter.', 'Setiap kelas dikemas kini secara langsung semasa murid berlatih — tiada ujian untuk ditanda, tiada data untuk dimasukkan.')}</span></div>
        </div>
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

function ClassCard({ c }) {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  return (
    <Tap className="card pad class-card-t" onClick={() => nav.push('ClassDash', { id: c.id })}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <div className="h3">{c.name}</div>
          <div className="tiny faint">{tr(c.subject, undefined, lang)} · {tr(c.topic, undefined, lang)}</div>
        </div>
        {c.alerts > 0 && <span className="chip sm coral"><Warning size={12} weight="fill" /> {c.alerts}</span>}
      </div>
      <div className="cc-stats">
        <div><b className="num">{c.avg}%</b><span>{t('understanding', 'kefahaman')}</span></div>
        <div><b className="num">{c.active}/{c.students}</b><span>{t('active this week', 'aktif minggu ini')}</span></div>
        <div><b className="num">{c.readiness}%</b><span>{t('ready for next', 'sedia seterusnya')}</span></div>
      </div>
      <div className="row gap-8" style={{ marginTop: 12 }}>
        <Sparkline data={c.trend} width={90} height={26} />
        <span className="tiny faint grow">{t('6-week trend', 'Trend 6 minggu')}</span>
        <span className="link">{t('Open', 'Buka')} <ArrowRight size={12} weight="bold" /></span>
      </div>
    </Tap>
  )
}

/* ============================ PBD ============================ */
function PBD() {
  const t = useT()
  const lang = useLang()
  const nav = useNav()
  const { state, actions } = useStore()
  const [open, setOpen] = useState('312')
  const confirmed = state.teacher.pbdConfirmed
  const allDone = PBD_SPS.every((sp) => confirmed[sp.key])

  const exportIt = () => {
    actions.teacherAct('pbdExported')
    nav.toast(t('PBD report exported', 'Laporan PBD dieksport'), { icon: <FileXls size={16} weight="fill" />, sub: t('2 Amanah · Matematik · Bab 3 · .xlsx', '2 Amanah · Matematik · Bab 3 · .xlsx') })
  }

  return (
    <Screen>
      <div className="scroll">
        <div className="pad tab-head">
          <div className="eyebrow">{t('Pentaksiran Bilik Darjah', 'Pentaksiran Bilik Darjah')}</div>
          <h1 className="h1">{t('PBD evidence', 'Eviden PBD')}</h1>
          <p className="muted" style={{ marginTop: 6 }}>{t('TP levels suggested from every answer your students gave — you stay the judge.', 'Tahap TP dicadangkan daripada setiap jawapan murid — cikgu tetap penentu.')}</p>
        </div>
        <div className="pad">
          <div className="pbd-class">
            <span className="class-row-badge">2</span>
            <div className="grow"><b>2 Amanah · {t('Mathematics', 'Matematik')}</b><span>{t('Ch 3 · Algebraic Formulae · 32 students', 'Bab 3 · Rumus Algebra · 32 murid')}</span></div>
          </div>
        </div>
        <div className="pad tp-legend">
          {[1, 2, 3, 4, 5, 6].map((n) => <span key={n}><i style={{ background: RAMP[n] }} />TP{n}</span>)}
        </div>
        <div className="pad col gap-10">
          {PBD_SPS.map((sp, i) => {
            const counts = [0, 0, 0, 0, 0, 0]
            ROSTER.forEach((s) => counts[tpFromMastery(s.m[sp.key]) - 1]++)
            const judge = ROSTER.filter((s) => Math.abs((s.m[sp.key] % 18) - 9) < 1.2).slice(0, sp.key === 312 ? 4 : 2)
            const isOpen = open === String(sp.key)
            const ok = confirmed[sp.key]
            return (
              <Rise key={sp.key} delay={i * 0.05} className={cx('card pbd-sp', ok && 'ok')}>
                <button className="pbd-sp-head" onClick={() => setOpen(isOpen ? null : String(sp.key))}>
                  <span className="sp-code num">{sp.code}</span>
                  <span className="grow" style={{ textAlign: 'left' }}>
                    <b>{tr(sp.name, undefined, lang)}</b>
                    <span className="tiny faint">{ok ? t('Confirmed ✓', 'Disahkan ✓') : t(`${judge.length} need your judgement`, `${judge.length} perlukan pertimbangan`)}</span>
                  </span>
                  {ok ? <CheckCircle size={22} weight="fill" color="var(--jade-2)" /> : <CaretRight size={16} weight="bold" style={{ transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform .25s' }} />}
                </button>
                <div className="tp-dist">
                  {counts.map((n, k) => n > 0 && (
                    <motion.i key={k} initial={{ flex: 0 }} animate={{ flex: n }} transition={{ duration: 0.7, delay: 0.1 + i * 0.05 }} style={{ background: RAMP[k + 1], color: k >= 3 ? '#fff' : 'var(--ink)' }}>
                      {n >= 3 && <span>{n}</span>}
                    </motion.i>
                  ))}
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && !ok && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <div className="pbd-judge">
                        <div className="tiny faint" style={{ fontWeight: 700, marginBottom: 6 }}>{t('BORDERLINE — YOUR CALL', 'SEMPADAN — KEPUTUSAN CIKGU')}</div>
                        {judge.map((s) => {
                          const tp = tpFromMastery(s.m[sp.key])
                          return (
                            <div key={s.id} className="judge-row">
                              <Avatar name={s.name} size={30} />
                              <span className="grow small judge-who">{s.first}<span className="tiny faint">{t(`${8 + (s.hint % 9)} answers`, `${8 + (s.hint % 9)} jawapan`)}</span></span>
                              <span className="judge-tp"><button>TP{Math.max(1, tp - 1)}</button><button className="on">TP{tp}</button><button>TP{Math.min(6, tp + 1)}</button></span>
                            </div>
                          )
                        })}
                        <div className="tiny faint" style={{ margin: '8px 0 12px' }}>{tr(TP[3], undefined, lang)} → TP3 · {tr(TP[4], undefined, lang)} → TP4</div>
                        <Btn kind="ink" size="sm" block onClick={() => { actions.confirmPBD(sp.key); setOpen(null) }} icon={<CheckCircle size={16} weight="bold" />}>{t('Confirm 32 students', 'Sahkan 32 murid')}</Btn>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Rise>
            )
          })}
        </div>
        <div className="pad" style={{ marginTop: 16 }}>
          <Btn kind={allDone ? 'jade' : 'outline'} block icon={<FileXls size={18} weight="fill" />} onClick={exportIt}>{t('Export to PBD template (.xlsx)', 'Eksport ke templat PBD (.xlsx)')}</Btn>
          <div className="tiny faint" style={{ textAlign: 'center', marginTop: 8 }}>{t('Saves ~2 hours per class per chapter', 'Jimat ~2 jam setiap kelas setiap bab')}</div>
        </div>
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

/* ============================ MORE ============================ */
function More() {
  const t = useT()
  const nav = useNav()
  const { state, actions } = useStore()
  const jump = useDemoJumps()
  const tools = [
    { icon: MagicWand, title: t('Question builder', 'Pembina soalan'), sub: t('Write a question — AI suggests distractors that each reveal a misconception', 'Tulis soalan — AI cadangkan pilihan jawapan yang mendedahkan salah faham'), go: () => nav.openSheet(() => <BuilderSheet />) },
    { icon: BookBookmark, title: t('Assign adaptive homework', 'Tugasan kerja rumah adaptif'), sub: t('One assignment, personalised for each student', 'Satu tugasan, diperibadikan untuk setiap murid'), go: () => nav.push('Assign', { id: 'homework' }, 'up') },
    { icon: ChatCircleText, title: t('Parent updates', 'Kemas kini ibu bapa'), sub: t('Weekly WhatsApp digests go out Sunday 8pm', 'Ringkasan WhatsApp mingguan dihantar Ahad 8 mlm'), go: () => jump.parent() },
  ]
  return (
    <Screen>
      <div className="scroll">
        <div className="pad tab-head">
          <div className="row gap-12">
            <Avatar name={TEACHER.name} size={54} color="#FFD38A" />
            <div className="grow"><h1 className="h2">{TEACHER.name}</h1><div className="tiny faint">{t('Mathematics · 3 classes · 96 students', 'Matematik · 3 kelas · 96 murid')}</div></div>
          </div>
        </div>
        <div className="pad">
          <div className="group-title">{t('Tools', 'Alatan')}</div>
          <div className="list">
            {tools.map((x, i) => (
              <Tap key={i} className="list-row" onClick={x.go}>
                <span className="list-ico"><x.icon size={19} weight="duotone" /></span>
                <div className="grow"><div className="list-title">{x.title}</div><div className="list-sub">{x.sub}</div></div>
                <CaretRight size={16} weight="bold" className="faint" />
              </Tap>
            ))}
          </div>
        </div>
        <div className="pad" style={{ marginTop: 22 }}>
          <div className="group-title">{t('Settings', 'Tetapan')}</div>
          <div className="list">
            <div className="list-row">
              <span className="list-ico"><Translate size={19} weight="duotone" /></span>
              <div className="grow"><div className="list-title">{t('Language', 'Bahasa')}</div></div>
              <div className="list-seg"><Seg value={state.lang} onChange={actions.setLang} options={[{ value: 'en', label: 'EN' }, { value: 'ms', label: 'BM' }]} /></div>
            </div>
          </div>
        </div>
        <div className="pad" style={{ marginTop: 22 }}>
          <div className="group-title">{t('See it from another side', 'Lihat dari sudut lain')}</div>
          <div className="list">
            <Tap className="list-row" onClick={() => jump.student('lower')}><span className="list-ico"><Student size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('Student view (Aiman, Form 2)', 'Paparan murid (Aiman, T2)')}</div></div><CaretRight size={16} weight="bold" className="faint" /></Tap>
            <Tap className="list-row" onClick={jump.school}><span className="list-ico"><Buildings size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('School leader view', 'Paparan pentadbir sekolah')}</div></div><CaretRight size={16} weight="bold" className="faint" /></Tap>
            <Tap className="list-row" onClick={jump.parent}><span className="list-ico"><ChatCircleText size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('Parent view', 'Paparan ibu bapa')}</div></div><CaretRight size={16} weight="bold" className="faint" /></Tap>
          </div>
        </div>
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

function BuilderSheet() {
  const t = useT()
  const [stage, setStage] = useState(0)
  const opts = [
    { v: 'x = {q − 7}/{−3}', ok: true, why: t('Correct (equivalent to (7 − q)/3)', 'Betul (setara dengan (7 − q)/3)') },
    { v: 'x = {q − 7}/{3}', why: t('Reveals: sign dropped when dividing by −3', 'Mendedahkan: tanda hilang semasa bahagi −3') },
    { v: 'x = {q + 7}/{−3}', why: t('Reveals: term moved across “=” without changing sign', 'Mendedahkan: sebutan dipindah tanpa tukar tanda') },
    { v: 'x = 7 − {q}/{3}', why: t('Reveals: dividing only part of the expression', 'Mendedahkan: membahagi sebahagian ungkapan') },
  ]
  return (
    <div className="sheet-body">
      <div className="h3">{t('Question builder', 'Pembina soalan')}</div>
      <div className="builder-q">
        <span className="tiny faint">{t('Your question', 'Soalan cikgu')}</span>
        <div><MathText>q = 7 − 3x</MathText> · {t('make x the subject', 'jadikan x perkara rumus')}</div>
      </div>
      {stage === 0 ? (
        <Btn kind="ink" block icon={<MagicWand size={17} weight="fill" />} onClick={() => setStage(1)} style={{ marginTop: 14 }}>{t('Suggest diagnostic options', 'Cadangkan pilihan diagnostik')}</Btn>
      ) : (
        <div className="builder-opts">
          {opts.map((o, i) => (
            <motion.div key={i} className={cx('builder-opt', o.ok && 'ok')} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 * i }}>
              <span className="num">{'ABCD'[i]}</span>
              <div className="grow"><MathText>{o.v}</MathText><small>{o.why}</small></div>
            </motion.div>
          ))}
          <div className="tiny faint" style={{ marginTop: 6 }}>{t('Every wrong option now tells you why a student chose it.', 'Setiap pilihan salah kini memberitahu kenapa murid memilihnya.')}</div>
        </div>
      )}
    </div>
  )
}
