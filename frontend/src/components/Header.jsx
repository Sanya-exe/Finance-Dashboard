import { Sun, Moon, UserCog } from 'lucide-react'

export default function Header({ role, setRole, darkMode, toggleDark }) {
  return (
    <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center justify-end px-6 gap-4 shrink-0">
      {/* Role */}
      <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5">
        <UserCog size={14} className="text-gray-400" />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="text-sm bg-transparent text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Role badge */}
      {role === 'admin' && (
        <span className="text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 px-2 py-1 rounded-full font-medium">
          Admin Mode
        </span>
      )}

      {/* Dark mode */}
      <button
        onClick={toggleDark}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        {darkMode ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </header>
  )
}
