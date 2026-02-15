const typeLabels = { created: 'Created', edited: 'Edited', moved: 'Moved', deleted: 'Deleted' }
const typeColors = { created: 'text-emerald-600', edited: 'text-amber-600', moved: 'text-indigo-600', deleted: 'text-red-600' }

function formatTime(iso) {
  const d = new Date(iso)
  return isNaN(d.getTime()) ? '' : d.toLocaleString()
}

export default function ActivityLog({ activities }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <h3 className="px-4 py-3 font-semibold text-slate-800 border-b border-slate-100">Activity</h3>
      <ul className="max-h-48 overflow-y-auto divide-y divide-slate-100">
        {activities.length === 0 ? (
          <li className="px-4 py-4 text-sm text-slate-500">No activity yet.</li>
        ) : (
          activities.map((a) => (
            <li key={a.id} className="px-4 py-2 text-sm">
              <span className={typeColors[a.type] ?? 'text-slate-600'}>{typeLabels[a.type] ?? a.type}</span>
              {' '}<span className="font-medium text-slate-800">{a.taskTitle}</span>
              {a.details && <span className="text-slate-500"> — {a.details}</span>}
              <div className="text-xs text-slate-400 mt-0.5">{formatTime(a.timestamp)}</div>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
