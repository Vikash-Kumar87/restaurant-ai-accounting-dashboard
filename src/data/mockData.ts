export type OrderStatus = 'Preparing' | 'Served' | 'Paid'
export type InventoryStatus = 'In Stock' | 'Low Stock' | 'Out of Stock'
export type PaymentStatus = 'Paid' | 'Pending' | 'Partial'

export interface Order {
  id: string
  tableNumber: number
  customerName: string
  items: string[]
  totalAmount: number
  paymentStatus: PaymentStatus
  status: OrderStatus
  orderedAt: string
}

export interface InventoryItem {
  id: string
  itemName: string
  category: 'Produce' | 'Dairy' | 'Meat' | 'Beverage' | 'Dry Goods' | 'Seafood'
  stockQuantity: number
  supplier: string
  unitCost: number
  status: InventoryStatus
}

export const dashboardMetrics = {
  todaysOrders: 128,
  dailyRevenue: 46280,
  inventoryAlerts: 7,
  cashBalance: 185430,
  topSellingDish: 'Truffle Mushroom Risotto',
}

export const orders: Order[] = [
  {
    id: 'ORD-1048',
    tableNumber: 5,
    customerName: 'Aarav Sharma',
    items: ['Paneer Tikka', 'Garlic Naan', 'Masala Soda'],
    totalAmount: 1280,
    paymentStatus: 'Paid',
    status: 'Served',
    orderedAt: '12:08 PM',
  },
  {
    id: 'ORD-1049',
    tableNumber: 11,
    customerName: 'Meera Nair',
    items: ['Pesto Pasta', 'Iced Tea'],
    totalAmount: 920,
    paymentStatus: 'Pending',
    status: 'Served',
    orderedAt: '12:14 PM',
  },
  {
    id: 'ORD-1050',
    tableNumber: 3,
    customerName: 'Kabir Arora',
    items: ['Grilled Salmon', 'Lemon Butter Sauce'],
    totalAmount: 1760,
    paymentStatus: 'Partial',
    status: 'Preparing',
    orderedAt: '12:16 PM',
  },
  {
    id: 'ORD-1051',
    tableNumber: 9,
    customerName: 'Priya Patel',
    items: ['Caesar Salad', 'Pumpkin Soup'],
    totalAmount: 990,
    paymentStatus: 'Pending',
    status: 'Preparing',
    orderedAt: '12:22 PM',
  },
  {
    id: 'ORD-1052',
    tableNumber: 7,
    customerName: 'Rahul Mehta',
    items: ['Butter Chicken', 'Jeera Rice', 'Mojito'],
    totalAmount: 1490,
    paymentStatus: 'Paid',
    status: 'Paid',
    orderedAt: '12:28 PM',
  },
  {
    id: 'ORD-1053',
    tableNumber: 14,
    customerName: 'Sanya Kapoor',
    items: ['Margarita Pizza', 'Cold Coffee'],
    totalAmount: 1180,
    paymentStatus: 'Partial',
    status: 'Served',
    orderedAt: '12:34 PM',
  },
  {
    id: 'ORD-1054',
    tableNumber: 4,
    customerName: 'Riya Khan',
    items: ['Chicken Biryani', 'Raita'],
    totalAmount: 1320,
    paymentStatus: 'Pending',
    status: 'Preparing',
    orderedAt: '12:38 PM',
  },
  {
    id: 'ORD-1055',
    tableNumber: 2,
    customerName: 'Aditya Roy',
    items: ['Sushi Roll', 'Miso Soup'],
    totalAmount: 2090,
    paymentStatus: 'Paid',
    status: 'Paid',
    orderedAt: '12:44 PM',
  },
]

export const recentOrders = orders.slice(0, 5)

export const inventory: InventoryItem[] = [
  {
    id: 'INV-201',
    itemName: 'Olive Oil',
    category: 'Dry Goods',
    stockQuantity: 8,
    supplier: 'Metro Wholesale',
    unitCost: 420,
    status: 'Low Stock',
  },
  {
    id: 'INV-202',
    itemName: 'Atlantic Salmon',
    category: 'Seafood',
    stockQuantity: 14,
    supplier: 'BlueWave Foods',
    unitCost: 980,
    status: 'In Stock',
  },
  {
    id: 'INV-203',
    itemName: 'Fresh Basil',
    category: 'Produce',
    stockQuantity: 3,
    supplier: 'Farm Leaf Co.',
    unitCost: 80,
    status: 'Low Stock',
  },
  {
    id: 'INV-204',
    itemName: 'Cheddar Cheese',
    category: 'Dairy',
    stockQuantity: 0,
    supplier: 'Dairy Crest',
    unitCost: 310,
    status: 'Out of Stock',
  },
  {
    id: 'INV-205',
    itemName: 'Chicken Breast',
    category: 'Meat',
    stockQuantity: 25,
    supplier: 'Prime Protein',
    unitCost: 305,
    status: 'In Stock',
  },
  {
    id: 'INV-206',
    itemName: 'Sparkling Water',
    category: 'Beverage',
    stockQuantity: 44,
    supplier: 'Urban Beverages',
    unitCost: 45,
    status: 'In Stock',
  },
  {
    id: 'INV-207',
    itemName: 'Tomatoes',
    category: 'Produce',
    stockQuantity: 2,
    supplier: 'Farm Leaf Co.',
    unitCost: 60,
    status: 'Low Stock',
  },
  {
    id: 'INV-208',
    itemName: 'Basmati Rice',
    category: 'Dry Goods',
    stockQuantity: 32,
    supplier: 'Metro Wholesale',
    unitCost: 120,
    status: 'In Stock',
  },
]

