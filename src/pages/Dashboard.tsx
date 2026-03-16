import { DollarSign, ShoppingBag, TriangleAlert, UtensilsCrossed, Wallet } from 'lucide-react'
import AIBusinessInsights from '../ai/AIBusinessInsights'
import AISalesForecast from '../ai/AISalesForecast'
import DataTable, { type TableColumn } from '../components/DataTable'
import ExpenseAnalyzer from '../ai/ExpenseAnalyzer.jsx'
import MetricCard from '../components/MetricCard'
import StatusBadge from '../components/StatusBadge'
import ExpenseRevenueChart from '../charts/ExpenseRevenueChart'
import OrdersHeatmapChart from '../charts/OrdersHeatmapChart'
import SalesAnalyticsChart from '../charts/SalesAnalyticsChart'
import { dashboardMetrics, expenseRevenueData, inventory, recentOrders, salesAnalytics, type Order } from '../data/mockData'

const recentOrderColumns: TableColumn<Order>[] = [
  {
    header: 'Order ID',
    key: 'id',
    render: (row) => <span className="font-semibold text-slate-100">{row.id}</span>,
  },
  {
    header: 'Customer',
    key: 'customerName',
    render: (row) => row.customerName,
  },
  {
    header: 'Items',
    key: 'items',
    render: (row) => <span className="max-w-52 truncate text-slate-300">{row.items.join(', ')}</span>,
  },
  {
    header: 'Total',
    key: 'total',
    render: (row) => <span className="font-semibold text-emerald-300">Rs {row.totalAmount.toLocaleString()}</span>,
  },
  {
    header: 'Status',
    key: 'status',
    render: (row) => <StatusBadge status={row.status} />,
  },
]

export default function Dashboard() {
  const lowStockItems = inventory.filter((item) => item.status !== 'In Stock').slice(0, 4)

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard
          title="Today's Orders"
          value={dashboardMetrics.todaysOrders.toString()}
          numericValue={dashboardMetrics.todaysOrders}
          hint="+9% vs yesterday"
          icon={<ShoppingBag className="h-5 w-5" />}
        />
        <MetricCard
          title="Daily Revenue"
          value={`Rs ${dashboardMetrics.dailyRevenue.toLocaleString()}`}
          numericValue={dashboardMetrics.dailyRevenue}
          prefix="Rs "
          hint="Strong lunch service"
          icon={<DollarSign className="h-5 w-5" />}
        />
        <MetricCard
          title="Inventory Alerts"
          value={dashboardMetrics.inventoryAlerts.toString()}
          numericValue={dashboardMetrics.inventoryAlerts}
          hint="2 are critical"
          icon={<TriangleAlert className="h-5 w-5" />}
        />
        <MetricCard
          title="Cash Balance"
          value={`Rs ${dashboardMetrics.cashBalance.toLocaleString()}`}
          numericValue={dashboardMetrics.cashBalance}
          prefix="Rs "
          hint="Closing target on track"
          icon={<Wallet className="h-5 w-5" />}
        />
        <MetricCard
          title="Top Selling Dish"
          value={dashboardMetrics.topSellingDish}
          hint="26% share this week"
          icon={<UtensilsCrossed className="h-5 w-5" />}
        />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <AISalesForecast />

        <ExpenseAnalyzer />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Sales Analytics</h3>
          <p className="mt-1 text-xs text-slate-400">Daily sales trend for the current week</p>
          <div className="mt-4">
            <SalesAnalyticsChart data={salesAnalytics} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Expense vs Revenue</h3>
          <p className="mt-1 text-xs text-slate-400">Monthly burn rate against gross revenue</p>
          <div className="mt-4">
            <ExpenseRevenueChart data={expenseRevenueData} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Orders Heatmap</h3>
          <p className="mt-1 text-xs text-slate-400">Lunch vs Dinner order density across the week</p>
          <div className="mt-4">
            <OrdersHeatmapChart />
          </div>
        </div>

        <div className="rounded-2xl border border-rose-500/30 bg-gradient-to-br from-slate-900/95 via-slate-900/75 to-rose-900/20 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Low Stock Alerts</h3>
          <p className="mt-1 text-xs text-slate-400">Critical inventory that needs immediate replenishment</p>
          <div className="mt-4 space-y-2">
            {lowStockItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2">
                <div>
                  <p className="text-sm font-medium text-slate-100">{item.itemName}</p>
                  <p className="text-xs text-slate-400">{item.supplier}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-100">Recent Orders</h3>
          <button className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300">
            View All
          </button>
        </div>
        <DataTable columns={recentOrderColumns} rows={recentOrders} />
      </section>

      <AIBusinessInsights />
    </div>
  )
}
