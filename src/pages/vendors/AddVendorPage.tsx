import { useState } from 'react'
import { saveEntry } from '../../lib/indexedDb'
import VendorForm from './VendorForm'

function AddVendorPage() {
  const [saveMessage, setSaveMessage] = useState('')

  const handleSave = async (values: {
    vendorName: string
    phone: string
    address: string
  }) => {
    const entry = await saveEntry('vendors', {
      pageTitle: 'Add Vendor',
      actionLabel: 'Save Vendor',
      payload: values,
    })
    setSaveMessage(`Saved offline at ${new Date(entry.createdAt).toLocaleTimeString()}`)
  }

  return (
    <section className="card feature-screen">
      <h2>Add Vendor</h2>
      <p className="screen-description">Create a vendor account for supply and inventory management.</p>
      <VendorForm mode="add" onSubmit={handleSave} />
      {saveMessage ? <p className="save-message">{saveMessage}</p> : null}
    </section>
  )
}

export default AddVendorPage
