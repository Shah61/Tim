import { Translate, TextAa, ArrowsClockwise, SignOut, CaretRight, GraduationCap, Flask } from '@phosphor-icons/react'
import { Screen, useNav } from '../../lib/nav.jsx'
import { useStore } from '../../lib/store.jsx'
import { useT, useLang } from '../../lib/i18n.js'
import { Avatar, Seg, Switch, Tap, Rise } from '../../components/ui.jsx'
import { yearLabel } from '../../data/curriculum.js'
import { cx } from '../../lib/util.js'

export function Me() {
  const nav = useNav()
  const t = useT()
  const lang = useLang()
  const { state, actions } = useStore()
  const p = state.profile
  const s = state.settings

  return (
    <Screen>
      <div className="scroll">
        <div className="pad tab-head">
          <h1 className="h1" style={{ margin: 0 }}>{t('Profile', 'Profil')}</h1>
        </div>

        <div className="pad">
          <Rise className="me-card">
            <Avatar name={p.name} emoji={p.avatar} color={p.avatarBg} size={56} />
            <div className="grow">
              <div className="me-name">{p.name}</div>
              <div className="me-sub">{yearLabel(p.level, p.year, lang)} · {p.className}</div>
              <div className="me-sub faint">{p.school}</div>
            </div>
            <span className="chip sm ink">KSSM</span>
          </Rise>
        </div>

        <Rise className="pad" style={{ marginTop: 18 }}>
          <div className="list">
            <Row icon={<Translate size={19} weight="duotone" />} title={t('Language', 'Bahasa')}>
              <div style={{ width: 120 }}><Seg value={state.lang} onChange={actions.setLang} options={[{ value: 'en', label: 'EN' }, { value: 'ms', label: 'BM' }]} /></div>
            </Row>
            {p.level === 'secondary' && (
              <Row icon={<GraduationCap size={19} weight="duotone" />} title={t('Form', 'Tingkatan')}>
                <div style={{ width: 120 }}>
                  <Seg
                    value={String(p.year >= 5 ? 5 : 4)}
                    onChange={(v) => actions.setProfile({ year: Number(v), className: `${v} Sains 1` })}
                    options={[{ value: '4', label: 'F4' }, { value: '5', label: 'F5' }]}
                  />
                </div>
              </Row>
            )}
            <Row icon={<Flask size={19} weight="duotone" />} title={t('Questions in English (DLP)', 'Soalan dalam BI (DLP)')}>
              <Switch on={!!p.dlp} onChange={(v) => actions.setProfile({ dlp: v })} />
            </Row>
            <Row icon={<TextAa size={19} weight="duotone" />} title={t('Text size', 'Saiz teks')}>
              <div style={{ width: 120 }}><Seg value={s.textSize} onChange={(v) => actions.setSetting('textSize', v)} options={[{ value: 'md', label: 'A' }, { value: 'lg', label: 'A+' }]} /></div>
            </Row>
          </div>
        </Rise>

        <Rise className="pad" style={{ marginTop: 14 }}>
          <div className="list">
            <Row
              icon={<ArrowsClockwise size={19} weight="duotone" />}
              title={t('Reset today’s session', 'Set semula sesi hari ini')}
              onClick={() => {
                actions.resetToday()
                nav.toast(t('Session reset', 'Sesi diset semula'), { icon: <ArrowsClockwise size={16} weight="bold" /> })
              }}
              chevron
            />
            <Row
              icon={<SignOut size={19} weight="duotone" />}
              title={t('Replay intro', 'Ulang pengenalan')}
              onClick={() => {
                actions.restartOnboarding()
                nav.setTab('home')
                nav.reset('Splash')
              }}
              chevron
            />
          </div>
        </Rise>

        <div style={{ height: 120 }} />
      </div>
    </Screen>
  )
}

function Row({ icon, title, sub, children, onClick, chevron, danger }) {
  const C = onClick ? Tap : 'div'
  return (
    <C className={cx('list-row', danger && 'danger')} onClick={onClick}>
      <span className="list-ico">{icon}</span>
      <div className="grow" style={{ minWidth: 0 }}>
        <div className="list-title">{title}</div>
        {sub && <div className="list-sub">{sub}</div>}
      </div>
      {children}
      {chevron && <CaretRight size={16} weight="bold" className="faint" />}
    </C>
  )
}
