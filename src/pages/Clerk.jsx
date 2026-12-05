import { useState } from 'react'
import { PackagePlus, Wallet, Undo2 } from 'lucide-react'
import DispatchForm from '../components/DispatchForm.jsx'
import PaymentForm from '../components/PaymentForm.jsx'
import ReturnForm from '../components/ReturnForm.jsx'

const MODES = [
  { id: 'dispatch', label: 'মাল দিন', icon: PackagePlus, Form: DispatchForm },
  { id: 'pay', label: 'টাকা জমা', icon: Wallet, Form: PaymentForm },
  { id: 'return', label: 'ফেরত', icon: Undo2, Form: ReturnForm },
]

// The warehouse clerk's whole job: three big Bangla buttons.
export default function Clerk({ ledger }) {
  const [mode, setMode] = useState('dispatch')
  const { Form, label } = MODES.find((m) => m.id === mode)

  return (
    <section className="band clerk">
      <header className="page-head">
        <div>
          <h1>ক্লার্ক স্ক্রিন</h1>
          <p className="muted">তিনটি বোতাম। ইন্টারনেট না থাকলেও সংরক্ষণ হবে, পরে সিঙ্ক।</p>
        </div>
      </header>
      <div className="big-btns" role="tablist" aria-label="কাজ বেছে নিন">
        {MODES.map(({ id, label: l, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={mode === id} aria-controls="clerk-panel" className={`big-btn ${mode === id ? 'on' : ''}`} onClick={() => setMode(id)}>
            <Icon size={28} aria-hidden="true" />{l}
          </button>
        ))}
      </div>
      <div className="phone" id="clerk-panel" role="tabpanel" aria-label={label}>
        <h2 className="phone-title">{label}</h2>
        <Form key={mode} ledger={ledger} />
      </div>
    </section>
  )
}
