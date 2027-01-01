import { useEffect, useState } from 'react'
import FormField from './FormField.jsx'
import SelectField from './SelectField.jsx'
import { api } from '../services/api.js'
import { shortDate } from '../services/format.js'

const statuses = ['Pending', 'In Progress', 'Completed']

export default function EventTasks({ eventId, quoteRequests, canChange }) {
  const [tasks, setTasks] = useState([])
  const [message, setMessage] = useState('Loading tasks...')

  useEffect(() => {
    api
      .get(`/events/${eventId}/tasks`)
      .then((response) => {
        setTasks(response.data.tasks)
        setMessage('')
      })
      .catch(() => setMessage('The tasks could not be loaded.'))
  }, [eventId])

  // Does one action, then loads the list again. It returns true if the action worked.
  async function run(action) {
    try {
      await action()
      const response = await api.get(`/events/${eventId}/tasks`)
      setTasks(response.data.tasks)
      setMessage('')
      return true
    } catch (error) {
      setMessage(error.response?.data?.message ?? 'That did not work. Check that the backend is running.')
      return false
    }
  }

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault()
    const form = submitEvent.currentTarget
    const worked = await run(() => api.post(`/events/${eventId}/tasks`, Object.fromEntries(new FormData(form))))
    if (worked) form.reset()
  }

  function handleDelete(task) {
    if (window.confirm(`Delete "${task.title}"?`)) run(() => api.delete(`/tasks/${task._id}`))
  }

  // Only booked vendors can get a task.
  const bookedVendors = quoteRequests
    .filter(({ quotation }) => quotation?.status === 'Accepted')
    .map(({ vendor }) => ({ value: vendor._id, label: vendor.businessName }))
  const completed = tasks.filter((task) => task.status === 'Completed').length

  return (
    <section className="mt-10">
      <h2>Tasks</h2>
      {tasks.length > 0 && <p>{completed} of {tasks.length} completed</p>}
      {message && <p role="alert" className="mt-3 font-semibold">{message}</p>}
      {!message && tasks.length === 0 && <p className="mt-3">There are no tasks yet.</p>}

      <ul className="mt-3">
        {tasks.map((task) => (
          <li key={task._id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-espresso/15 py-4">
            <div>
              <p className="text-lg font-semibold wrap-anywhere">{task.title}</p>
              <p>
                {task.priority} priority, {task.vendorProfileId?.businessName ?? 'you'}
              </p>
              <p className={task.isOverdue ? 'font-bold text-burgundy' : ''}>
                {task.isOverdue ? 'Overdue, was due' : 'Due'} {shortDate(task.dueDate)}
              </p>
              {task.description && <p className="wrap-anywhere">{task.description}</p>}
            </div>
            {canChange ? (
              <div className="flex items-center gap-5">
                <select
                  aria-label={`Status of ${task.title}`}
                  value={task.status}
                  onChange={(changeEvent) => run(() => api.patch(`/tasks/${task._id}`, { status: changeEvent.target.value }))}
                  className="h-11 rounded-sm border border-burgundy bg-ivory px-3"
                >
                  {statuses.map((status) => <option key={status}>{status}</option>)}
                </select>
                <button onClick={() => handleDelete(task)} className="cursor-pointer font-semibold text-burgundy underline">
                  Delete
                </button>
              </div>
            ) : (
              <p className="font-semibold">{task.status}</p>
            )}
          </li>
        ))}
      </ul>

      {canChange && (
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4 bg-alabaster p-6 sm:grid-cols-2">
          <h3 className="text-lg font-semibold sm:col-span-2">Add a task</h3>
          <FormField id="title" label="What needs to be done?" />
          <FormField id="dueDate" label="Due date" type="date" />
          <SelectField id="priority" label="Priority" options={['High', 'Medium', 'Low']} placeholder="Choose one" required />
          <SelectField id="vendorProfileId" label="Who does it?" options={bookedVendors} placeholder="You" />
          <div className="sm:col-span-2">
            <FormField id="description" label="Notes (optional)" required={false} />
          </div>
          <button className="button justify-self-start">Add task</button>
        </form>
      )}
    </section>
  )
}