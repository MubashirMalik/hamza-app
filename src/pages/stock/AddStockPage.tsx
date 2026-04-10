import { useState } from 'react'
import { saveEntry } from '../../lib/indexedDb'
import StockForm from './StockForm'

function AddStockPage() {
  const [saveMessage, setSaveMessage] = useState('')

  const handleSave = async (values: {
    itemName: string
    brandCompany: string
    unitLength: string
    purchaseAmount: string
    saleAmount: string
    quantity: string
  }) => {
    const entry = await saveEntry('stock', {
      pageTitle: 'Add Stock',
      actionLabel: 'Save Stock',
      payload: {
        ...values,
        amountPerItem: values.saleAmount,
      },
    })
    setSaveMessage(`Saved offline at ${new Date(entry.createdAt).toLocaleTimeString()}`)
  }

  return (
    <section className="card feature-screen">
      <h2>Add Stock</h2>
      <p className="screen-description">Create a new stock item with brand/company and unit length.</p>
      <StockForm mode="add" onSubmit={handleSave} />
      {saveMessage ? <p className="save-message">{saveMessage}</p> : null}
    </section>
  )
}

export default AddStockPage
