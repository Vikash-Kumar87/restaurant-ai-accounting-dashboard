import { useMemo, useState } from 'react'
import { AlertTriangle, Plus, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import InventoryHealthChart from '../charts/InventoryHealthChart'
import SupplierDistributionChart from '../charts/SupplierDistributionChart'
import DataTable, { type TableColumn } from '../components/DataTable'
import StatusBadge from '../components/StatusBadge'
import { inventory, type InventoryItem } from '../data/mockData'

const categories = ['All', 'Produce', 'Dairy', 'Meat', 'Beverage', 'Dry Goods', 'Seafood']

export default function Inventory() {
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => (categoryFilter === 'All' ? true : item.category === categoryFilter))
  }, [categoryFilter])

  const lowStockCount = inventory.filter((item) => item.status === 'Low Stock' || item.status === 'Out of Stock').length
  const criticalStockCount = inventory.filter((item) => item.status === 'Out of Stock').length

  const inventoryColumns: TableColumn<InventoryItem>[] = [
    {
      header: 'Item Name',
      key: 'itemName',
      render: (row) => <span className="font-semibold text-slate-100">{row.itemName}</span>,
    },
    {
      header: 'Category',
      key: 'category',
      render: (row) => row.category,
    },
    {
      header: 'Stock Level',
      key: 'stockQuantity',
      render: (row) => row.stockQuantity,
    },
    {
      header: 'Supplier',
      key: 'supplier',
      render: (row) => row.supplier,
    },
    {
      header: 'Unit Cost',
      key: 'unitCost',
      render: (row) => <span className="font-semibold text-slate-100">Rs {row.unitCost.toLocaleString()}</span>,
    },
    {
      header: 'Status',
      key: 'status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ]

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100">Inventory Management</h2>
            <p className="text-sm text-slate-400">Monitor purchases and stock movement</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <Plus className="h-4 w-4" />
            Add Inventory
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-amber-200">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <AlertTriangle className="h-4 w-4" />
              Low Stock Alerts
            </div>
            <p className="mt-2 text-2xl font-bold">{lowStockCount}</p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-rose-200">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <AlertTriangle className="h-4 w-4" />
              Critical Alerts
            </div>
            <p className="mt-2 text-2xl font-bold">{criticalStockCount}</p>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-slate-500">Inventory Category</label>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <DataTable columns={inventoryColumns} rows={filteredInventory} emptyMessage="No inventory records in this category." />

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Inventory Health</h3>
          <p className="mt-1 text-xs text-slate-400">Overall stock quality distribution</p>
          <InventoryHealthChart />
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Supplier Distribution</h3>
          <p className="mt-1 text-xs text-slate-400">Purchase dependency by supplier</p>
          <SupplierDistributionChart />
        </div>
      </section>

      <AnimatePresence>
        {isModalOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-100">Add Inventory</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-100">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                <input placeholder="Item name" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100" />
                <input placeholder="Category" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100" />
                <input placeholder="Stock level" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100" />
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button onClick={() => setIsModalOpen(false)} className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200">
                  Cancel
                </button>
                <button onClick={() => setIsModalOpen(false)} className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950">
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
