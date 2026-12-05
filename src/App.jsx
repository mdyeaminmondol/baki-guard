import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar, { NAV } from './components/Navbar.jsx'
import Toast from './components/Toast.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Shops from './pages/Shops.jsx'
import Clerk from './pages/Clerk.jsx'
import Batches from './pages/Batches.jsx'
import { useLedger } from './hooks/useLedger.js'
import { useHashRoute } from './hooks/useHashRoute.js'

const PAGES = { dashboard: Dashboard, shops: Shops, clerk: Clerk, batches: Batches }

export default function App() {
  const ledger = useLedger()
  const [route, go] = useHashRoute(NAV.map((n) => n.id), 'dashboard')
  const Page = PAGES[route]

  return (
    <MotionConfig reducedMotion="user">
      <div className="shell">
        <Navbar route={route} go={go} pending={ledger.approvals.length} />
        <main className="main" id="main">
          <AnimatePresence mode="wait">
            <motion.div key={route} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.28, ease: 'easeOut' }}>
              <Page ledger={ledger} go={go} />
            </motion.div>
          </AnimatePresence>
        </main>
        <Toast notice={ledger.notice} clear={() => ledger.setNotice(null)} />
      </div>
    </MotionConfig>
  )
}
