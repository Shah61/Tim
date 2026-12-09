import { useState } from 'react'
import { motion } from 'motion/react'
import { Target, Wrench, Compass, ArrowRight, ShieldCheck, ArrowsClockwise, Warning, ChatCircleText, CaretRight } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Tap, Rise, CountUp } from '../../components/ui.jsx'
import { LineChart } from '../../components/charts.jsx'
import { Stagger, Pop, BOUNCY } from '../../components/fx.jsx'
import { cx } from '../../lib/util.js'

export function Progress() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode, state } = useStore()
  const tunas = mode === 'tunas'
  const misList = Object.entries(progress.mis).map(([k, st]) => ({ k, st, m: pack.mis[k] })).filter((x) => x.m)
  const order = { active: 0, checking: 1, fixed: 2 }
  misList.sort((a, b) => order[a.st] - order[b.st])
  const fixedCount = misList.filter((x) => x.st === 'fixed').length + progress.fixedToday.length
  const weeks = pack.trend.map((_, i) => (lang === 'ms' ? 'M' : 'W') + (i + 1))
  const [selectedWeek, setSelectedWeek] = useState(null)
  const week = Math.min(selectedWeek ?? weeks.length - 1, weeks.length - 1)
  const score = pack.trend[week]
  const growth = score - pack.trend[0]
  const weekLabel = t(`Week ${week + 1}`, `Minggu ${week + 1}`)

  const STATUS = {
    fixed: { icon: <ShieldCheck size={20} weight="fill" />, label: t('Fixed for good', 'Dibaiki sepenuhnya') },
    checking: { icon: <ArrowsClockwise size={19} weight="bold" />, label: t('Tim will check again soon', 'Tim akan semak semula') },
    active: { icon: <Warning size={19} weight="fill" />, label: t('Still working on it', 'Masih dibaiki') },
  }

  return (
    <Screen>
      <div className="scroll">
        <motion.div className="pad tab-head" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="h1">{tunas ? t('Look how you’ve grown!', 'Tengok, kamu dah membesar!') : t('My progress', 'Kemajuan saya')}</h1>
        </motion.div>

        {/* ---- the headline ---- */}
        <div className="pad">
          <section className="growth-plate">
            <div className="growth-reading">
              <div><span>{t('Understanding', 'Kefahaman')}</span><strong>{score}<small>%</small></strong></div>
              <div className="growth-delta">{growth > 0 ? '+' : ''}{growth} {t('pts since week 1', 'mata sejak minggu 1')}</div>
            </div>
            <div className="growth-chart">
              <LineChart data={pack.trend} labels={weeks} height={126} format={v => v + '%'} selectedIndex={week} />
            </div>
            <div className="growth-timeline">
              <label htmlFor="growth-week">{t('Learning history', 'Sejarah pembelajaran')}</label><output htmlFor="growth-week">{weekLabel}</output>
              <input id="growth-week" type="range" min={0} max={weeks.length - 1} value={week}
                aria-valuetext={`${weekLabel}, ${score}%`} onChange={e => setSelectedWeek(Number(e.target.value))} />
            </div>
          </section>
        </div>

        {/* ---- three numbers ---- */}
        <Stagger className="pad grow2-stats" delay={0.2} gap={0.08}>
          <Pop className="g2-stat"><Target size={20} /><b className="num"><CountUp to={progress.sessionsCompleted} delay={0.3} /></b><span>{t('sessions done', 'sesi selesai')}</span></Pop>
          <Pop className="g2-stat"><Wrench size={20} /><b className="num"><CountUp to={fixedCount} delay={0.4} /></b><span>{t('mistakes fixed', 'silap dibaiki')}</span></Pop>
          <Pop className="g2-stat"><Compass size={20} /><b className="num"><CountUp to={progress.independence} delay={0.5} />%</b><span>{t('done on your own', 'buat sendiri')}</span></Pop>
        </Stagger>

        {/* ---- then vs now ---- */}
        <div className="pad sec-title">{t('Then vs now', 'Dulu vs sekarang')}</div>
        <div className="pad col gap-10">
          {pack.thenNow.map((x, i) => (
            <Rise key={i} delay={0.04 * i} className="tnv">
              <div className="tnv-head"><span>{tr(x.skill, undefined, lang)}</span><span className="tiny faint">{tr(x.ago, undefined, lang)}</span></div>
              <div className="tnv-body">
                <div className="tnv-then">
                  <span className="tnv-lbl">{t('Then', 'Dulu')}</span>
                  <span className={cx('tnv-stat num strike', String(x.thenMath).length > 6 && 'long')}>{x.thenMath}</span>
                  <span className="tnv-txt">{tr(x.then, undefined, lang)}</span>
                </div>
                <motion.span className="tnv-arrow" initial={{ x: -10, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, ...BOUNCY }}><ArrowRight size={16} weight="bold" /></motion.span>
                <div className="tnv-now">
                  <span className="tnv-lbl">{t('Now', 'Kini')}</span>
                  {(() => { const v = typeof x.nowStat === 'object' ? t(x.nowStat.en, x.nowStat.ms) : x.nowStat; return <span className={cx('tnv-stat num', String(v).length > 6 && 'long')}>{v}</span> })()}
                  <span className="tnv-txt">{tr(x.now, undefined, lang)}</span>
                </div>
              </div>
            </Rise>
          ))}
        </div>

        {/* ---- mistakes being fixed ---- */}
        {!tunas && misList.length > 0 && (
          <>
            <div className="pad sec-title">
              {t('Mistakes I’m fixing', 'Kesilapan yang dibaiki')}
              <button className="link" onClick={() => nav.push('MistakeBook')}>{t('See all', 'Lihat semua')}</button>
            </div>
            <div className="pad">
              <Rise className="fixlist">
                {misList.slice(0, 4).map((x, i) => (
                  <motion.div key={x.k} className="fix-row" initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 * i, type: 'spring', stiffness: 300, damping: 26 }}>
                    <span className={cx('fix-ico', x.st)}>{STATUS[x.st].icon}</span>
                    <div className="grow">
                      <b>{tr(x.m.name, undefined, lang)}</b>
                      <span>{STATUS[x.st].label}</span>
                    </div>
                  </motion.div>
                ))}
              </Rise>
            </div>
          </>
        )}

        {/* ---- parent ---- */}
        {state.settings.parentReports && (
          <div className="pad" style={{ marginTop: 16 }}>
            <Tap className="card pad parent-link" onClick={() => nav.push('ParentPreview')}>
              <span className="pl-ico"><ChatCircleText size={20} weight="fill" /></span>
              <div className="grow">
                <b>{t('What my parents see', 'Apa yang ibu bapa saya lihat')}</b>
                <span>{t('A short WhatsApp update every Sunday', 'Ringkasan WhatsApp setiap Ahad')}</span>
              </div>
              <CaretRight size={16} weight="bold" className="faint" />
            </Tap>
          </div>
        )}
        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}
