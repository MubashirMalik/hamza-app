import { useEffect, useState } from 'react'
import {
  deleteEntry,
  readAllEntries,
  updateEntry,
  type StoredEntry,
} from '../../lib/indexedDb'
import VendorForm from './VendorForm'

const getPayloadText = (entry: StoredEntry, key: string) => {
  const value = entry.payload[key]
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }
  return ''
}

function ViewVendorsPage() {
  const [vendors, setVendors] = useState<StoredEntry[]>([])
  const [editingEntry, setEditingEntry] = useState<StoredEntry | null>(null)

  const loadVendors = async () => {
    const entries = await readAllEntries('vendors')
    setVendors(entries)
  }

  useEffect(() => {
    let isMounted = true

    readAllEntries('vendors')
      .then((entries) => {
        if (isMounted) {
          setVendors(entries)
        }
      })
      .catch(() => {
        if (isMounted) {
          setVendors([])
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleDelete = async (entry: StoredEntry) => {
    const vendorName = getPayloadText(entry, 'vendorName') || 'this vendor'
    const confirmed = window.confirm(`Delete ${vendorName}?`)
    if (!confirmed) {
      return
    }
    await deleteEntry('vendors', entry.id)
    await loadVendors()
  }

  const handleEditSave = async (values: {
    vendorName: string
    phone: string
    address: string
  }) => {
    if (!editingEntry) {
      return
    }

    await updateEntry('vendors', editingEntry.id, values)
    setEditingEntry(null)
    await loadVendors()
  }

  return (
    <section className="card feature-screen">
      <h2>View Vendors</h2>
      <p className="screen-description">All vendors with quick edit and remove actions.</p>

      {editingEntry ? (
        <div className="modal-backdrop" onClick={() => setEditingEntry(null)}>
          <div className="modal-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <h3>Edit Vendor</h3>
              <button
                className="modal-close"
                type="button"
                onClick={() => setEditingEntry(null)}
                aria-label="Close edit vendor"
              >
                x
              </button>
            </div>
            <VendorForm
              mode="edit"
              initialValues={{
                vendorName: getPayloadText(editingEntry, 'vendorName'),
                phone: getPayloadText(editingEntry, 'phone'),
                address: getPayloadText(editingEntry, 'address'),
              }}
              onSubmit={handleEditSave}
              onCancel={() => setEditingEntry(null)}
            />
          </div>
        </div>
      ) : null}

      {vendors.length > 0 ? (
        <div className="entries-list">
          {vendors.map((entry) => (
            <div key={entry.id} className="entry-item">
              <div className="entry-info">
                <h3>{getPayloadText(entry, 'vendorName')}</h3>
                <p>
                  <strong>Phone:</strong> {getPayloadText(entry, 'phone')}
                </p>
                <p>
                  <strong>Address:</strong> {getPayloadText(entry, 'address')}
                </p>
              </div>
              <div className="entry-actions">
                <button
                  className="secondary-btn"
                  type="button"
                  onClick={() => setEditingEntry(entry)}
                  title="Edit vendor"
                >
                  ✏️ Edit
                </button>
                <button
                  className="danger-btn"
                  type="button"
                  onClick={() => handleDelete(entry)}
                  title="Delete vendor"
                >
                  🗑️ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-data-message">No vendors found. Add one to get started.</p>
      )}
    </section>
  )
}

export default ViewVendorsPage
