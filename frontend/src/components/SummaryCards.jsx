import { Wallet, TrendingUp, TrendingDown } from 'lucide-react'

export default function SummaryCards({ transactions }) {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(0) : 0

  const cards = [
    {
      label: 'Total Balance',
      value: balance,
      sub: `${savingsRate}% savings rate`,
      icon: Wallet,
      gradient: 'from-indigo-500 to-indigo-600',
      iconBg: 'bg-indigo-400/20',
      text: 'text-white',
    },
    {
      label: 'Total Income',
      value: totalIncome,
      sub: 'All sources combined',
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-emerald-600',
      iconBg: 'bg-emerald-400/20',
      text: 'text-white',
    },
    {
      label: 'Total Expenses',
      value: totalExpenses,
      sub: `${transactions.filter(t => t.type === 'expense').length} transactions`,
      icon: TrendingDown,
      gradient: 'from-rose-500 to-rose-600',
      iconBg: 'bg-rose-400/20',
      text: 'text-white',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className={`rounded-2xl bg-gradient-to-br ${card.gradient} shadow-lg overflow-hidden min-w-0`}
            style={{ padding: '20px 20px 20px 40px' }}
          >
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm font-medium text-white/80">{card.label}</p>
              <div className={`w-9 h-9 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                <Icon size={18} className="text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold text-white tracking-tight truncate">
              ₹{card.value.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-white/60 mt-1.5">{card.sub}</p>
          </div>
        )
      })}
    </div>
  )
}
