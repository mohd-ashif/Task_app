import { clsx } from "clsx"

const StatsCard = ({ title, value, icon: Icon, color, change }) => {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    yellow: "bg-yellow-50 text-yellow-600",
    red: "bg-red-50 text-red-600",
  }

  const changeColor = change?.startsWith("+") ? "text-green-600" : "text-red-600"

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && <p className={clsx("text-sm mt-1", changeColor)}>{change} from last week</p>}
        </div>
        <div className={clsx("w-12 h-12 rounded-lg flex items-center justify-center", colorClasses[color])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  )
}

export default StatsCard
