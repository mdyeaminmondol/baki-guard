import { MessageSquareText } from 'lucide-react'

// Preview of the Bangla SMS a basic-phone shop receives.
export default function SmsBubble({ to, children }) {
  return (
    <div className="sms" aria-label="SMS প্রিভিউ">
      <span className="sms-to"><MessageSquareText size={14} aria-hidden="true" /> SMS → {to}</span>
      <p>{children}</p>
    </div>
  )
}
