import { motion } from 'motion/react'
import { ShieldCheck, ArrowsClockwise, Warning } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Rise, CountUp } from '../../components/ui.jsx'
import { LineChart } from '../../components/charts.jsx'
import { Stagger, Pop, Blobs, Twinkles, BOUNCY } from '../../components/fx.jsx'
import { cx } from '../../lib/util.js'

export function Progress() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode } = useStore()
  const tunas = mode === 'tunas'

  const misList = Object.entries(progress.mis)
    .map(([k, st]) => ({ k, st, m: pack.mis[k] }))
    .filter((x) => x.m)
  const order = { active: 0, checking: 1, fixed: 2 }
  misList.sort((a, b) => order[a.st] - order[b.st])

  const fixedCount = misList.filter((x) => x.st === 'fixed').length + progress.fixedToday.length
  const weeks = pack.trend.map((_, i) => (lang === 'ms' ? 'M' : 'W') + (i + 1))
  const now = pack.trend[pack.trend.length - 1]
  const growth = now - pack.trend[0]
  const gradeNow = pack.subjects[0]?.grade?.now || `${now}%`

  const STATUS = {
    fixed: { icon: <ShieldCheck size={19} weight="fill" />, label: t('Fixed', 'Selesai') },
    checking: { icon: <ArrowsClockwise size={18} weight="bold" />, label: t('Re-check', 'Semak') },
    active: { icon: <Warning size={18} weight="fill" />, label: t('To fix', 'Baiki') },
  }

  return (
    <Screen>
      <div className="scroll">
        <motion.div className="pad tab-head" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="h1" style={{ margin: 0 }}>{t('Progress', 'Kemajuan')}</h1>
        </motion.div>

        <div className="pad">
          <motion.div className="grow2-hero" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 22 }}>
            <Blobs colors={['#D2F46C', '#2F86E0', '#1D8A69']} />
            <Twinkles n={5} seed={9} />
            <div className="grow2-lbl">{t('Kimia mastery', 'Penguasaan Kimia')}</div>
            <div className="grow2-big num">
              <span><CountUp to={now} duration={1.2} />%</span>
              <motion.span className="grow2-up" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...BOUNCY, delay: 0.6 }}>+{growth}%</motion.span>
            </div>
            <div style={{ marginTop: 8 }}>
              <LineChart data={pack.trend} labels={weeks} height={120} format={(v) => v + '%'} color="var(--lime)" dark />
            </div>
          </motion.div>
        </div>

        <Stagger className="pad grow2-stats" delay={0.15} gap={0.07} style={{ marginTop: 12 }}>
          <Pop className="g2-stat"><span className="e">🎯</span><b className="num"><CountUp to={progress.sessionsCompleted} delay={0.2} /></b><span>{t('sessions', 'sesi')}</span></Pop>
          <Pop className="g2-stat"><span className="e">🛠️</span><b className="num"><CountUp to={fixedCount} delay={0.3} /></b><span>{t('fixed', 'dibaiki')}</span></Pop>
          <Pop className="g2-stat"><span className="e">📈</span><b className="num">{gradeNow}</b><span>{t('predicted', 'ramalan')}</span></Pop>
        </Stagger>

        {!tunas && misList.length > 0 && (
          <>
            <div className="pad sec-title">
              {t('Focus areas', 'Fokus baiki')}
              <button className="link" onClick={() => nav.push('MistakeBook')}>{t('Buku Silap', 'Buku Silap')}</button>
            </div>
            <div className="pad">
              <Rise className="fixlist">
                {misList.slice(0, 4).map((x) => (
                  <div key={x.k} className="fix-row">
                    <span className={cx('fix-ico', x.st)}>{STATUS[x.st].icon}</span>
                    <div className="grow">
                      <b>{tr(x.m.name, undefined, lang)}</b>
                    </div>
                    <span className={cx('chip xs', x.st === 'fixed' ? 'good' : x.st === 'checking' ? 'kunyit' : 'coral')}>
                      {STATUS[x.st].label}
                    </span>
                  </div>
                ))}
              </Rise>
            </div>
          </>
        )}

        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}
