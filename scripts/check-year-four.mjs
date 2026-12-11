import assert from 'node:assert/strict'
import { yearOf } from '../src/data/maths/syllabus.js'
import practice from '../src/data/maths/bank/T4.js'
import { activities, tasksFor } from '../src/screens/student/year-four/activities.js'
import { example, initial, solved } from '../src/screens/student/year-four/model.js'

const { chapters } = yearOf('primary', 4)
const standards = chapters.flatMap((c) => c.sks.map((s) => s.code))
assert.deepEqual(new Set(activities.map((a) => a.sk)), new Set(standards))
assert.equal(new Set(activities.map((a) => a.id)).size, activities.length, 'Activity IDs must be unique')

for (const chapter of chapters) {
  assert.ok(tasksFor(chapter.n).length, chapter.id)
  const questions = practice.filter((q) => q.id.startsWith(chapter.id + '-'))
  assert.ok(questions.length, chapter.id)
  for (const q of questions) {
    assert.ok(q.hints.length > 0, q.id)
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id)
  }
}

const indexKinds = new Set(['tablepick', 'geom', 'bar4'])
for (const a of activities) {
  for (const field of ['title', 'ask', 'hint', 'why']) {
    assert.ok(a[field][0]?.trim() && a[field][1]?.trim(), a.id + ' / ' + field)
  }
  assert.equal(solved(a, initial(a)), false, a.id)
  const frames = example(a)
  assert.ok(frames.length > 0 && solved(a, frames.at(-1)), a.id)
  if (a.choices) {
    const answers = a.choices.map((c, i) => (indexKinds.has(a.kind) ? i : typeof c === 'number' || typeof c === 'string' ? c : i))
    assert.equal(answers.filter((v) => solved(a, v)).length, 1, a.id)
  }
}

// Sanity checks for Year 4 challenging mechanics
assert.ok(solved(activities.find((a) => a.id === 'basic5d'), '47490'))
assert.ok(solved(activities.find((a) => a.id === 'dec3dp'), '3.773'))
assert.ok(solved(activities.find((a) => a.id === 'clock24'), '1435'))
assert.ok(solved(activities.find((a) => a.id === 'angle120'), 120))
assert.ok(solved(activities.find((a) => a.id === 'coord4'), '(3, 4)'))
console.log(
  'Year 4 passed.',
  chapters.length, 'chapters,',
  standards.length, 'standards,',
  activities.length, 'activities and',
  practice.length, 'practice questions.',
)
