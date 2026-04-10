import type { FormEvent } from 'react'

export type WorkerFormValues = {
  workerName: string
  phone: string
  role: string
}

type WorkerFormProps = {
  mode: 'add' | 'edit'
  initialValues?: WorkerFormValues
  onSubmit: (values: WorkerFormValues) => Promise<void> | void
  onCancel?: () => void
}

const getInputValue = (formData: FormData, key: keyof WorkerFormValues): string => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

const roleOptions = [
  'Electrician',
  'Plumber',
  'Helper',
  'Labour',
  'Transporter',
  'Supervisor',
]

function WorkerForm({ mode, initialValues, onSubmit, onCancel }: WorkerFormProps) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const values: WorkerFormValues = {
      workerName: getInputValue(formData, 'workerName'),
      phone: getInputValue(formData, 'phone'),
      role: getInputValue(formData, 'role'),
    }

    if (!values.workerName || !values.phone || !values.role) {
      return
    }

    await onSubmit(values)

    if (mode === 'add') {
      event.currentTarget.reset()
    }
  }

  return (
    <form className="feature-form" onSubmit={handleSubmit}>
      <label>
        Worker Name
        <input
          name="workerName"
          defaultValue={initialValues?.workerName ?? ''}
          placeholder="Mubashir Malik"
        />
      </label>
      <label>
        Phone
        <input
          name="phone"
          defaultValue={initialValues?.phone ?? ''}
          placeholder="03xx-xxxxxxx"
        />
      </label>
      <label>
        Role
        <select
          name="role"
          defaultValue={initialValues?.role ?? ''}
        >
          <option value="" disabled>
            Select role
          </option>
          {roleOptions.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </label>

      <button className="primary-btn" type="submit">
        {mode === 'edit' ? 'Update Worker' : 'Save Worker'}
      </button>
      {mode === 'edit' && onCancel ? (
        <button className="secondary-btn" type="button" onClick={onCancel}>
          Cancel Edit
        </button>
      ) : null}
    </form>
  )
}

export default WorkerForm
