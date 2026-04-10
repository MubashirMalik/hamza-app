import { useEffect, useState } from 'react'
import {
  deleteEntry,
  readAllEntries,
  updateEntry,
  type StoredEntry,
} from '../../lib/indexedDb'
import StockForm from './StockForm'

const getPayloadText = (entry: StoredEntry, key: string) => {
  const value = entry.payload[key]
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }
  return ''
}

function ViewStocksPage() {
  const [stocks, setStocks] = useState<StoredEntry[]>([])
  const [editingEntry, setEditingEntry] = useState<StoredEntry | null>(null)

  const loadStocks = async () => {
    const entries = await readAllEntries('stock')
    setStocks(entries)
  }

  useEffect(() => {
    let isMounted = true

    readAllEntries('stock')
      .then((entries) => {
        if (isMounted) {
          setStocks(entries)
        }
      })
      .catch(() => {
        if (isMounted) {
          setStocks([])
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleDelete = async (entry: StoredEntry) => {
    const itemName = getPayloadText(entry, 'itemName') || 'this stock'
    const confirmed = window.confirm(`Delete ${itemName}?`)
    if (!confirmed) {
      return
    }
    await deleteEntry('stock', entry.id)
    await loadStocks()
  }

  const handleEditSave = async (values: {
    itemName: string
    brandCompany: string
    unitLength: string
    purchaseAmount: string
    saleAmount: string
    quantity: string
  }) => {
    if (!editingEntry) {
      return
    }

    await updateEntry('stock', editingEntry.id, {
      ...values,
      amountPerItem: values.saleAmount,
    })
    setEditingEntry(null)
    await loadStocks()
  }

  return (
    <section className="card feature-screen">
      <h2>View Stocks</h2>
      <p className="screen-description">All stocks with quick edit and delete actions.</p>

      {editingEntry ? (
        <div className="modal-backdrop" onClick={() => setEditingEntry(null)}>
          <div className="modal-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <h3>Edit Stock</h3>
              <button
                className="modal-close"
                type="button"
                onClick={() => setEditingEntry(null)}
                aria-label="Close edit stock"
              >
                x
              </button>
            </div>
            <StockForm
              mode="edit"
              initialValues={{
                itemName: getPayloadText(editingEntry, 'itemName'),
                brandCompany: getPayloadText(editingEntry, 'brandCompany'),
                unitLength: getPayloadText(editingEntry, 'unitLength'),
                purchaseAmount:
                  getPayloadText(editingEntry, 'purchaseAmount') || getPayloadText(editingEntry, 'amountPerItem'),
                saleAmount:
                  getPayloadText(editingEntry, 'saleAmount') || getPayloadText(editingEntry, 'amountPerItem'),
                quantity: getPayloadText(editingEntry, 'quantity'),
              }}
              onSubmit={handleEditSave}
              onCancel={() => setEditingEntry(null)}
            />
          </div>
        </div>
      ) : null}

      {stocks.length === 0 ? (
        <p className="empty-state">No stock added yet.</p>
      ) : (
        <ul className="stock-list">
          {stocks.map((entry) => (
            <li key={entry.id} className="stock-row">
              <div className="stock-data">
                <strong>{getPayloadText(entry, 'itemName') || 'Unnamed item'}</strong>
                <span>Brand: {getPayloadText(entry, 'brandCompany') || '-'}</span>
                <span>
                  Purchase: Rs. {getPayloadText(entry, 'purchaseAmount') || getPayloadText(entry, 'amountPerItem') || '-'}</span>
                <span>
                  Sale: Rs. {getPayloadText(entry, 'saleAmount') || getPayloadText(entry, 'amountPerItem') || '-'}</span>
                <span>
                  Qty: {getPayloadText(entry, 'quantity') || '-'} {getPayloadText(entry, 'unitLength') || ''}
                </span>
              </div>
              <div className="stock-actions">
                <button
                  className="icon-btn edit"
                  type="button"
                  onClick={() => setEditingEntry(entry)}
                  aria-label="Edit stock"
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
                  aria-label="Delete stock"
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

export default ViewStocksPage
