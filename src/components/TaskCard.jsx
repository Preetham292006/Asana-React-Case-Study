import { CalendarDays, Check, Circle, Pencil, Trash2 } from 'lucide-react'
import useTasksContext from '../hooks/useTasksContext.js'
import { toText } from '../utils/sampleData.js'

function formatDueDate(date) {
  if (!date) return 'No due date'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function TaskCard({ task, onStatusChange, onDelete, onEdit, onNotice }) {
  const { projects } = useTasksContext()
  const taskTitle = toText(task.title, 'Untitled task')
  const taskDescription = toText(task.description)
  const taskPriority = toText(task.priority, 'Medium')
  const taskAssignee = toText(task.assignee, 'Unassigned')

  function confirmDelete() {
    if (!window.confirm(`Delete "${taskTitle}"? This action cannot be undone.`)) return
    onDelete(task.id)
    onNotice?.('Task deleted')
  }

  return (
    <article className={`task-card${task.status === 'Done' ? ' task-complete' : ''}`}>
      <button
        className={`task-check${task.status === 'Done' ? ' checked' : ''}`}
        aria-label={task.status === 'Done' ? `Mark ${taskTitle} as not done` : `Mark ${taskTitle} as done`}
        onClick={() => {
          onStatusChange(task.id, task.status === 'Done' ? 'To do' : 'Done')
          onNotice?.('Task status updated')
        }}
      >
        {task.status === 'Done' ? <Check size={14} /> : <Circle size={18} />}
      </button>
      <div className="task-main">
        <div className="task-title-row">
          <h3>{taskTitle}</h3>
          <div className="task-actions">
            {onEdit && <button className="icon-button" onClick={() => onEdit(task)} aria-label={`Edit ${taskTitle}`}><Pencil size={14} /></button>}
            <button className="icon-button" onClick={confirmDelete} aria-label={`Delete ${taskTitle}`}><Trash2 size={15} /></button>
          </div>
        </div>
        {taskDescription && <p className="task-description">{taskDescription}</p>}
        <div className="task-meta">
          <span className={`priority priority-${taskPriority.toLowerCase()}`}><span />{taskPriority}</span>
          <span className="task-due"><CalendarDays size={14} />{formatDueDate(task.dueDate)}</span>
          {task.projectId && <span className="task-project">{projects.find((project) => project.id === task.projectId)?.name || 'Workspace'}</span>}
          <span className="task-assignee"><span className="assignee-avatar">{taskAssignee.split(' ').map((part) => part[0]).join('')}</span>{taskAssignee}</span>
        </div>
      </div>
      <select
        className={`status-select status-${toText(task.status).toLowerCase().replaceAll(' ', '-')}`}
        aria-label={`Status for ${taskTitle}`}
        value={task.status}
        onChange={(event) => {
          onStatusChange(task.id, event.target.value)
          onNotice?.('Task status updated')
        }}
      >
        <option>To do</option>
        <option>In progress</option>
        <option>Done</option>
      </select>
    </article>
  )
}
