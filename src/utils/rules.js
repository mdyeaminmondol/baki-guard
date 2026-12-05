import { tk } from './format.js'

// Aman harvest (Nov–Dec): shops have cash, so limits relax. Off-season tightens them.
export const SEASON = 'harvest'

// Shop Trust Score: overdue days, payment history and season. Reasons in Bangla.
export function trust(shop, balance = shop.balance, season = SEASON) {
  const use = balance / shop.limit
  const cap = season === 'off' ? 0.7 : 0.85
  const red = [], yellow = []
  if (balance > shop.limit) red.push(`সীমা ছাড়িয়েছে ${tk(balance - shop.limit)}`)
  if (shop.overdueDays > 45) red.push(`${shop.overdueDays} দিন বকেয়া`)
  else if (shop.overdueDays > 15) yellow.push(`${shop.overdueDays} দিন বকেয়া`)
  if (use <= 1 && use > cap) yellow.push(`সীমার ${Math.round(use * 100)}% ব্যবহৃত`)
  if (shop.onTime < 0.7) yellow.push(`সময়মতো পরিশোধ ${Math.round(shop.onTime * 100)}%`)
  if (red.length) return { level: 'red', reason: [...red, ...yellow].join(' · ') }
  if (yellow.length) return { level: 'yellow', reason: yellow.join(' · ') }
  return { level: 'green', reason: 'নিয়মিত পরিশোধ, সীমার মধ্যে' }
}

// Expiry Rescue: slack = days left minus days needed to sell at current pace. Negative = will expire unsold.
export function rescue(batch) {
  const daysToSell = batch.pace ? Math.ceil((batch.qty / batch.pace) * 7) : Infinity
  return { daysToSell, slack: batch.expiresIn - daysToSell }
}

export const rescueRank = (batches) =>
  batches.filter((b) => b.qty > 0 && b.expiresIn > 0)
    .map((b) => ({ ...b, ...rescue(b) }))
    .sort((a, b) => a.slack - b.slack)

// Return Check: accept, reject or send to owner. A batch match proves the sale, not that contents are genuine.
export function returnCheck(batch, shopId, qty) {
  const sold = batch?.shops.find((s) => s.shopId === shopId)
  const checks = [
    { label: 'ব্যাচ', ok: !!batch, text: batch ? batch.id : 'পাওয়া যায়নি' },
    { label: 'বিক্রি', ok: !!sold, text: sold ? `পাওয়া গেছে (${sold.qty})` : 'এই দোকানে বিক্রি হয়নি' },
    { label: 'পরিমাণ', ok: !!sold && qty <= sold.qty, text: sold && qty > sold.qty ? 'বিক্রির চেয়ে বেশি' : 'ঠিক আছে' },
    { label: 'মেয়াদ', ok: !!batch && batch.expiresIn > 0, text: batch && batch.expiresIn <= 0 ? 'শেষ' : 'ঠিক আছে' },
  ]
  const verdict = !batch || !sold ? 'reject' : checks.every((c) => c.ok) ? 'accept' : 'owner'
  return { checks, verdict }
}
