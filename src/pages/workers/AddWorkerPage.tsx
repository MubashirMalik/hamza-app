import { useState } from 'react'
import { saveEntry } from '../../lib/indexedDb'
import WorkerForm from './WorkerForm'

function AddWorkerPage() {
  const [saveMessage, setSaveMessage] = useState('')

  const handleSave = async (values: {
    workerName: string
    phone: string
    role: string
  }) => {
    const entry = await saveEntry('workers', {
      pageTitle: 'Add Worker',
      actionLabel: 'Save Worker',
      payload: values,
    })
    setSaveMessage(`Saved offline at ${new Date(entry.createdAt).toLocaleTimeString()}`)
  }

  return (
    <section className="card feature-screen">
      <h2>Add Worker</h2>
      <p className="screen-description">Add a worker profile for attendance and wages.</p>
      <WorkerForm mode="add" onSubmit={handleSave} />
      {saveMessage ? <p className="save-message">{saveMessage}</p> : null}
    </section>
  )
}

export default AddWorkerPage
