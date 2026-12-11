import assert from 'node:assert/strict'
import { yearOf } from '../src/data/maths/syllabus.js'
import practice from '../src/data/maths/bank/T3.js'
import { activities, tasksFor } from '../src/screens/student/year-three/activities.js'
import { example, initial, solved } from '../src/screens/student/year-three/model.js'

const { chapters } = yearOf('primary', 3)
const standards = chapters.flatMap((c) => c.sks.map((s) => s.code))
assert.deepEqual(new Set(activities.map((a) => a.sk)), new Set(standards))
assert.equal(new Set(activities.map((a) => a.id)).size, activities.length, 'Star IDs must be unique')

for (const chapter of chapters) {
  assert.ok(tasksFor(chapter.n).length, chapter.id)
  const questions = practice.filter((q) => q.id.startsWith(chapter.id + '-'))
  assert.ok(questions.length, chapter.id)
  for (const q of questions) {
    assert.ok(q.hints.length > 0, q.id)
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id)
  }
}

for (const a of activities) {
  for (const field of ['title', 'ask', 'hint', 'why']) {
    assert.ok(a[field][0]?.trim() && a[field][1]?.trim(), a.id + ' / ' + field)
  }
  assert.equal(solved(a, initial(a)), false, a.id)
  const frames = example(a)
  assert.ok(frames.length > 0 && solved(a, frames.at(-1)), a.id)
  if (a.kind === 'frac') assert.ok(frames.flat().every((i) => i >= 0 && i < a.parts), a.id)
  if (a.choices) {
    const answers = a.choices.map((c, i) => (a.kind === 'pie' ? i : typeof c === 'number' || typeof c === 'string' ? c : i))
    assert.equal(answers.filter((v) => solved(a, v)).length, 1, a.id)
  }
}

// Sanity checks for Year 3 unique interactive mechanics
assert.ok(solved(activities.find((a) => a.id === 'build3425'), 3425))
assert.ok(solved(activities.find((a) => a.id === 'dec035'), 35))
assert.ok(solved(activities.find((a) => a.id === 'addrmsen'), '37.75'))
assert.ok(solved(activities.find((a) => a.id === 'coordmap'), 'C4'))
assert.ok(solved(activities.find((a) => a.id === 'symmetry'), 4))
console.log(
  'Year 3 passed.',
  chapters.length, 'chapters,',
  standards.length, 'standards,',
  activities.length, 'activities and',
  practice.length, 'practice questions.',
)
