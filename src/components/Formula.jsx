import { Fragment } from 'react'
import { MathText } from './MathText.jsx'

/* Clean display for chemistry formulas, equations and worked solutions.
   Data shapes (all optional on a question):
     math: [{ label?: L, expr: 'M₁V₁ = M₂V₂' } | { label?: L, eq: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O' }]
     work: [{ label?: L, expr: 'n = {4.0}/{40} = 0.10 mol' }]      ({a}/{b} draws a stacked fraction)
   `expr` may also be L(en, ms) when it holds words, e.g. L('mass = n × molar mass', 'jisim = n × jisim molar').
   A plain string `math` (older packs) still renders through the old q-math box. */

/** A balanced equation: each species is its own chip, coefficients are highlighted, the arrow is drawn. */
export function ChemEq({ eq, small }) {
  const arrow = eq.includes('⇌') ? '⇌' : '→'
  const [lhs, rhs = ''] = eq.split(arrow)
  const side = (txt) =>
    txt.trim().split(/\s+\+\s+/).map((sp, i) => {
      const m = sp.match(/^(\d+)\s*(.*)$/)
      return (
        <Fragment key={i}>
          {i > 0 && <span className="eq-plus">+</span>}
          <span className="eq-sp">
            {m && <b className="eq-coef">{m[1]}</b>}
            {m ? m[2] : sp}
          </span>
        </Fragment>
      )
    })
  return (
    <span className={'eq' + (small ? ' sm' : '')}>
      <span className="eq-side">{side(lhs)}</span>
      <span className="eq-arrow" aria-label={arrow === '⇌' ? 'reversible' : 'gives'}>
        <svg viewBox="0 0 40 12" aria-hidden="true">
          {arrow === '⇌' ? (
            <>
              <path d="M2 4 H36 M30 0.5 L36 4" />
              <path d="M38 8 H4 M10 11.5 L4 8" />
            </>
          ) : (
            <path d="M2 6 H36 M30 1.5 L37 6 L30 10.5" />
          )}
        </svg>
      </span>
      <span className="eq-side">{side(rhs)}</span>
    </span>
  )
}

/** A formula such as pH = −log[H⁺] or M = {n}/{V}. */
export function Formula({ expr, upright = true }) {
  return <MathText upright={upright} className="fx-expr">{expr}</MathText>
}

/** The formula box shown under a question stem. */
export function FormulaCard({ math, tc }) {
  const hasEq = math.some((m) => m.eq)
  const hasExpr = math.some((m) => m.expr)
  const title = hasEq && !hasExpr ? ['Equation', 'Persamaan'] : hasEq ? ['Equation & formula', 'Persamaan & rumus'] : ['Formula', 'Rumus']
  return (
    <div className="fx-card">
      <span className="fx-title">{tc({ en: title[0], ms: title[1] })}</span>
      {math.map((m, i) => (
        <div key={i} className={'fx-row' + (m.eq ? ' is-eq' : '')}>
          {m.label && <span className="fx-label">{tc(m.label)}</span>}
          {m.eq ? <ChemEq eq={m.eq} /> : <Formula expr={tc(m.expr)} />}
        </div>
      ))}
    </div>
  )
}

/** Step-by-step working for calculation questions. */
export function Working({ steps, tc }) {
  return (
    <div className="fx-work">
      <span className="fx-title">{tc({ en: 'Working', ms: 'Jalan kerja' })}</span>
      <ol>
        {steps.map((s, i) => (
          <li key={i}>
            <span className="fx-n">{i + 1}</span>
            <div className="fx-step">
              {s.label && <span className="fx-label">{tc(s.label)}</span>}
              {s.eq ? <ChemEq eq={s.eq} small /> : <Formula expr={tc(s.expr)} />}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
