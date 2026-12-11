// Run with node scripts/check-indices.mjs
import assert from 'node:assert/strict'
import { MT3C1_QUESTIONS as questions, MT3C1_PRACTICE_QIDS as ids, MT3C1_SETS as sets } from '../src/data/maths/form3/indices.js'
import { indicesSpeed, MT3C1_FLASHCARDS as cards } from '../src/data/maths/form3/review.js'

// Fixed answer key independent of the expression generators, in printed field order.
const keys = [
  '162 -8,3 5 -125/27 0 6,9 11 2 8/9 4 1/8 1 7 5,2',
  '-27,3 512 5 -27/125 4 16,4 -27/8 6 -189 4 -32/243 -4 49/9 -0.024 9,7',
  '15,7,7 4,5,6 -24,11,10 10,5 9 72,13,9 9 4,2,2 9,8,6 8 4,2,2 12,8 27,6,15 1 -3,6,11',
  '125/27 6 27/4 8/125 9,10,10 8/25 2401/256 27,2,4 16/27 8,18,21 1/864 8 4,6,3 25/9 9,10,16',
  '4 3 -2 5/3 4 1/64 3/4 -4 5 -5,2 4,3 5 -7,3 2,4 3,-2',
  '6 16/3 12,3,3 16 7/4 -4/5 25/4 9/2,3/2 32 160 2,1 -1,4 54,4,6 2 21',
]
assert.equal(ids.length, 75)
assert.equal(sets[0].qids.length, 14)
assert.equal(new Set(Object.values(questions).map(q => JSON.stringify([q.prompt.en, q.figure?.rows]))).size, 89)
assert.equal(ids.filter(id => questions[id].sp === '1.1').length,15)
assert.equal(ids.filter(id => questions[id].sp === '1.2').length,60)
const key = keys.join(' ').split(' ')
for (const [i, id] of [...sets[0].qids,...ids].entries()) {
  const { options, work, hints, guide, math, cp } = questions[id]
  assert.ok(cp && guide.en && guide.ms && math.length && work.length >= 3 && hints.length === 2, id)
  assert.equal(options.length, 4, id)
  assert.equal(options.filter(o => o.correct).length, 1, id)
  const parse = text => text.replaceAll('−','-').replace(/[{} ]/g,'').split(',').map(v=>v.split('=').at(-1))
  const labels = text => text.match(/[A-Za-z](?= *=)/g)
  const correct = options.find(o=>o.correct).text
  assert.equal(parse(correct).join(','),key[i],id)
  const distinct = new Set()
  for (const {text} of options) {
    assert.deepEqual(labels(text),labels(correct),id)
    const tuple = parse(text).map(value=>{
      assert.match(value,/^-?\d+(?:\.\d+|\/[1-9]\d*)?$/,id)
      const [n,d=1] = value.split('/')
      return n/d
    })
    distinct.add(tuple.join(','))
  }
  assert.equal(distinct.size,4,id)
}
assert.equal(cards.length, 72)
assert.equal(indicesSpeed.items.length, 60)
for (const lang of ['en','ms']) {
  assert.equal(new Set(indicesSpeed.items.map(item=>item.prompt[lang])).size,60)
  for (const item of indicesSpeed.items) {
    assert.equal(new Set(item.choices.map(c=>c.label[lang])).size,3,item.id)
    assert.ok(item.choices.some(c=>c.key===item.answer),item.id)
  }
}
console.log('Indices checks passed for 89 multiple-choice questions, worked answers and quick review.')
