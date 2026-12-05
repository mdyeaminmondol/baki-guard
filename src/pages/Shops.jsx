import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BellRing, Search, Wallet } from 'lucide-react'
import TrustBadge from '../components/TrustBadge.jsx'
import Modal from '../components/Modal.jsx'
import PaymentForm from '../components/PaymentForm.jsx'
import { trust } from '../utils/rules.js'
import { tk } from '../utils/format.js'

const FILTERS = [['all', 'সব'], ['green', 'সবুজ'], ['yellow', 'হলুদ'], ['red', 'লাল']]

export default function Shops({ ledger }) {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [paying, setPaying] = useState(null)
  const order = { red: 0, yellow: 1, green: 2 }
  const list = ledger.shops
    .map((s) => ({ ...s, ...trust(s) }))
    .filter((s) => filter === 'all' || s.level === filter)
    .filter((s) => (s.name + s.en + s.area).toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => order[a.level] - order[b.level] || b.balance - a.balance)

  return (
    <section className="band">
      <header className="page-head">
        <div>
          <h1>দোকানের ট্রাস্ট স্কোর</h1>
          <p className="muted">বকেয়া দিন, পরিশোধের ইতিহাস ও মৌসুম দেখে সবুজ, হলুদ বা লাল। কারণ বাংলায়।</p>
        </div>
        <div className="toolbar">
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <input type="search" placeholder="দোকান বা এলাকা খুঁজুন" aria-label="দোকান খুঁজুন" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="seg" role="group" aria-label="স্কোর ফিল্টার">
            {FILTERS.map(([id, label]) => (
              <button key={id} className={filter === id ? 'on' : ''} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
            ))}
          </div>
        </div>
      </header>

      {list.length === 0 && <p className="empty">এই খোঁজে কোনো দোকান নেই।</p>}
      <motion.ul className="cards" layout>
        <AnimatePresence>
          {list.map((s) => {
            const use = Math.min(100, Math.round((s.balance / s.limit) * 100))
            return (
              <motion.li key={s.id} layout className={`card card-${s.level}`} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <div className="card-top">
                  <span className="avatar" aria-hidden="true">{s.name.slice(0, 1)}</span>
                  <div><h3>{s.name}</h3><small>{s.en} · {s.area}</small></div>
                </div>
                <TrustBadge level={s.level} reason={s.reason} />
                <div className="meter-row">
                  <span>বাকি <strong>{tk(s.balance)}</strong></span>
                  <span className="muted">সীমা {tk(s.limit)}</span>
                </div>
                <div className="meter" role="img" aria-label={`সীমার ${use}% ব্যবহৃত`}><span className={`meter-${s.level}`} style={{ width: `${use}%` }} /></div>
                <dl className="facts">
                  <div><dt>বকেয়া</dt><dd>{s.overdueDays} দিন</dd></div>
                  <div><dt>সময়মতো</dt><dd>{Math.round(s.onTime * 100)}%</dd></div>
                  <div><dt>ফোন</dt><dd>{s.phone}</dd></div>
                </dl>
                <div className="card-actions">
                  <button className="btn btn-primary" onClick={() => setPaying(s)}><Wallet size={18} aria-hidden="true" /> টাকা জমা</button>
                  <button className="btn btn-outline" onClick={() => ledger.remind(s.id)} disabled={s.balance === 0}><BellRing size={18} aria-hidden="true" /> রিমাইন্ডার</button>
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {paying && (
          <Modal title={`টাকা জমা · ${paying.name}`} onClose={() => setPaying(null)}>
            <PaymentForm ledger={ledger} fixedShop={paying.id} onDone={() => setPaying(null)} />
          </Modal>
        )}
      </AnimatePresence>
    </section>
  )
}
