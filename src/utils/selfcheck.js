// Run with `npm test`: asserts on the scoring, rescue and return rules.
import assert from 'node:assert/strict'
import { trust, rescue, returnCheck } from './rules.js'
import { shops, batches } from './data.js'

const byId = (id) => shops.find((s) => s.id === id)
assert.equal(trust(byId('s1')).level, 'green')
assert.equal(trust(byId('s2')).level, 'yellow')
assert.equal(trust(byId('s3')).level, 'red')
assert.equal(trust(byId('s1'), 41000).level, 'red', 'over limit after dispatch')
assert.equal(trust(byId('s1'), 30000, 'off').level, 'yellow', 'off-season tightens cap')

assert.ok(rescue(batches[1]).slack < 0, 'P-221 cannot sell out before expiry')
assert.ok(rescue(batches[0]).slack > 0)

const [A102, , , , , P198] = batches
assert.equal(returnCheck(A102, 's1', 5).verdict, 'accept')
assert.equal(returnCheck(A102, 's2', 5).verdict, 'reject')
assert.equal(returnCheck(A102, 's1', 99).verdict, 'owner')
assert.equal(returnCheck(P198, 's6', 5).verdict, 'owner')
assert.equal(returnCheck(undefined, 's1', 1).verdict, 'reject')
console.log('selfcheck ok')
