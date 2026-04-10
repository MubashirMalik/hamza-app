import { useState } from 'react'
import { saveEntry } from '../../lib/indexedDb'
import CustomerForm from './CustomerForm'

function AddCustomerPage() {
  const [saveMessage, setSaveMessage] = useState('')

  const handleSave = async (values: {
    customerName: string
    phone: string
    address: string
  }) => {
    const entry = await saveEntry('customers', {
      pageTitle: 'Add Customer',
      actionLabel: 'Save Customer',
      payload: values,
    })
    setSaveMessage(`Saved offline at ${new Date(entry.createdAt).toLocaleTimeString()}`)
  }

  return (
    <section className="card feature-screen">
      <h2>Add Customer</h2>
      <p className="screen-description">Create a customer account for billing and service history.</p>
      <CustomerForm mode="add" onSubmit={handleSave} />
      {saveMessage ? <p className="save-message">{saveMessage}</p> : null}
    </section>
  )
}

export default AddCustomerPage
