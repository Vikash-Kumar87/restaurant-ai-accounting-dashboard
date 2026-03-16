import { motion } from 'framer-motion'
import DailySalesChart from '../charts/DailySalesChart'
import ExpenseCategoryPieChart from '../charts/ExpenseCategoryPieChart'
import ProfitMarginTrendChart from '../charts/ProfitMarginTrendChart'
import TopDishesChart from '../charts/TopDishesChart'
import MetricCard from '../components/MetricCard'
import { profitSummary, reportMetrics, topSellingDishesData } from '../data/mockData'
import { BadgeIndianRupee, ChartLine, HandCoins } from 'lucide-react'

export default function Reports() {
  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          title="Weekly Revenue"
          value={`Rs ${reportMetrics.weeklyRevenue.toLocaleString()}`}
          numericValue={reportMetrics.weeklyRevenue}
          prefix="Rs "
          hint="Current rolling week"
          icon={<BadgeIndianRupee className="h-5 w-5" />}
        />
        <MetricCard
          title="Monthly Expenses"
          value={`Rs ${reportMetrics.monthlyExpenses.toLocaleString()}`}
          numericValue={reportMetrics.monthlyExpenses}
          prefix="Rs "
          hint="Operating + variable"
          icon={<HandCoins className="h-5 w-5" />}
        />
        <MetricCard
          title="Food Cost Ratio"
          value={`${reportMetrics.foodCostRatio}%`}
          numericValue={reportMetrics.foodCostRatio}
          suffix="%"
          hint="Slightly above target"
          icon={<ChartLine className="h-5 w-5" />}
        />
      </section>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
      >
        <h3 className="text-sm font-semibold text-slate-100">Daily Sales Chart</h3>
        <p className="mt-1 text-xs text-slate-400">Daily sales movement across the week</p>
        <div className="mt-4">
          <DailySalesChart />
        </div>
      </motion.section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Top Selling Dishes</h3>
          <p className="mt-1 text-xs text-slate-400">Contribution percentage by menu item</p>
          <TopDishesChart data={topSellingDishesData} />
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Expense Category Pie Chart</h3>
          <p className="mt-1 text-xs text-slate-400">Cost distribution across departments</p>
          <ExpenseCategoryPieChart />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Profit Margin Trend</h3>
          <p className="mt-1 text-xs text-slate-400">Margin trend by month</p>
          <ProfitMarginTrendChart />
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-slate-100">Profit Snapshot</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p className="flex items-center justify-between rounded-lg border border-slate-700 px-3 py-2">
              <span>Gross Revenue</span>
              <span className="font-semibold text-emerald-300">Rs {profitSummary.grossRevenue.toLocaleString()}</span>
            </p>
            <p className="flex items-center justify-between rounded-lg border border-slate-700 px-3 py-2">
              <span>Total Expenses</span>
              <span className="font-semibold text-amber-300">Rs {profitSummary.totalExpenses.toLocaleString()}</span>
            </p>
            <p className="flex items-center justify-between rounded-lg border border-slate-700 px-3 py-2">
              <span>Net Profit</span>
              <span className="font-semibold text-cyan-300">Rs {profitSummary.netProfit.toLocaleString()}</span>
            </p>
            <p className="flex items-center justify-between rounded-lg border border-slate-700 px-3 py-2">
              <span>Profit Margin</span>
              <span className="font-semibold text-violet-300">{profitSummary.margin}%</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
