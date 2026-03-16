import type { InventoryStatus, OrderStatus, PaymentStatus } from '../data/mockData'

type Status = OrderStatus | InventoryStatus | PaymentStatus

const statusStyles: Record<Status, string> = {
  Preparing: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30',
  Served: 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30',
  Paid: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30',
  Pending: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30',
  Partial: 'bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30',
  'In Stock': 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30',
  'Low Stock': 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30',
  'Out of Stock': 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30',
}

interface StatusBadgeProps {
  status: Status
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}>
      {status}
    </span>
  )
}
