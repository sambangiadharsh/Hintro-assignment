import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

const columnColors = {
  todo: 'border-indigo-200 bg-indigo-50/50',
  doing: 'border-amber-200 bg-amber-50/50',
  done: 'border-emerald-200 bg-emerald-50/50',
}

export default function BoardColumn({ columnId, label, tasks, onEdit, onDelete }) {
  const { setNodeRef, isOver } = useDroppable({ id: columnId })
  const color = columnColors[columnId] || 'border-slate-200 bg-slate-50'

  return (
    <div
      ref={setNodeRef}
      className={`flex-1 min-w-[280px] rounded-xl border-2 ${color} ${isOver ? 'ring-2 ring-indigo-300' : ''} flex flex-col max-h-[calc(100vh-12rem)]`}
    >
      <h2 className="px-4 py-3 font-semibold text-slate-800 border-b border-slate-200/60 shrink-0">
        {label}
        <span className="ml-2 text-slate-500 font-normal">{tasks.length}</span>
      </h2>
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="p-3 flex-1 overflow-y-auto space-y-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}
