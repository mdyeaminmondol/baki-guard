import { useState } from 'react'
import { Check, X } from 'lucide-react'
import Field from './Field.jsx'
import { returnCheck } from '../utils/rules.js'
import { tk } from '../utils/format.js'

const VERDICT = {
  accept: ['গ্রহণ করুন', 'ok'],
  reject: ['ফেরত নেওয়া যাবে না', 'no'],
  owner: ['মালিকের অনুমোদন', 'warn'],
}

export default function ReturnForm({ ledger }) {
  const [batchId, setBatchId] = useState('A-102')
  const [shopId, setShopId] = useState('s1')
  const [qty, setQty] = useState('5')
  const batch = ledger.batches.find((b) => b.id === batchId.trim().toUpperCase())
  const n = Math.max(0, Number(qty) || 0)
  const { checks, verdict } = returnCheck(batch, shopId, n)
  const [label, tone] = VERDICT[verdict]

  const submit = (e) => {
    e.preventDefault()
    if (verdict === 'reject' || n < 1) return
    ledger.returnGoods({ shopId, batchId: batch.id, qty: n, verdict })
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field id="r-batch" label="ব্যাচ নম্বর (লেবেল থেকে)" value={batchId} onChange={(e) => setBatchId(e.target.value)} list="r-batches" autoCapitalize="characters" />
      <datalist id="r-batches">{ledger.batches.map((b) => <option key={b.id} value={b.id}>{b.product}</option>)}</datalist>
      <Field as="select" id="r-shop" label="কোন দোকান ফেরত দিচ্ছে" value={shopId} onChange={(e) => setShopId(e.target.value)}>
        {ledger.shops.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </Field>
      <Field id="r-qty" label="পরিমাণ" type="number" inputMode="numeric" min="1" value={qty} onChange={(e) => setQty(e.target.value)} />

      <ul className="checks" aria-live="polite">
        {checks.map((c) => (
          <li key={c.label} className={c.ok ? 'ok' : 'no'}>
            {c.ok ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
            <span>{c.label}:</span> <strong>{c.text}</strong>
          </li>
        ))}
      </ul>
      <div className={`verdict verdict-${tone}`}>
        {label}{batch && verdict !== 'reject' && n > 0 && <span> · {tk(n * batch.price)}</span>}
      </div>
      <button className="btn btn-primary btn-lg" disabled={verdict === 'reject' || n < 1}>
        {verdict === 'owner' ? 'মালিকের কাছে পাঠান' : 'ফেরত নিন'}
      </button>
      <p className="field-hint">ব্যাচ মিল মানে এখান থেকে বিক্রি হয়েছে; ভেতরের মাল আসল কিনা তা নয়।</p>
    </form>
  )
}
