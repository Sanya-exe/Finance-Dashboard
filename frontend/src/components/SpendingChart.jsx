import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#8b5cf6', '#06b6d4', '#f97316']

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200">{payload[0].name}</p>
      <p className="text-gray-500 dark:text-gray-400">₹{payload[0].value.toLocaleString('en-IN')}</p>
    </div>
  )
}

export default function SpendingChart({ transactions }) {
  const byCategory = {}
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount
    })

  const total = Object.values(byCategory).reduce((s, v) => s + v, 0)
  const chartData = Object.entries(byCategory)
    .sort(([, a], [, b]) => b - a)
    .map(([name, value]) => ({ name, value }))

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 h-full">
      <div className="mb-4">
        <h2 className="font-semibold text-gray-800 dark:text-white">Spending Breakdown</h2>
        <p className="text-xs text-gray-400 mt-0.5">By category</p>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={75}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend list */}
      <div className="flex flex-col gap-2 mt-3 overflow-hidden">
        {chartData.map((item, i) => (
          <div key={item.name} className="flex items-center gap-2 text-sm min-w-0">
            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
            <span className="text-gray-600 dark:text-gray-300 truncate flex-1">{item.name}</span>
            <span className="text-gray-400 text-xs shrink-0">{((item.value / total) * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
