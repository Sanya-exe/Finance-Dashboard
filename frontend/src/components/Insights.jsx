import { TrendingUp, TrendingDown, Award, Flame, PiggyBank } from 'lucide-react'

export default function Insights({ transactions }) {
  const now = new Date()
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const lastMonth = `${lastMonthDate.getFullYear()}-${String(lastMonthDate.getMonth() + 1).padStart(2, '0')}`

  const thisMonthExp = transactions
    .filter((t) => t.type === 'expense' && t.date.startsWith(thisMonth))
    .reduce((s, t) => s + t.amount, 0)

  const lastMonthExp = transactions
    .filter((t) => t.type === 'expense' && t.date.startsWith(lastMonth))
    .reduce((s, t) => s + t.amount, 0)

  const pct = lastMonthExp === 0 ? 0 : ((thisMonthExp - lastMonthExp) / lastMonthExp * 100).toFixed(1)
  const isHigher = thisMonthExp > lastMonthExp

  const byCategory = {}
  transactions.filter((t) => t.type === 'expense').forEach((t) => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount
  })
  const sorted = Object.entries(byCategory).sort(([, a], [, b]) => b - a)
  const topCategory = sorted[0]
  const totalExpenses = Object.values(byCategory).reduce((s, v) => s + v, 0)

  const top3 = [...transactions]
    .filter((t) => t.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3)

  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const balance = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-sm text-gray-400 mt-0.5">Your spending patterns at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Savings rate */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg flex items-center justify-center">
              <PiggyBank size={16} className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Savings Rate</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{savingsRate}%</p>
          <p className="text-xs text-gray-400 mt-1">of total income saved</p>
        </div>

        {/* Top category */}
        {topCategory && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900/40 rounded-lg flex items-center justify-center">
                <Award size={16} className="text-amber-600 dark:text-amber-400" />
              </div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Top Category</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{topCategory[0]}</p>
            <p className="text-xs text-gray-400 mt-1">₹{topCategory[1].toLocaleString('en-IN')} spent</p>
          </div>
        )}

        {/* Month comparison */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isHigher ? 'bg-red-100 dark:bg-red-900/40' : 'bg-green-100 dark:bg-green-900/40'}`}>
              {isHigher
                ? <TrendingUp size={16} className="text-red-500" />
                : <TrendingDown size={16} className="text-green-600 dark:text-green-400" />
              }
            </div>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">This Month</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{thisMonthExp.toLocaleString('en-IN')}</p>
          <p className={`text-xs mt-1 font-medium ${isHigher ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>
            {isHigher ? '▲' : '▼'} {Math.abs(pct)}% vs last month
          </p>
        </div>

        {/* Biggest day */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-rose-100 dark:bg-rose-900/40 rounded-lg flex items-center justify-center">
              <Flame size={16} className="text-rose-500" />
            </div>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Biggest Expense</span>
          </div>
          {top3[0] && (
            <>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{top3[0].amount.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-400 mt-1 truncate">{top3[0].description}</p>
            </>
          )}
        </div>
      </div>

      {/* Category breakdown bar */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-800 dark:text-white mb-4">Category Breakdown</h2>
        <div className="flex flex-col gap-3">
          {sorted.map(([cat, amt], i) => {
            const pct = totalExpenses > 0 ? (amt / totalExpenses * 100) : 0
            const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-violet-500', 'bg-cyan-500', 'bg-orange-500']
            return (
              <div key={cat}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{cat}</span>
                  <span className="text-gray-400">₹{amt.toLocaleString('en-IN')} · {pct.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className={`h-full ${colors[i % colors.length]} rounded-full transition-all`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Top 3 expenses */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="font-semibold text-gray-800 dark:text-white mb-4">Top 3 Biggest Expenses</h2>
        <div className="flex flex-col gap-3">
          {top3.map((t, i) => (
            <div key={t.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
              <span className="text-xl font-bold text-gray-300 dark:text-gray-600 w-6 text-center">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">{t.description}</p>
                <p className="text-xs text-gray-400">{t.date} · {t.category}</p>
              </div>
              <span className="text-sm font-bold text-rose-500 shrink-0">
                -₹{t.amount.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
