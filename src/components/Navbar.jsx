import { LayoutDashboard, Store, PackageCheck, Boxes, ShieldCheck } from 'lucide-react'

export const NAV = [
  { id: 'dashboard', label: 'ড্যাশবোর্ড', en: 'Owner', icon: LayoutDashboard },
  { id: 'shops', label: 'দোকান', en: 'Trust Score', icon: Store },
  { id: 'clerk', label: 'ক্লার্ক', en: '3 buttons', icon: PackageCheck },
  { id: 'batches', label: 'ব্যাচ', en: 'Passport', icon: Boxes },
]

// Sidebar on wide screens, bottom tab bar on phones (same markup, CSS switches).
export default function Navbar({ route, go, pending }) {
  return (
    <nav className="nav" aria-label="প্রধান মেনু">
      <div className="brand">
        <ShieldCheck size={26} aria-hidden="true" />
        <span>Baki Guard</span>
      </div>
      <ul>
        {NAV.map(({ id, label, en, icon: Icon }) => (
          <li key={id}>
            <a href={`#${id}`} className={route === id ? 'active' : ''} aria-current={route === id ? 'page' : undefined}
              onClick={(e) => { e.preventDefault(); go(id) }}>
              <Icon size={20} aria-hidden="true" />
              <span className="nav-label">{label}<small>{en}</small></span>
              {id === 'dashboard' && pending > 0 && <span className="pill" aria-label={`${pending}টি অনুমোদন বাকি`}>{pending}</span>}
            </a>
          </li>
        ))}
      </ul>
      <p className="nav-foot">মেসার্স বরেন্দ্র এগ্রো · বগুড়া<br /><small>ডেমো ডেটা</small></p>
    </nav>
  )
}
