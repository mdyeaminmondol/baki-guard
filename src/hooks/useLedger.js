import { useState, useCallback } from 'react'
import * as seed from '../utils/data.js'
import { tk, nowBn } from '../utils/format.js'

// shortcut: in-memory state, resets on reload. Swap for the Node + PostgreSQL API with offline sync.
export function useLedger() {
  const [shops, setShops] = useState(seed.shops)
  const [batches, setBatches] = useState(seed.batches)
  const [log, setLog] = useState(seed.log)
  const [approvals, setApprovals] = useState(seed.approvals)
  const [notice, setNotice] = useState(null)

  const note = useCallback((text) => {
    setLog((l) => [{ id: crypto.randomUUID(), time: nowBn(), text }, ...l].slice(0, 12))
    setNotice({ id: Date.now(), text })
  }, [])

  const shopName = (id) => shops.find((s) => s.id === id)?.name ?? ''
  const addBalance = (shopId, delta) =>
    setShops((all) => all.map((s) => (s.id === shopId ? { ...s, balance: Math.max(0, s.balance + delta) } : s)))

  const dispatchGoods = ({ shopId, batchId, qty, override }) => {
    const b = batches.find((x) => x.id === batchId)
    addBalance(shopId, qty * b.price)
    setBatches((all) => all.map((x) => {
      if (x.id !== batchId) return x
      const prev = x.shops.find((s) => s.shopId === shopId)
      const shopsNext = prev
        ? x.shops.map((s) => (s.shopId === shopId ? { ...s, qty: s.qty + qty } : s))
        : [...x.shops, { shopId, qty }]
      return { ...x, qty: x.qty - qty, shops: shopsNext }
    }))
    note(`${batchId} × ${qty} ${b.unit} → ${shopName(shopId)} · কোড মিলেছে${override ? ' · মালিকের অনুমতিতে' : ''}`)
  }

  const pay = (shopId, amount) => {
    addBalance(shopId, -amount)
    setShops((all) => all.map((s) => (s.id === shopId ? { ...s, overdueDays: 0 } : s)))
    note(`${shopName(shopId)}: ${tk(amount)} জমা · SMS গেছে`)
  }

  const remind = (shopId) => note(`${shopName(shopId)}: বকেয়া রিমাইন্ডার SMS গেছে`)

  const returnGoods = ({ shopId, batchId, qty, verdict }) => {
    const b = batches.find((x) => x.id === batchId)
    const amount = qty * b.price
    if (verdict === 'accept') {
      addBalance(shopId, -amount)
      note(`ফেরত গ্রহণ: ${batchId} × ${qty} · ${shopName(shopId)} থেকে ${tk(amount)} কমেছে`)
    } else {
      setApprovals((a) => [{ id: crypto.randomUUID(), kind: 'ফেরত', shopId, text: `${batchId} × ${qty} ${b.unit}`, amount }, ...a])
      note(`ফেরত মালিকের কাছে পাঠানো হয়েছে: ${shopName(shopId)}`)
    }
  }

  const decide = (id, ok) => {
    const ap = approvals.find((a) => a.id === id)
    setApprovals((a) => a.filter((x) => x.id !== id))
    if (ok) addBalance(ap.shopId, -ap.amount)
    note(`মালিক ${ok ? 'অনুমোদন দিয়েছেন' : 'বাতিল করেছেন'}: ${shopName(ap.shopId)} · ${ap.text}`)
  }

  const addBatch = (b) => {
    setBatches((all) => [{ ...b, shops: [] }, ...all])
    note(`নতুন ব্যাচ ${b.id} যোগ হয়েছে · ${b.qty} ${b.unit}`)
  }

  return { shops, batches, log, approvals, notice, setNotice, dispatchGoods, pay, remind, returnGoods, decide, addBatch, shopName }
}
