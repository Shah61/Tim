import assert from 'node:assert/strict'
import { yearOf } from '../src/data/maths/syllabus.js'
import practice from '../src/data/maths/bank/T1.js'
import { activities, tasksFor } from '../src/screens/student/year-one/activities.js'
import { example, initial, solved } from '../src/screens/student/year-one/model.js'

const { chapters } = yearOf('primary', 1)
const standards = chapters.flatMap(c => c.sks.map(s => s.code))
assert.deepEqual(new Set(activities.map(a => a.sk)), new Set(standards))
assert.equal(new Set(activities.map(a => a.id)).size, activities.length, 'Star IDs must be unique')
for (const chapter of chapters) {
  assert.ok(tasksFor(chapter.n).length, chapter.id)
  const questions = practice.filter(q => q.id.startsWith(chapter.id + '-'))
  assert.ok(questions.length, chapter.id)
  for (const q of questions) {
    assert.ok(q.hints.length > 0, q.id)
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id)
  }
}
for (const a of activities) {
  for (const field of ['title', 'ask', 'hint', 'why']) {
    assert.ok(a[field][0]?.trim() && a[field][1]?.trim(), a.id + ' / ' + field)
  }
  assert.equal(solved(a, initial(a)), false, a.id)
  const frames = example(a)
  assert.ok(frames.length > 0 && solved(a, frames.at(-1)), a.id)
  if (a.kind === 'cash') assert.ok(frames.flat().every(value => a.coins.includes(value)), a.id)
  if (a.kind === 'pizza') assert.ok(frames.flat().every(i => i >= 0 && i < a.parts), a.id)
  if (a.choices) {
    const answers = a.choices.map((choice,i) => typeof choice === 'number' ? choice : i)
    assert.equal(answers.filter(v => solved(a, v)).length, 1, a.id)
  }
}
assert.ok(solved(activities.find(a => a.id === 'ringgit'), [20,20,20,20,20]))
assert.ok(solved(activities.find(a => a.id === 'twoquarters'), [1,3]))
console.log('Year 1 passed.', chapters.length, 'chapters,', standards.length, 'standards,',
  activities.length, 'activities and', practice.length, 'practice questions.')
