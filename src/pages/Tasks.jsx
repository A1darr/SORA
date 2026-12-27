import { useState } from 'react'
import { Input, Button } from '../components/common/UI'
import { useStored } from '../hooks/useStored'
export function TaskForm({ onAdd }) {
  const [text, setText] = useState('')
  function submit(e) {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim())
    setText('')
  }
  return (
    <form className="row" onSubmit={submit}>
      <Input placeholder="Новая задача" value={text} onChange={(e) => setText(e.target.value)} />
      <Button type="submit">Добавить</Button>
    </form>
  )
}
export function TaskFilter({ filter, onChange }) {
  return (
    <div className="row">
      {['All', 'Active', 'Completed'].map((x) => (
        <button aria-pressed={filter === x} key={x} onClick={() => onChange(x)}>
          {x}
        </button>
      ))}
    </div>
  )
}
export function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="between line">
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        {task.done ? <s>{task.text}</s> : task.text}
      </label>
      <Button variant="danger" onClick={() => onDelete(task.id)}>
        Удалить
      </Button>
    </div>
  )
}
function TaskList({ items, ...actions }) {
  return items.length ? (
    items.map((t) => <TaskItem key={t.id} task={t} {...actions} />)
  ) : (
    <p>Задач пока нет</p>
  )
}
export default function Tasks({ email }) {
  const [tasks, setTasks] = useStored('tasks:' + email, [])
  const [filter, setFilter] = useState('All')
  const visible = tasks.filter((t) => filter === 'All' || t.done === (filter === 'Completed'))
  function add(text) {
    setTasks([...tasks, { text, done: false, id: crypto.randomUUID() }])
    setFilter('All')
  }
  function toggle(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }
  function remove(id) {
    setTasks(tasks.filter((t) => t.id !== id))
  }
  return (
    <>
      <h2>Мои задачи</h2>
      <TaskForm onAdd={add} />
      <TaskFilter filter={filter} onChange={setFilter} />
      <TaskList items={visible} onToggle={toggle} onDelete={remove} />
    </>
  )
}
