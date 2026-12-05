import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ScanLine } from 'lucide-react'
import SmartImage from '../components/SmartImage.jsx'
import Modal from '../components/Modal.jsx'
import Field from '../components/Field.jsx'
import { rescueRank } from '../utils/rules.js'
import { tk, expiryLabel } from '../utils/format.js'
import { photos } from '../utils/data.js'
import warehouseArt from '../assets/warehouse.svg'

export default function Batches({ ledger }) {
  const { batches, shopName } = ledger
  const [open, setOpen] = useState(null)
  const [scan, setScan] = useState(false)
  const rank = rescueRank(batches)
  const maxDays = Math.max(...rank.map((b) => Math.max(b.expiresIn, b.daysToSell)), 1)

  return (
    <>
      <section className="banner">
        <SmartImage src={photos.warehouse} fallback={warehouseArt} alt="গুদামে বীজ ও কীটনাশকের স্টক" />
        <div className="banner-text">
          <h1>ব্যাচ পাসপোর্ট ও মেয়াদ রক্ষা</h1>
          <p>প্রতিটি ব্যাচের মেয়াদ আর কোন দোকানে গেছে, এক নজরে।</p>
          <button className="btn btn-lime" onClick={() => setScan(true)}><ScanLine size={18} aria-hidden="true" /> লেবেল স্ক্যান</button>
        </div>
      </section>

      <section className="band">
        <div className="panel">
          <header className="panel-head"><h2>কোন মাল আগে পাঠাবেন</h2><span className="muted small">বাকি দিন বনাম বিক্রির গতি</span></header>
          <ol className="rescue">
            {rank.map((b, i) => (
              <li key={b.id}>
                <span className="rank">{i + 1}</span>
                <div className="rescue-name"><strong>{b.id}</strong><small>{b.product}</small></div>
                <div className="bars" aria-label={`মেয়াদ ${b.expiresIn} দিন, বিক্রি শেষ হতে ${b.daysToSell} দিন`}>
                  <span className="bar bar-life" style={{ width: `${(b.expiresIn / maxDays) * 100}%` }} />
                  <span className={`bar ${b.slack < 0 ? 'bar-late' : 'bar-sell'}`} style={{ width: `${(b.daysToSell / maxDays) * 100}%` }} />
                </div>
                <span className={`chip ${b.slack < 0 ? 'chip-red' : b.slack < 30 ? 'chip-yellow' : 'chip-green'}`}>
                  {b.slack < 0 ? `${Math.ceil((-b.slack / 7) * b.pace)} ${b.unit} ঝুঁকিতে` : `${b.slack} দিন হাতে`}
                </span>
              </li>
            ))}
          </ol>
          <p className="legend"><span className="key key-life" /> মেয়াদ বাকি <span className="key key-sell" /> বর্তমান গতিতে বিক্রি শেষ হতে <span className="key key-late" /> মেয়াদের পরে</p>
        </div>
      </section>

      <section className="band">
        <h2 className="section-title">সব ব্যাচ</h2>
        <ul className="passports">
          {batches.map((b) => {
            const expired = b.expiresIn <= 0
            const isOpen = open === b.id
            return (
              <li key={b.id} className={`passport ${expired ? 'expired' : ''}`}>
                <button className="passport-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : b.id)}>
                  <span className="pid">{b.id}</span>
                  <span className="pname">{b.product}<small>{b.kind} · {tk(b.price)}/{b.unit}</small></span>
                  <span className={`chip ${expired ? 'chip-red' : b.expiresIn < 45 ? 'chip-yellow' : 'chip-green'}`}>{expired ? 'মেয়াদ শেষ' : expiryLabel(b.expiresIn)}</span>
                  <span className="pqty">{b.qty} {b.unit}</span>
                  <ChevronDown size={18} className="chev" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div className="passport-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <h4>যে দোকানগুলো পেয়েছে</h4>
                      {b.shops.length === 0 ? <p className="empty">এখনও কোনো দোকানে যায়নি।</p> : (
                        <ul className="trail">
                          {b.shops.map((s) => <li key={s.shopId}><span>{shopName(s.shopId)}</span><strong>{s.qty} {b.unit}</strong></li>)}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </section>

      <AnimatePresence>{scan && <ScanModal onClose={() => setScan(false)} onAdd={ledger.addBatch} />}</AnimatePresence>
    </>
  )
}

// AI label reading (simulated): OCR suggests batch and expiry, the clerk confirms.
function ScanModal({ onClose, onAdd }) {
  const [img, setImg] = useState(null)
  const [f, setF] = useState({ id: 'A-118', product: 'হাইব্রিড ধান বীজ', expiresIn: '540', qty: '200' })
  const pick = (e) => {
    const file = e.target.files?.[0]
    if (file) setImg(URL.createObjectURL(file))
  }
  const ok = img && f.id.trim() && Number(f.qty) > 0 && Number(f.expiresIn) > 0
  const save = (e) => {
    e.preventDefault()
    if (!ok) return
    onAdd({ id: f.id.trim().toUpperCase(), product: f.product, kind: 'বীজ', unit: 'বস্তা', price: 1450, qty: Number(f.qty), pace: 30, expiresIn: Number(f.expiresIn) })
    onClose()
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  return (
    <Modal title="লেবেল স্ক্যান" onClose={onClose}>
      <form className="form" onSubmit={save}>
        <label className="drop">
          {img ? <img src={img} alt="লেবেলের ছবি" /> : <><ScanLine size={28} aria-hidden="true" /><span>লেবেলের ছবি বেছে নিন</span></>}
          <input type="file" accept="image/*" onChange={pick} className="sr-only" />
        </label>
        {img && <p className="ocr-note">OCR পেয়েছে, মিলিয়ে নিশ্চিত করুন (ডেমো মান)</p>}
        <div className="two">
          <Field id="s-id" label="ব্যাচ" value={f.id} onChange={set('id')} disabled={!img} />
          <Field id="s-exp" label="মেয়াদ (দিন বাকি)" type="number" value={f.expiresIn} onChange={set('expiresIn')} disabled={!img} hint={img ? expiryLabel(Number(f.expiresIn) || 0) : ''} />
        </div>
        <div className="two">
          <Field id="s-prod" label="পণ্য" value={f.product} onChange={set('product')} disabled={!img} />
          <Field id="s-qty" label="পরিমাণ (বস্তা)" type="number" value={f.qty} onChange={set('qty')} disabled={!img} />
        </div>
        <button className="btn btn-primary btn-lg" disabled={!ok}>নিশ্চিত করে যোগ করুন</button>
      </form>
    </Modal>
  )
}
