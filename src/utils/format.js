export const tk = (n) => '৳' + Math.round(n).toLocaleString('en-IN')

export const expiryLabel = (days) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`
}

export const nowBn = () =>
  new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit', hour12: false })
