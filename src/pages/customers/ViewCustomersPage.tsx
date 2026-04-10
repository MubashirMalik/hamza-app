import { useEffect, useState } from 'react'
import {
  deleteEntry,
  readAllEntries,
  updateEntry,
  type StoredEntry,
} from '../../lib/indexedDb'
import CustomerForm from './CustomerForm'

const getPayloadText = (entry: StoredEntry, key: string) => {
  const value = entry.payload[key]
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }
  return ''
}

function ViewCustomersPage() {
  const [customers, setCustomers] = useState<StoredEntry[]>([])
  const [editingEntry, setEditingEntry] = useState<StoredEntry | null>(null)

  const loadCustomers = async () => {
    const entries = await readAllEntries('customers')
    setCustomers(entries)
  }

  useEffect(() => {
    let isMounted = true

    readAllEntries('customers')
      .then((entries) => {
        if (isMounted) {
          setCustomers(entries)
        }
      })
      .catch(() => {
        if (isMounted) {
          setCustomers([])
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleDelete = async (entry: StoredEntry) => {
    const customerName = getPayloadText(entry, 'customerName') || 'this customer'
    const confirmed = window.confirm(`Delete ${customerName}?`)
    if (!confirmed) {
      return
    }
    await deleteEntry('customers', entry.id)
    await loadCustomers()
  }

  const handleEditSave = async (values: {
    customerName: string
    phone: string
    address: string
  }) => {
    if (!editingEntry) {
      return
    }

    await updateEntry('customers', editingEntry.id, values)
    setEditingEntry(null)
    await loadCustomers()
  }

  return (
    <section className="card feature-screen">
      <h2>View Customers</h2>
      <p className="screen-description">All customers with quick edit and remove actions.</p>

      {editingEntry ? (
        <div className="modal-backdrop" onClick={() => setEditingEntry(null)}>
          <div className="modal-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <h3>Edit Customer</h3>
              <button
                className="modal-close"
                type="button"
                onClick={() => setEditingEntry(null)}
                aria-label="Close edit customer"
              >
                x
              </button>
            </div>
            <CustomerForm
              mode="edit"
              initialValues={{
                customerName: getPayloadText(editingEntry, 'customerName'),
                phone: getPayloadText(editingEntry, 'phone'),
                address: getPayloadText(editingEntry, 'address'),
              }}
              onSubmit={handleEditSave}
              onCancel={() => setEditingEntry(null)}
            />
          </div>
        </div>
      ) : null}

      {customers.length === 0 ? (
        <p className="empty-state">No customer added yet.</p>
      ) : (
        <ul className="customer-list">
          {customers.map((entry) => (
            <li key={entry.id} className="customer-row">
              <div className="customer-data">
                <strong>{getPayloadText(entry, 'customerName') || 'Unnamed customer'}</strong>
                <span>Phone: {getPayloadText(entry, 'phone') || '-'}</span>
                <span>Address: {getPayloadText(entry, 'address') || '-'}</span>
              </div>
              <div className="customer-actions">
                <button
                  className="icon-btn edit"
                  type="button"
                  onClick={() => setEditingEntry(entry)}
                  aria-label="Edit customer"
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
                  aria-label="Delete customer"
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

export default ViewCustomersPage
