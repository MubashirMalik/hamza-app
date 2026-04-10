import PageTemplate from '../shared/PageTemplate'

function NewInvoicePage() {
  return (
    <PageTemplate
      title="New Invoice"
      description="Create a new invoice for service or item sale."
      actionLabel="Create Invoice"
      fields={[
        { name: 'invoiceNo', label: 'Invoice Number', placeholder: 'INV-3001' },
        { name: 'customer', label: 'Customer', placeholder: 'Customer name / ID' },
        { name: 'date', label: 'Invoice Date', placeholder: '', type: 'date' },
        { name: 'amount', label: 'Total Amount', placeholder: '8000', type: 'number' },
      ]}
    />
  )
}

export default NewInvoicePage
