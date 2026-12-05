import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, KeyRound, ShieldAlert } from 'lucide-react'
import Field from './Field.jsx'
import TrustBadge from './TrustBadge.jsx'
import SmsBubble from './SmsBubble.jsx'
import { trust } from '../utils/rules.js'
import { tk, expiryLabel } from '../utils/format.js'

const code4 = () => String(Math.floor(1000 + Math.random() * 9000))

// Dispatch → shop checks goods and reads back a one-time code → saved.
export default function DispatchForm({ ledger }) {
  const stock = ledger.batches.filter((b) => b.qty > 0 && b.expiresIn > 0)
  const [shopId, setShopId] = useState(ledger.shops[0].id)
  const [batchId, setBatchId] = useState(stock[0]?.id)
  const [qty, setQty] = useState('10')
  const [override, setOverride] = useState(false)
  const [step, setStep] = useState('form')
  const [otp, setOtp] = useState({ sent: '', typed: '' })

  const shop = ledger.shops.find((s) => s.id === shopId)
  const batch = stock.find((b) => b.id === batchId) ?? stock[0]
  const n = Number(qty)
  const qtyOk = Number.isInteger(n) && n > 0 && n <= (batch?.qty ?? 0)
  const after = shop.balance + (qtyOk ? n * batch.price : 0)
  const t = trust(shop, after)
  const blocked = t.level === 'red' && !override

  const send = (e) => {
    e.preventDefault()
    if (!qtyOk || blocked) return
    setOtp({ sent: code4(), typed: '' })
    setStep('otp')
  }
  const confirm = (e) => {
    e.preventDefault()
    if (otp.typed !== otp.sent) return
    ledger.dispatchGoods({ shopId, batchId: batch.id, qty: n, override })
    setStep('done')
  }
  const reset = () => { setStep('form'); setOverride(false) }

  if (!batch) return <p className="empty">পাঠানোর মতো মাল নেই।</p>

  return (
    <AnimatePresence mode="wait">
      {step === 'form' && (
        <motion.form key="f" className="form" onSubmit={send} noValidate initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
          <Field as="select" id="d-shop" label="দোকান" value={shopId} onChange={(e) => { setShopId(e.target.value); setOverride(false) }}>
            {ledger.shops.map((s) => <option key={s.id} value={s.id}>{s.name} · {s.area}</option>)}
          </Field>
          <Field as="select" id="d-batch" label="ব্যাচ" value={batch.id} onChange={(e) => setBatchId(e.target.value)}>
            {stock.map((b) => <option key={b.id} value={b.id}>{b.id} · {b.product} ({b.qty} {b.unit})</option>)}
          </Field>
          <Field id="d-qty" label={`পরিমাণ (${batch.unit})`} type="number" inputMode="numeric" min="1" max={batch.qty}
            value={qty} onChange={(e) => setQty(e.target.value)} aria-invalid={!qtyOk} hint={`স্টকে ${batch.qty} · ${tk(batch.price)} প্রতি ${batch.unit}`} />
          {!qtyOk && <p className="field-error" role="alert">১ থেকে {batch.qty} এর মধ্যে দিন</p>}

          <div className="ticket">
            <div><span>ব্যাচ</span><strong>{batch.id}</strong></div>
            <div><span>মেয়াদ</span><strong>{expiryLabel(batch.expiresIn)}</strong></div>
            <div><span>মূল্য</span><strong>{tk(qtyOk ? n * batch.price : 0)}</strong></div>
            <div><span>নতুন বাকি</span><strong>{tk(after)} / {tk(shop.limit)}</strong></div>
          </div>
          <TrustBadge level={t.level} reason={t.level === 'green' ? 'বাকি সীমার মধ্যে' : t.reason} />

          {t.level === 'red' && (
            <div className="alert">
              <ShieldAlert size={20} aria-hidden="true" />
              <div>
                <strong>সীমা আটকেছে।</strong> আংশিক পেমেন্ট নিন, পরিমাণ কমান, বা মালিক অনুমতি দিন।
                <label className="check"><input type="checkbox" checked={override} onChange={(e) => setOverride(e.target.checked)} /> মালিকের অনুমতি (PIN যাচাই হয়েছে)</label>
              </div>
            </div>
          )}
          <button className="btn btn-primary btn-lg" disabled={!qtyOk || blocked}>পাঠান</button>
        </motion.form>
      )}

      {step === 'otp' && (
        <motion.form key="o" className="form" onSubmit={confirm} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
          <p className="muted"><KeyRound size={16} aria-hidden="true" /> দোকানদার মাল মিলিয়ে কোডটি বলবেন।</p>
          <SmsBubble to={shop.phone}>বরেন্দ্র এগ্রো: {batch.id} × {n} {batch.unit} পৌঁছেছে? মাল মিলিয়ে ডেলিভারি কোড {otp.sent} বলুন। মূল্য {tk(n * batch.price)}।</SmsBubble>
          <Field id="d-otp" label="ডেলিভারি কোড" inputMode="numeric" maxLength={4} autoComplete="one-time-code" className="otp"
            value={otp.typed} onChange={(e) => setOtp({ ...otp, typed: e.target.value.replace(/\D/g, '') })} hint="ডেমো: উপরের SMS এর কোড লিখুন" />
          {otp.typed.length === 4 && otp.typed !== otp.sent && <p className="field-error" role="alert">কোড মেলেনি</p>}
          <div className="btn-row">
            <button type="button" className="btn btn-outline" onClick={reset}>ফিরে যান</button>
            <button className="btn btn-primary" disabled={otp.typed !== otp.sent}>নিশ্চিত করুন</button>
          </div>
        </motion.form>
      )}

      {step === 'done' && (
        <motion.div key="d" className="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
          <CheckCircle2 size={48} aria-hidden="true" />
          <h3>ডেলিভারি প্রমাণ সংরক্ষিত</h3>
          <p className="muted">{shop.name} · {batch.id} × {n} · নতুন বাকি {tk(after)}</p>
          <button className="btn btn-primary" onClick={reset}>আরেকটি পাঠান</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
