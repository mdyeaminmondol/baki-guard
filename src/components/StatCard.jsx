import { motion } from 'framer-motion'

export default function StatCard({ label, value, sub, tone, children }) {
  return (
    <motion.div className={`stat ${tone ? `stat-${tone}` : ''}`} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      {sub && <span className="stat-sub">{sub}</span>}
      {children}
    </motion.div>
  )
}
