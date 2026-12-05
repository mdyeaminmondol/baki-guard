const LABEL = { green: 'সবুজ', yellow: 'হলুদ', red: 'লাল' }

export default function TrustBadge({ level, reason, compact }) {
  return (
    <span className={`badge badge-${level}`} title={reason}>
      <span className="dot" aria-hidden="true" />
      {LABEL[level]}
      {!compact && reason && <span className="badge-reason">{reason}</span>}
    </span>
  )
}
