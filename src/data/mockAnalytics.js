export const orders = [
  { id: 'ORD-1048', amount: 1280, item: 'Chicken Biryani', status: 'Paid' },
  { id: 'ORD-1049', amount: 920, item: 'Pesto Pasta', status: 'Served' },
  { id: 'ORD-1050', amount: 1760, item: 'Grilled Salmon', status: 'Preparing' },
]

export const inventory = [
  { item: 'Tomatoes', status: 'Low Stock', daysLeft: 2 },
  { item: 'Olive Oil', status: 'Low Stock', daysLeft: 3 },
  { item: 'Chicken Breast', status: 'In Stock', daysLeft: 6 },
]

export const salesAnalytics = [
  { day: 'Mon', sales: 12000 },
  { day: 'Tue', sales: 14500 },
  { day: 'Wed', sales: 16200 },
  { day: 'Thu', sales: 18000 },
  { day: 'Fri', sales: 22500 },
  { day: 'Sat', sales: 28000 },
  { day: 'Sun', sales: 26000 },
]

export const revenueForecast = [
  { day: 'Monday', revenue: 12000 },
  { day: 'Tuesday', revenue: 14500 },
  { day: 'Wednesday', revenue: 16200 },
  { day: 'Thursday', revenue: 18000 },
  { day: 'Friday', revenue: 22500 },
  { day: 'Saturday', revenue: 28000 },
  { day: 'Sunday', revenue: 26000 },
]

export const aiInsights = [
  'Weekend demand is increasing by 18%.',
  'Food cost is slightly higher this week.',
  'Tomatoes inventory will run out in 2 days.',
]

export const financialSnapshot = {
  todaySales: 12450,
  weeklyRevenue: 131200,
  topSellingItem: 'Chicken Biryani',
  lowStockItem: 'Tomatoes',
}
