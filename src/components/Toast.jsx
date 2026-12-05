import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function Toast({ notice, clear }) {
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(clear, 3200)
    return () => clearTimeout(t)
  }, [notice, clear])

  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      <AnimatePresence>
        {notice && (
          <motion.div key={notice.id} className="toast" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
            <CheckCircle2 size={18} aria-hidden="true" /> {notice.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
