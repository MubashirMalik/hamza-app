import { useEffect, useState } from 'react'
import {
  deleteEntry,
  readAllEntries,
  updateEntry,
  type StoredEntry,
} from '../../lib/indexedDb'
import WorkerForm from './WorkerForm'

const getPayloadText = (entry: StoredEntry, key: string) => {
  const value = entry.payload[key]
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }
  return ''
}

function ViewWorkersPage() {
  const [workers, setWorkers] = useState<StoredEntry[]>([])
  const [editingEntry, setEditingEntry] = useState<StoredEntry | null>(null)

  const loadWorkers = async () => {
    const entries = await readAllEntries('workers')
    setWorkers(entries)
  }

  useEffect(() => {
    let isMounted = true

    readAllEntries('workers')
      .then((entries) => {
        if (isMounted) {
          setWorkers(entries)
        }
      })
      .catch(() => {
        if (isMounted) {
          setWorkers([])
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleDelete = async (entry: StoredEntry) => {
    const workerName = getPayloadText(entry, 'workerName') || 'this worker'
    const confirmed = window.confirm(`Delete ${workerName}?`)
    if (!confirmed) {
      return
    }

    await deleteEntry('workers', entry.id)
    await loadWorkers()
  }

  const handleEditSave = async (values: {
    workerName: string
    phone: string
    role: string
  }) => {
    if (!editingEntry) {
      return
    }

    await updateEntry('workers', editingEntry.id, values)
    setEditingEntry(null)
    await loadWorkers()
  }

  return (
    <section className="card feature-screen">
      <h2>View Workers</h2>
      <p className="screen-description">All workers with quick edit and remove actions.</p>

      {editingEntry ? (
        <div className="modal-backdrop" onClick={() => setEditingEntry(null)}>
          <div className="modal-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <h3>Edit Worker</h3>
              <button
                className="modal-close"
                type="button"
                onClick={() => setEditingEntry(null)}
                aria-label="Close edit worker"
              >
                x
              </button>
            </div>
            <WorkerForm
              mode="edit"
              initialValues={{
                workerName: getPayloadText(editingEntry, 'workerName'),
                phone: getPayloadText(editingEntry, 'phone'),
                role: getPayloadText(editingEntry, 'role'),
              }}
              onSubmit={handleEditSave}
              onCancel={() => setEditingEntry(null)}
            />
          </div>
        </div>
      ) : null}

      {workers.length === 0 ? (
        <p className="empty-state">No worker added yet.</p>
      ) : (
        <ul className="worker-list">
          {workers.map((entry) => (
            <li key={entry.id} className="worker-row">
              <div className="worker-data">
                <strong>{getPayloadText(entry, 'workerName') || 'Unnamed worker'}</strong>
                <span>Phone: {getPayloadText(entry, 'phone') || '-'}</span>
                <span>Role: {getPayloadText(entry, 'role') || '-'}</span>
              </div>
              <div className="worker-actions">
                <button
                  className="icon-btn edit"
                  type="button"
                  onClick={() => setEditingEntry(entry)}
                  aria-label="Edit worker"
                  title="Edit"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M12 20h9" />
                    <path d="m16.5 3.5 4 4L7 21H3v-4L16.5 3.5Z" />
                  </svg>
                </button>
                <button
                  className="icon-btn delete"
                  type="button"
                  onClick={() => handleDelete(entry)}
                  aria-label="Delete worker"
                  title="Delete"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 10v7" />
                    <path d="M14 10v7" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ViewWorkersPage
