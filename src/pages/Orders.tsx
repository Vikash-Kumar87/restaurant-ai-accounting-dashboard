import { useMemo, useState } from 'react'
import { Eye, Plus, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import DataTable, { type TableColumn } from '../components/DataTable'
import StatusBadge from '../components/StatusBadge'
import { orders, type Order, type OrderStatus, type PaymentStatus } from '../data/mockData'

const statuses: Array<'All' | OrderStatus> = ['All', 'Preparing', 'Served', 'Paid']
const paymentStatuses: Array<'All' | PaymentStatus> = ['All', 'Paid', 'Pending', 'Partial']

export default function Orders() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All')
  const [paymentFilter, setPaymentFilter] = useState<'All' | PaymentStatus>('All')

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchTerm = search.toLowerCase()
      const matchesSearch =
        order.id.toLowerCase().includes(searchTerm) ||
        order.customerName.toLowerCase().includes(searchTerm) ||
        order.tableNumber.toString().includes(searchTerm)

      const matchesStatus = statusFilter === 'All' ? true : order.status === statusFilter
      const matchesPayment = paymentFilter === 'All' ? true : order.paymentStatus === paymentFilter
      return matchesSearch && matchesStatus && matchesPayment
    })
  }, [search, statusFilter, paymentFilter])

  const orderColumns: TableColumn<Order>[] = [
    {
      header: 'Order ID',
      key: 'id',
      render: (row) => <span className="font-semibold text-slate-100">{row.id}</span>,
    },
    {
      header: 'Table Number',
      key: 'tableNumber',
      render: (row) => row.tableNumber,
    },
    {
      header: 'Customer Name',
      key: 'customerName',
      render: (row) => row.customerName,
    },
    {
      header: 'Items',
      key: 'items',
      render: (row) => <span className="max-w-64 truncate text-slate-300">{row.items.join(', ')}</span>,
    },
    {
      header: 'Total Amount',
      key: 'totalAmount',
      render: (row) => <span className="font-semibold text-emerald-300">Rs {row.totalAmount.toLocaleString()}</span>,
    },
    {
      header: 'Payment Status',
      key: 'paymentStatus',
      render: (row) => <StatusBadge status={row.paymentStatus} />,
    },
    {
      header: 'Order Status',
      key: 'status',
      render: (row) => (
        <div className="inline-flex items-center gap-2">
          <motion.span
            animate={row.status === 'Preparing' ? { opacity: [0.35, 1, 0.35] } : { opacity: 1 }}
            transition={{ repeat: row.status === 'Preparing' ? Infinity : 0, duration: 1.2 }}
            className={`h-2 w-2 rounded-full ${row.status === 'Preparing' ? 'bg-amber-400' : 'bg-emerald-400'}`}
          />
          <StatusBadge status={row.status} />
        </div>
      ),
    },
    {
      header: 'Actions',
      key: 'actions',
      render: () => (
        <button className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 hover:border-sky-500/60 hover:text-sky-300">
          <Eye className="h-3.5 w-3.5" />
          View Details
        </button>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100">Order Management</h2>
            <p className="text-sm text-slate-400">Track sales, status, and table fulfillment</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            <Plus className="h-4 w-4" />
            Create Order
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2">
            <Search className="h-4 w-4 text-slate-500" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
              placeholder="Search by order id, customer, table"
            />
          </label>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as 'All' | OrderStatus)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={paymentFilter}
            onChange={(event) => setPaymentFilter(event.target.value as 'All' | PaymentStatus)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
          >
            {paymentStatuses.map((status) => (
              <option key={status} value={status}>
                {status} Payment
              </option>
            ))}
          </select>
        </div>
      </section>

      <DataTable columns={orderColumns} rows={filteredOrders} emptyMessage="No orders found for current filters." />
    </div>
  )
}
