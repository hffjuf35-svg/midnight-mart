import assert from 'node:assert/strict'
import { walk } from '../src/input.js'
import { inReach } from '../src/interaction.js'
import { translator } from '../src/dialogue.js'
import { store, validSave } from '../src/storage.js'
walk(1, 1, 0, 3, (x, z) => assert(Math.abs(Math.hypot(x, z) - 3) < 1e-6))
walk(0, 0.5, 0, 2, (x, z) => assert.equal(z, -1))
// With a 3-4-5 triangle, distance 5 and forward projection 4 give lateral distance 3.
for (const [label, distance, projection, range, tolerance, expected] of [
  ['exact range', 2, 2, 2, 0.1, true],
  ['just beyond range', 2.01, 2.01, 2, 0.1, false],
  ['exact lateral tolerance', 5, 4, 6, 3, true],
  ['just outside lateral tolerance', 5, 4, 6, 2.99, false],
  ['negative projection', 2, -2, 3, 3, false],
  ['outside focus tolerance', 2, 1, 3, 0.4, false],
]) {
  assert.equal(inReach(distance, projection, range, tolerance), expected, label)
}
assert.equal(translator(() => 0)('بدر', 'Badr'), 'بدر')
assert.equal(validSave({ story: {} }), false)
let warnings = 0
const memory = store('test.', () => warnings++)
memory.write('save', { id: 3 })
memory.write('save', { id: 4 })
assert.equal(memory.read('save').id, 4)
assert.equal(warnings, 1)
console.log('Movement, focus, localization and unavailable storage passed')
