import { L } from './dsl.js'

/* Shared builder for KSSM Kimia T5 · Bab 1 (Redox Equilibrium / Keseimbangan Redoks) questions.
   q(id, sp, tag, [topic], [prompt], [options], [hints], [why], extra?)
   Every [en, ms] pair becomes L(en, ms); a plain string is the same in both languages.
   Options are written with the correct answer FIRST; redoxEquilibrium.js spreads it across A–D.
   Content follows the KSSM Kimia Tingkatan 5 textbook, Bab 1 (pp. 2–61): Activities 1A–1M,
   Experiments 1A–1E, Tables 1.1–1.8, Uji Kendiri 1.1–1.6 and Ujian Pencapaian 1. */

const base = { subj: 'km', skill: 'km.f5.c1' }
const T = (x) => (Array.isArray(x) ? L(x[0], x[1]) : x)
export { T }

export function q(id, sp, tag, topic, prompt, options, hints, why, extra = {}) {
  return [
    id,
    {
      ...base,
      id,
      sp,
      tag,
      topic: T(topic),
      prompt: T(prompt),
      options: options.map((o, i) => ({ id: 'abcd'[i], text: T(o), ...(i === 0 ? { correct: true } : {}) })),
      hints: hints.map(T),
      why: T(why),
      ...extra,
    },
  ]
}

/** Standard cell voltage (textbook p. 23). */
export const ECELL = L(
  'E°cell = E°(cathode) − E°(anode)',
  'E°sel = E°(katod) − E°(anod)',
)

/** Sum of oxidation numbers (textbook rules 1–8, p. 12). */
export const ONSUM = L(
  'Sum of oxidation numbers = charge on the formula',
  'Jumlah nombor pengoksidaan = cas pada formula',
)

/** Table 1.6 (textbook p. 20): standard electrode potentials at 25 °C. */
export const EO = {
  Li: ['Li⁺ + e⁻ ⇌ Li', '−3.04'],
  K: ['K⁺ + e⁻ ⇌ K', '−2.92'],
  Ca: ['Ca²⁺ + 2e⁻ ⇌ Ca', '−2.87'],
  Na: ['Na⁺ + e⁻ ⇌ Na', '−2.71'],
  Mg: ['Mg²⁺ + 2e⁻ ⇌ Mg', '−2.38'],
  Al: ['Al³⁺ + 3e⁻ ⇌ Al', '−1.66'],
  Zn: ['Zn²⁺ + 2e⁻ ⇌ Zn', '−0.76'],
  Fe: ['Fe²⁺ + 2e⁻ ⇌ Fe', '−0.44'],
  Ni: ['Ni²⁺ + 2e⁻ ⇌ Ni', '−0.25'],
  Sn: ['Sn²⁺ + 2e⁻ ⇌ Sn', '−0.14'],
  Pb: ['Pb²⁺ + 2e⁻ ⇌ Pb', '−0.13'],
  H: ['2H⁺ + 2e⁻ ⇌ H₂', '0.00'],
  Cu: ['Cu²⁺ + 2e⁻ ⇌ Cu', '+0.34'],
  O2: ['O₂ + 2H₂O + 4e⁻ ⇌ 4OH⁻', '+0.40'],
  I2: ['I₂ + 2e⁻ ⇌ 2I⁻', '+0.54'],
  Fe3: ['Fe³⁺ + e⁻ ⇌ Fe²⁺', '+0.77'],
  Ag: ['Ag⁺ + e⁻ ⇌ Ag', '+0.80'],
  Br2: ['Br₂ + 2e⁻ ⇌ 2Br⁻', '+1.07'],
  Cr: ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O', '+1.33'],
  Cl2: ['Cl₂ + 2e⁻ ⇌ 2Cl⁻', '+1.36'],
  Mn: ['MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O', '+1.52'],
  F2: ['F₂ + 2e⁻ ⇌ 2F⁻', '+2.87'],
}

/** A table figure of E° values: eTable(['Zn', 'Cu', 'Ag']) */
export const TAB = L('Table 1', 'Jadual 1')

export const eTable = (keys) => ({
  kind: 'table',
  caption: TAB,
  head: [L('Half-cell equation', 'Persamaan sel setengah'), 'E° / V'],
  rows: keys.map((k) => EO[k]),
})

/** Common electrode colours for figures. */
export const MC = {
  Zn: '#A9B4BA', Mg: '#C9CFD2', Cu: '#C98A5B', Ag: '#D9DEE2', Fe: '#8E979C', Pb: '#7E868B', C: '#4A4F4C', Sn: '#BFC6CA',
}
/** Solution colours. */
export const SC = {
  blue: '#9CC6E8', pale: '#DCEBF5', green: '#CFE6B8', brown: '#E0B27A', purple: '#B98AD6', yellow: '#F4E7A1', orange: '#F2C08A', molten: '#F3E3B8',
}
