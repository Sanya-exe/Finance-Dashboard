import { useState } from 'react'
import { mockTransactions } from './data'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import SummaryCards from './components/SummaryCards'
import BalanceChart from './components/BalanceChart'
import SpendingChart from './components/SpendingChart'
import Transactions from './components/Transactions'
import Insights from './components/Insights'

export default function App() {
  const [transactions, setTransactions] = useState(mockTransactions)
  const [role, setRole] = useState('viewer')
  const [darkMode, setDarkMode] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')

  function toggleDark() {
    const next = !darkMode
    setDarkMode(next)
    if (next) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0" style={{ overflow: 'hidden' }}>
        <Header role={role} setRole={setRole} darkMode={darkMode} toggleDark={toggleDark} />

        <main className="flex-1 overflow-y-auto overflow-x-hidden" style={{ padding: '24px' }}>
          {activeTab === 'dashboard' && (
            <div className="flex flex-col gap-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  Welcome back! Here's your financial snapshot.
                </p>
              </div>
              <SummaryCards transactions={transactions} />
              <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
                <div className="xl:col-span-3">
                  <BalanceChart transactions={transactions} />
                </div>
                <div className="xl:col-span-2">
                  <SpendingChart transactions={transactions} />
                </div>
              </div>
              {/* Recent transactions preview */}
              <RecentTransactions transactions={transactions} setActiveTab={setActiveTab} />
            </div>
          )}

          {activeTab === 'transactions' && (
            <Transactions
              transactions={transactions}
              setTransactions={setTransactions}
              role={role}
            />
          )}

          {activeTab === 'insights' && (
            <Insights transactions={transactions} />
          )}
        </main>
      </div>
    </div>
  )
}

function RecentTransactions({ transactions, setActiveTab }) {
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800 dark:text-white">Recent Transactions</h2>
        <button
          onClick={() => setActiveTab('transactions')}
          className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          View all →
        </button>
      </div>
      <div className="flex flex-col divide-y divide-gray-50 dark:divide-gray-800">
        {recent.map((t) => (
          <div key={t.id} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                t.type === 'income' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300'
              }`}>
                {t.category[0]}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{t.description}</p>
                <p className="text-xs text-gray-400">{t.date} · {t.category}</p>
              </div>
            </div>
            <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
              {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
