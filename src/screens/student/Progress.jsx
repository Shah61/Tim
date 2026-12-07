import { motion } from 'motion/react'
import { ArrowRight, ShieldCheck, ArrowsClockwise, Warning, ChatCircleText, CaretRight } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang, tr } from '../../lib/i18n.js'
import { Tap, Rise, CountUp } from '../../components/ui.jsx'
import { LineChart } from '../../components/charts.jsx'
import { Stagger, Pop, Blobs, Twinkles, BOUNCY } from '../../components/fx.jsx'
import { cx } from '../../lib/util.js'

export function Progress() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { pack, progress, mode, state } = useStore()
  const tunas = mode === 'tunas'
  const c = progress.calib
  const totalC = Math.max(1, c.sureRight + c.sureWrong + c.unsureRight + c.unsureWrong)
  const pct = (v) => Math.round((v / totalC) * 100)
  const sureHit = Math.round((c.sureRight / Math.max(1, c.sureRight + c.sureWrong)) * 100)
  const misList = Object.entries(progress.mis).map(([k, st]) => ({ k, st, m: pack.mis[k] })).filter((x) => x.m)
  const order = { active: 0, checking: 1, fixed: 2 }
  misList.sort((a, b) => order[a.st] - order[b.st])
  const fixedCount = misList.filter((x) => x.st === 'fixed').length + progress.fixedToday.length
  const weeks = pack.trend.map((_, i) => (lang === 'ms' ? 'M' : 'W') + (i + 1))
  const now = pack.trend[pack.trend.length - 1]
  const growth = now - pack.trend[0]

  const STATUS = {
    fixed: { icon: <ShieldCheck size={20} weight="fill" />, label: t('Fixed for good', 'Dibaiki sepenuhnya') },
    checking: { icon: <ArrowsClockwise size={19} weight="bold" />, label: t('Kancil will check again soon', 'Kancil akan semak semula') },
    active: { icon: <Warning size={19} weight="fill" />, label: t('Still working on it', 'Masih dibaiki') },
  }
  const sure = [
    { k: 'good', v: pct(c.sureRight), c: 'var(--good)', l: t('Knew it', 'Tahu') },
    { k: 'lucky', v: pct(c.unsureRight), c: 'var(--kunyit)', l: t('Lucky guess', 'Teka betul') },
    { k: 'hidden', v: pct(c.sureWrong), c: 'var(--coral)', l: t('Sure but wrong', 'Yakin tapi salah') },
    { k: 'aware', v: pct(c.unsureWrong), c: 'var(--sky)', l: t('Knew it was hard', 'Tahu ia sukar') },
  ]

  return (
    <Screen>
      <div className="scroll">
        <motion.div className="pad tab-head" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="h1">{tunas ? t('Look how you’ve grown!', 'Tengok, kamu dah membesar!') : t('My progress', 'Kemajuan saya')}</h1>
        </motion.div>

        {/* ---- the headline ---- */}
        <div className="pad">
          <motion.div className="grow2-hero" initial={{ opacity: 0, y: 24, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 22 }}>
            <Blobs colors={['#D2F46C', '#2F86E0', '#1D8A69']} />
            <Twinkles n={6} seed={9} />
            <div className="grow2-lbl">{t('How much you understand', 'Tahap kefahaman kamu')}</div>
            <div className="grow2-big num">
              <span><CountUp to={now} duration={1.4} />%</span>
              <motion.span className="grow2-up" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...BOUNCY, delay: 1 }}>▲ {growth}</motion.span>
            </div>
            <div className="grow2-lbl" style={{ marginTop: 6 }}>{t(`Up ${growth} points in 8 weeks. Keep going!`, `Naik ${growth} mata dalam 8 minggu. Teruskan!`)}</div>
            <div style={{ marginTop: 8 }}>
              <LineChart data={pack.trend} labels={weeks} height={130} format={(v) => v + '%'} color="var(--lime)" dark />
            </div>
          </motion.div>
        </div>

        {/* ---- three numbers ---- */}
        <Stagger className="pad grow2-stats" delay={0.2} gap={0.08}>
          <Pop className="g2-stat"><span className="e">🎯</span><b className="num"><CountUp to={progress.sessionsCompleted} delay={0.3} /></b><span>{t('sessions done', 'sesi selesai')}</span></Pop>
          <Pop className="g2-stat"><span className="e">🛠️</span><b className="num"><CountUp to={fixedCount} delay={0.4} /></b><span>{t('mistakes fixed', 'silap dibaiki')}</span></Pop>
          <Pop className="g2-stat"><span className="e">💪</span><b className="num"><CountUp to={progress.independence} delay={0.5} />%</b><span>{t('done on your own', 'buat sendiri')}</span></Pop>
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
                  <span className="tnv-stat num strike">{x.thenMath}</span>
                  <span className="tnv-txt">{tr(x.then, undefined, lang)}</span>
                </div>
                <motion.span className="tnv-arrow" initial={{ x: -10, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, ...BOUNCY }}><ArrowRight size={16} weight="bold" /></motion.span>
                <div className="tnv-now">
                  <span className="tnv-lbl">{t('Now', 'Kini')}</span>
                  <span className="tnv-stat num">{typeof x.nowStat === 'object' ? t(x.nowStat.en, x.nowStat.ms) : x.nowStat}</span>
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

        {/* ---- confidence, in plain words ---- */}
        {!tunas && (
          <>
            <div className="pad sec-title">{t('Do you know what you know?', 'Kamu tahu apa yang kamu tahu?')}</div>
            <div className="pad">
              <Rise className="sure-card">
                <div className="sure-big">{t('When you tap “Sure”, you’re right ', 'Bila kamu tekan “Pasti”, kamu betul ')}<em>{sureHit}%</em>{t(' of the time.', ' daripada masa.')}</div>
                <div className="sure-bar">
                  {sure.filter((x) => x.v > 0).map((x, i) => (
                    <motion.i key={x.k} style={{ background: x.c }} initial={{ flexGrow: 0.001 }} whileInView={{ flexGrow: x.v }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }} />
                  ))}
                </div>
                <div className="sure-key">
                  {sure.map((x) => <span key={x.k}><i style={{ background: x.c }} />{x.l} {x.v}%</span>)}
                </div>
                <div className="sure-tip">
                  {t('“Sure but wrong” is the most important one to fix. Yours went down this month. 👏', '“Yakin tapi salah” paling penting dibaiki. Milik kamu turun bulan ini. 👏')}
                </div>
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
