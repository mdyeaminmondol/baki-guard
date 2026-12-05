import { motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, Check, Clock, Sprout, X } from 'lucide-react'
import StatCard from '../components/StatCard.jsx'
import TrustBadge from '../components/TrustBadge.jsx'
import SmartImage from '../components/SmartImage.jsx'
import { trust, rescueRank, SEASON } from '../utils/rules.js'
import { tk } from '../utils/format.js'
import { photos } from '../utils/data.js'
import fieldArt from '../assets/field.svg'

export default function Dashboard({ ledger, go }) {
  const { shops, batches, log, approvals, decide, shopName } = ledger
  const scored = shops.map((s) => ({ ...s, ...trust(s) }))
  const total = shops.reduce((a, s) => a + s.balance, 0)
  const overdue = shops.filter((s) => s.overdueDays > 15).reduce((a, s) => a + s.balance, 0)
  const count = (lvl) => scored.filter((s) => s.level === lvl).length
  const atRisk = rescueRank(batches).filter((b) => b.slack < 0)
  const riskValue = atRisk.reduce((a, b) => a + Math.ceil((-b.slack / 7) * b.pace) * b.price, 0)
  const watch = scored.filter((s) => s.level === 'red').concat(scored.filter((s) => s.level === 'yellow')).slice(0, 4)

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="kicker"><Sprout size={16} aria-hidden="true" /> {SEASON === 'harvest' ? 'আমন কাটার মৌসুম · আদায়ের সেরা সময়' : 'অফ-সিজন · সীমা কড়া'}</p>
          <h1>বাজারে {tk(total)} বাকি, তার {Math.round((overdue / total) * 100)}% পনেরো দিনের বেশি বকেয়া</h1>
          <p className="lede">কাকে কত বাকি, কোন মাল কোথায়: সব এক জায়গায়। আজ {count('red')}টি দোকান লাল, {atRisk.length}টি ব্যাচ মেয়াদের আগে বিক্রি হবে না।</p>
          <div className="hero-actions">
            <button className="btn btn-lime" onClick={() => go('clerk')}>মাল দিন <ArrowRight size={18} aria-hidden="true" /></button>
            <button className="btn btn-ghost-light" onClick={() => go('shops')}>দোকানের স্কোর দেখুন</button>
          </div>
        </div>
        <div className="hero-pic">
          <SmartImage src={photos.field} fallback={fieldArt} alt="ধানক্ষেত" />
        </div>
      </section>

      <motion.section className="stats band" initial="hidden" animate="show" transition={{ staggerChildren: 0.06 }}>
        <StatCard label="মোট বাকি" value={tk(total)} sub={`${shops.length}টি দোকানে`} />
        <StatCard label="বকেয়া (১৫+ দিন)" value={tk(overdue)} sub={`মোট বাকির ${Math.round((overdue / total) * 100)}%`} tone="warn" />
        <StatCard label="মেয়াদ ঝুঁকিতে মাল" value={tk(riskValue)} sub={`${atRisk.length}টি ব্যাচ · আগে পাঠান`} tone="danger" />
        <StatCard label="দোকানের অবস্থা" value={`${count('green')} / ${count('yellow')} / ${count('red')}`} sub="সবুজ / হলুদ / লাল">
          <div className="split" aria-hidden="true">
            {['green', 'yellow', 'red'].map((l) => <span key={l} className={`split-${l}`} style={{ flexGrow: count(l) }} />)}
          </div>
        </StatCard>
      </motion.section>

      <section className="band grid-3">
        <div className="panel">
          <header className="panel-head"><h2><AlertTriangle size={18} aria-hidden="true" /> নজরে রাখুন</h2><button className="link" onClick={() => go('shops')}>সব দোকান</button></header>
          <ul className="rows">
            {watch.map((s) => (
              <li key={s.id} className="row">
                <div><strong>{s.name}</strong><small>{s.area} · {tk(s.balance)}</small></div>
                <TrustBadge level={s.level} reason={s.reason} compact />
                <p className="row-reason">{s.reason}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <header className="panel-head"><h2><Clock size={18} aria-hidden="true" /> আগে পাঠান</h2><button className="link" onClick={() => go('batches')}>সব ব্যাচ</button></header>
          <ul className="rows">
            {rescueRank(batches).slice(0, 4).map((b) => (
              <li key={b.id} className="row">
                <div><strong>{b.id} · {b.product}</strong><small>{b.qty} {b.unit} · {b.expiresIn} দিন বাকি</small></div>
                <span className={`chip ${b.slack < 0 ? 'chip-red' : b.slack < 30 ? 'chip-yellow' : 'chip-green'}`}>
                  {b.slack < 0 ? `${Math.ceil(-b.slack / 7)} সপ্তাহ কম` : 'সময় আছে'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <header className="panel-head"><h2>মালিকের অনুমোদন</h2><span className="pill">{approvals.length}</span></header>
          {approvals.length === 0 && <p className="empty">কোনো অনুরোধ বাকি নেই।</p>}
          <ul className="rows">
            {approvals.map((a) => (
              <li key={a.id} className="row">
                <div><strong>{a.kind}: {shopName(a.shopId)}</strong><small>{a.text} · {tk(a.amount)}</small></div>
                <div className="row-actions">
                  <button className="icon-btn ok" onClick={() => decide(a.id, true)} aria-label="অনুমোদন দিন"><Check size={18} /></button>
                  <button className="icon-btn no" onClick={() => decide(a.id, false)} aria-label="বাতিল করুন"><X size={18} /></button>
                </div>
              </li>
            ))}
          </ul>
          <h3 className="sub-head">আজকের কাজ</h3>
          <ol className="log">
            {log.slice(0, 5).map((l) => <li key={l.id}><time>{l.time}</time>{l.text}</li>)}
          </ol>
        </div>
      </section>
      <p className="band demo-note">নমুনা দোকান, ব্যাচ ও টাকার অঙ্ক কাল্পনিক।</p>
    </>
  )
}