export const salesAnalytics = [
  { day: 'Mon', sales: 15200, orders: 94 },
  { day: 'Tue', sales: 17100, orders: 105 },
  { day: 'Wed', sales: 16500, orders: 98 },
  { day: 'Thu', sales: 19400, orders: 121 },
  { day: 'Fri', sales: 23600, orders: 143 },
  { day: 'Sat', sales: 27800, orders: 167 },
  { day: 'Sun', sales: 25100, orders: 154 },
]

export const ordersHeatmapData = [
  { day: 'Mon', lunch: 14, dinner: 22 },
  { day: 'Tue', lunch: 16, dinner: 24 },
  { day: 'Wed', lunch: 15, dinner: 23 },
  { day: 'Thu', lunch: 18, dinner: 27 },
  { day: 'Fri', lunch: 22, dinner: 31 },
  { day: 'Sat', lunch: 26, dinner: 38 },
  { day: 'Sun', lunch: 24, dinner: 35 },
]

export const expenseRevenueData = [
  { month: 'Jan', expense: 124000, revenue: 188000 },
  { month: 'Feb', expense: 132000, revenue: 201000 },
  { month: 'Mar', expense: 138000, revenue: 214000 },
  { month: 'Apr', expense: 142000, revenue: 226000 },
  { month: 'May', expense: 147000, revenue: 238000 },
  { month: 'Jun', expense: 153000, revenue: 245000 },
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
  'Weekend demand increased by 18%.',
  'Tomatoes inventory will run out in 2 days.',
  'Food cost ratio slightly higher than average.',
]

export const salesReportData = [
  { month: 'Jan', dineIn: 98000, takeaway: 44000, delivery: 32000 },
  { month: 'Feb', dineIn: 104000, takeaway: 47000, delivery: 36000 },
  { month: 'Mar', dineIn: 112000, takeaway: 52000, delivery: 39000 },
  { month: 'Apr', dineIn: 120000, takeaway: 58000, delivery: 42000 },
  { month: 'May', dineIn: 128000, takeaway: 61000, delivery: 48000 },
  { month: 'Jun', dineIn: 133000, takeaway: 64000, delivery: 51000 },
]

export const topSellingDishesData = [
  { dish: 'Mushroom Risotto', value: 26 },
  { dish: 'Butter Chicken', value: 22 },
  { dish: 'Pesto Pasta', value: 18 },
  { dish: 'Margarita Pizza', value: 16 },
  { dish: 'Grilled Salmon', value: 12 },
]

export const expenseBreakdownData = [
  { name: 'Ingredients', value: 38 },
  { name: 'Salaries', value: 27 },
  { name: 'Rent', value: 15 },
  { name: 'Utilities', value: 8 },
  { name: 'Marketing', value: 7 },
  { name: 'Maintenance', value: 5 },
]

export const inventoryHealthData = [
  { name: 'In Stock', value: 62 },
  { name: 'Low Stock', value: 25 },
  { name: 'Out of Stock', value: 13 },
]

export const supplierDistributionData = [
  { name: 'Metro Wholesale', value: 28 },
  { name: 'Farm Leaf Co.', value: 22 },
  { name: 'Prime Protein', value: 18 },
  { name: 'BlueWave Foods', value: 16 },
  { name: 'Dairy Crest', value: 10 },
  { name: 'Urban Beverages', value: 6 },
]

export const dailySalesData = [
  { day: 'Mon', amount: 15200 },
  { day: 'Tue', amount: 17100 },
  { day: 'Wed', amount: 16500 },
  { day: 'Thu', amount: 19400 },
  { day: 'Fri', amount: 23600 },
  { day: 'Sat', amount: 27800 },
  { day: 'Sun', amount: 25100 },
]

export const profitMarginTrend = [
  { month: 'Jan', margin: 36.2 },
  { month: 'Feb', margin: 38.1 },
  { month: 'Mar', margin: 39.4 },
  { month: 'Apr', margin: 41.3 },
  { month: 'May', margin: 42.5 },
  { month: 'Jun', margin: 43.1 },
]

export const reportMetrics = {
  weeklyRevenue: 131200,
  monthlyExpenses: 612000,
  foodCostRatio: 33.7,
}

export const chatbotSnapshot = {
  todaySales: dashboardMetrics.dailyRevenue,
  weeklyRevenue: reportMetrics.weeklyRevenue,
  topSellingItem: dashboardMetrics.topSellingDish,
  lowStockItem: 'Tomatoes',
}

export const profitSummary = {
  grossRevenue: 1256000,
  totalExpenses: 715000,
  netProfit: 541000,
  margin: 43.1,
}
