import { useState } from 'react'
import Field from './Field.jsx'
import SmsBubble from './SmsBubble.jsx'
import { tk } from '../utils/format.js'

export default function PaymentForm({ ledger, fixedShop, onDone }) {
  const [shopId, setShopId] = useState(fixedShop ?? ledger.shops[0].id)
  const [amount, setAmount] = useState('')
  const shop = ledger.shops.find((s) => s.id === shopId)
  const n = Number(amount)
  const valid = Number.isFinite(n) && n > 0 && n <= shop.balance
  const error = amount && !valid ? (n > shop.balance ? `বাকির চেয়ে বেশি (সর্বোচ্চ ${tk(shop.balance)})` : 'সঠিক অঙ্ক দিন') : ''

  const submit = (e) => {
    e.preventDefault()
    if (!valid) return
    ledger.pay(shopId, n)
    setAmount('')
    onDone?.()
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {!fixedShop && (
        <Field as="select" id="pay-shop" label="দোকান" value={shopId} onChange={(e) => setShopId(e.target.value)}>
          {ledger.shops.map((s) => <option key={s.id} value={s.id}>{s.name} · {tk(s.balance)}</option>)}
        </Field>
      )}
      <Field id="pay-amount" label="জমার অঙ্ক (৳)" type="number" inputMode="numeric" min="1" placeholder="5000"
        value={amount} onChange={(e) => setAmount(e.target.value)} aria-invalid={!!error} aria-describedby="pay-err" />
      <p id="pay-err" className="field-error" role="alert">{error}</p>
      <div className="quick">
        {[1000, 5000, shop.balance].filter((v, i, a) => v > 0 && a.indexOf(v) === i).map((v) => (
          <button type="button" key={v} className="chip chip-btn" onClick={() => setAmount(String(v))}>{v === shop.balance ? 'সব' : tk(v)}</button>
        ))}
      </div>
      <div className="summary">
        <span>বর্তমান বাকি <strong>{tk(shop.balance)}</strong></span>
        <span>নতুন বাকি <strong>{tk(shop.balance - (valid ? n : 0))}</strong></span>
      </div>
      <SmsBubble to={shop.phone}>
        বরেন্দ্র এগ্রো: {shop.name}, আপনার {tk(valid ? n : 0)} জমা হয়েছে। নতুন বাকি {tk(shop.balance - (valid ? n : 0))}। ধন্যবাদ।
      </SmsBubble>
      <button className="btn btn-primary btn-lg" disabled={!valid}>জমা দিন</button>
    </form>
  )
}
