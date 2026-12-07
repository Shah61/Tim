import { useState } from 'react'
import { motion } from 'motion/react'
import { Hourglass, UsersThree, ChalkboardTeacher, ClipboardText, TrendUp, Scales, WifiSlash, Warning, Lightning, CaretRight, Student, ArrowsLeftRight, FilePdf } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Tap, Btn, Rise, CountUp, Avatar, Seg } from '../../components/ui.jsx'
import { LineChart, rampColor, rampInk, RAMP } from '../../components/charts.jsx'
import { SubjBadge } from '../../components/bits.jsx'
import { BrandMark } from '../../components/Kancil.jsx'
import { useDemoJumps } from '../../components/DemoPanels.jsx'
import { SCHOOL } from '../../data/classroom.js'
import { SUBJECTS } from '../../data/curriculum.js'
import { cx } from '../../lib/util.js'

export function SchoolHome() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state, actions } = useStore()
  const jump = useDemoJumps()
  const S = SCHOOL
  const H = S.headcount
  const [tip, setTip] = useState(null)
  const hcData = [...H.points.map((p) => p.v), H.projected]
  const hcLabels = [...H.points.map((p) => p.k), 'SPM*']

  return (
    <Screen>
      <div className="scroll">
        <div className="pad home-head">
          <div className="grow">
            <div className="home-date">{tr(S.district, undefined, lang)}</div>
            <h1 className="home-hi" style={{ fontSize: 30 }}>{S.name}</h1>
            <div className="tiny faint" style={{ marginTop: 6 }}>{S.leader} · {tr(S.role, undefined, lang)}</div>
          </div>
          <Avatar name={S.leader} size={44} color="#D9CCFF" />
        </div>

        <div className="pad sch-kpis">
          <Kpi icon={<Student size={18} weight="duotone" />} v={S.active} suf="%" l={t('students active weekly', 'murid aktif mingguan')} />
          <Kpi icon={<ChalkboardTeacher size={18} weight="duotone" />} v={S.teacherActive} suf="%" l={t('teachers using insights', 'guru guna wawasan')} />
          <Kpi icon={<Hourglass size={18} weight="duotone" />} v={S.hoursSaved} l={t('teacher hours saved this term', 'jam guru dijimatkan penggal ini')} />
          <Kpi icon={<ClipboardText size={18} weight="duotone" />} v={S.pbdAuto} suf="%" l={t('PBD evidence automated', 'eviden PBD automatik')} />
        </div>

        {/* SPM headcount */}
        <div className="pad" style={{ marginTop: 16 }}>
          <Rise className="hc-card">
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="eyebrow" style={{ color: 'var(--lime)' }}>{t('SPM 2026 headcount', 'Headcount SPM 2026')}</div>
                <div className="hc-title">{t('Projected GPS', 'Unjuran GPS')} <b className="num">{H.projected.toFixed(2)}</b></div>
                <div className="tiny" style={{ opacity: 0.65 }}>{t('Lower is better · target (ETR)', 'Lebih rendah lebih baik · sasaran (ETR)')} {H.etr.toFixed(2)}</div>
              </div>
              <span className="chip sm glass"><TrendUp size={13} weight="bold" /> −{(H.points[0].v - H.points[3].v).toFixed(2)}</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <LineChart data={hcData} labels={hcLabels} height={150} dark invert color="var(--lime)" target={H.etr} targetLabel={`ETR ${H.etr}`} min={4.3} max={5.25} format={(v) => Number(v).toFixed(2)} />
            </div>
            <div className="hc-plan">
              <Lightning size={16} weight="fill" />
              <div className="grow">
                <b>{t(`${H.borderline} borderline candidates`, `${H.borderline} calon sempadan`)}</b>
                <span>{t(`A targeted plan for them projects GPS ${H.withPlan.toFixed(2)} — beating ETR.`, `Pelan bersasar untuk mereka mengunjurkan GPS ${H.withPlan.toFixed(2)} — melepasi ETR.`)}</span>
              </div>
            </div>
            <div className="row gap-8" style={{ marginTop: 12 }}>
              <Btn kind="lime" size="sm" className="grow" onClick={() => nav.toast(t('Intervention plan sent to Form 5 panel', 'Pelan intervensi dihantar kepada panitia T5'), { icon: <Lightning size={16} weight="fill" /> })}>{t('Launch plan', 'Lancar pelan')}</Btn>
              <Btn kind="glass" size="sm" icon={<FilePdf size={16} weight="fill" />} onClick={() => nav.toast(t('Headcount report for PPD exported', 'Laporan headcount untuk PPD dieksport'), { icon: <FilePdf size={16} weight="fill" /> })}>{t('PPD report', 'Laporan PPD')}</Btn>
            </div>
          </Rise>
        </div>

        {/* form x subject heatmap */}
        <div className="pad section-head" style={{ marginTop: 22 }}>
          <h3 className="h3">{t('Understanding by form', 'Kefahaman mengikut tingkatan')}</h3>
          <span className="tiny faint">%</span>
        </div>
        <div className="pad">
          <div className="card pad">
            <div className="fh">
              <div className="fh-row head">
                <span />
                {S.formSubjects.map((s) => <span key={s} className="fh-col">{SUBJECTS[s].short}</span>)}
              </div>
              {S.formHeat.map((row, i) => (
                <div key={i} className="fh-row">
                  <span className="fh-name">{lang === 'ms' ? S.forms[i] : S.forms[i].replace('T', 'F')}</span>
                  {row.map((v, j) => (
                    <motion.span key={j} className="fh-cell" style={{ background: rampColor(v), color: rampInk(v) }} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.02 * (i * 5 + j) }}
                      onPointerEnter={() => setTip(`${lang === 'ms' ? S.forms[i] : S.forms[i].replace('T', 'F')} · ${tr(SUBJECTS[S.formSubjects[j]].name, undefined, lang)} · ${v}%`)} onPointerLeave={() => setTip(null)}>
                      {v}
                    </motion.span>
                  ))}
                </div>
              ))}
            </div>
            <div className="fh-foot">
              <span className="umap-ramp">{RAMP.map((c) => <i key={c} style={{ background: c }} />)}</span>
              <span className="tiny faint grow" style={{ textAlign: 'right' }}>{tip || t('Form 2 Maths is the school’s weakest cell', 'Matematik T2 ialah sel paling lemah')}</span>
            </div>
          </div>
        </div>

        {/* misconceptions */}
        <div className="pad section-head" style={{ marginTop: 22 }}>
          <h3 className="h3">{t('School-wide misconceptions', 'Salah faham seluruh sekolah')}</h3>
        </div>
        <div className="pad">
          <div className="card">
            {S.topMis.map((m, i) => (
              <div key={i} className="smis-row">
                <SubjBadge id={m.subj} size={34} radius={11} />
                <div className="grow">
                  <b className="small">{tr(m.title, undefined, lang)}</b>
                  <div className="tiny faint">{tr(m.sub, undefined, lang)}</div>
                </div>
                <div className="smis-n num">{m.n}</div>
              </div>
            ))}
          </div>
          <div className="tiny faint" style={{ marginTop: 8 }}>{t('Form 1 integer gaps show up in Form 1, 2 and 3 classes — one coordinated fix helps 214 students.', 'Jurang integer T1 muncul di kelas T1, T2 dan T3 — satu pembaikan bersama membantu 214 murid.')}</div>
        </div>

        {/* interventions & equity */}
        <div className="pad sch-two" style={{ marginTop: 18 }}>
          <div className="card pad">
            <div className="eyebrow">{t('Interventions', 'Intervensi')}</div>
            <div className="sch-big num">+{S.interventions.lift}%</div>
            <div className="tiny faint">{t(`gain after ${S.interventions.ran} AI-planned re-teaches vs +${S.interventions.base}% without`, `peningkatan selepas ${S.interventions.ran} pengajaran semula vs +${S.interventions.base}% tanpa`)}</div>
            <div className="sch-bars">
              <div><i style={{ height: `${S.interventions.lift * 4}px`, background: 'var(--jade)' }} /><span>{t('With', 'Dengan')}</span></div>
              <div><i style={{ height: `${S.interventions.base * 4}px`, background: RAMP[2] }} /><span>{t('Without', 'Tanpa')}</span></div>
            </div>
          </div>
          <div className="card pad">
            <div className="eyebrow">{t('Equity', 'Ekuiti')}</div>
            <div className="sch-big num">+{S.equity.b40}%</div>
            <div className="tiny faint">{t(`B40 students’ growth this term (others: +${S.equity.others}%)`, `Pertumbuhan murid B40 penggal ini (lain: +${S.equity.others}%)`)}</div>
            <div className="sch-eq"><WifiSlash size={14} weight="bold" /> {S.offline} {t('using offline packs', 'guna pek luar talian')}</div>
          </div>
        </div>

        <div className="pad" style={{ marginTop: 14 }}>
          <div className="card pad saved-card">
            <div className="row gap-12">
              <span className="saved-ico"><Hourglass size={22} weight="duotone" /></span>
              <div className="grow">
                <div className="eyebrow">{t('Teacher time saved this term', 'Masa guru dijimatkan penggal ini')}</div>
                <div className="saved-big num"><CountUp to={S.hoursSaved} /> {t('hours', 'jam')}</div>
              </div>
            </div>
            <div className="hs-bar">
              {S.hoursSplit.map((h, i) => <motion.i key={i} initial={{ flex: 0 }} animate={{ flex: h.v }} transition={{ duration: 0.8, delay: 0.2 }} style={{ background: RAMP[6 - i * 2] }} />)}
            </div>
            <div className="saved-split">
              {S.hoursSplit.map((h, i) => <span key={i}><i style={{ background: RAMP[6 - i * 2] }} />{tr(h.label, undefined, lang)} {h.v}h</span>)}
            </div>
          </div>
        </div>

        <div className="pad" style={{ marginTop: 14 }}>
          <Tap className="alert-row kunyit" onClick={() => jump.teacher({ name: 'StudentDetail', params: { id: 's4' } })}>
            <span className="alert-ico"><Warning size={18} weight="fill" /></span>
            <div className="grow">
              <div className="alert-title">{t(`${S.warnings} students flagged early for disengagement`, `${S.warnings} murid dikesan awal kerana kurang aktif`)}</div>
              <div className="alert-sub">{t('Class teachers and counsellors notified', 'Guru kelas dan kaunselor dimaklumkan')}</div>
            </div>
            <CaretRight size={16} weight="bold" className="faint" />
          </Tap>
        </div>

        <div className="pad" style={{ marginTop: 22 }}>
          <div className="group-title">{t('See it from another side', 'Lihat dari sudut lain')}</div>
          <div className="list">
            <Tap className="list-row" onClick={() => jump.teacher()}><span className="list-ico"><ChalkboardTeacher size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('Teacher view (Cikgu Farah)', 'Paparan guru (Cikgu Farah)')}</div></div><CaretRight size={16} weight="bold" className="faint" /></Tap>
            <Tap className="list-row" onClick={() => jump.student('spm')}><span className="list-ico"><Student size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('SPM student view (Kavitha)', 'Paparan murid SPM (Kavitha)')}</div></div><CaretRight size={16} weight="bold" className="faint" /></Tap>
            <div className="list-row"><span className="list-ico"><ArrowsLeftRight size={19} weight="duotone" /></span><div className="grow"><div className="list-title">{t('Language', 'Bahasa')}</div></div><div style={{ width: 132 }}><Seg value={state.lang} onChange={actions.setLang} options={[{ value: 'en', label: 'EN' }, { value: 'ms', label: 'BM' }]} /></div></div>
          </div>
        </div>

        <div className="me-foot"><BrandMark size={22} /><span>{t('faham. for schools · data stays in Malaysia · PDPA compliant', 'faham. untuk sekolah · data kekal di Malaysia · patuh PDPA')}</span></div>
        <div style={{ height: 60 }} />
      </div>
    </Screen>
  )
}

function Kpi({ icon, v, suf = '', l }) {
  return (
    <div className="kpi">
      <span className="kpi-ico">{icon}</span>
      <b className="num"><CountUp to={v} />{suf}</b>
      <span>{l}</span>
    </div>
  )
}
