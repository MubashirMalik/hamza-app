import PageTemplate from '../shared/PageTemplate'

function OldInvoiceDetailsPage() {
  return (
    <PageTemplate
      title="Old Invoice Details"
      description="Search and review older invoice records."
      actionLabel="Find Invoice"
      fields={[
        { name: 'invoiceNo', label: 'Invoice Number', placeholder: 'INV-3001' },
        { name: 'fromDate', label: 'From Date', placeholder: '', type: 'date' },
        { name: 'toDate', label: 'To Date', placeholder: '', type: 'date' },
      ]}
      reportLines={[
        'Invoice INV-3001 | Customer CUS-1021 | Paid',
        'Invoice INV-3002 | Customer CUS-1022 | Pending',
      ]}
    />
  )
}

export default OldInvoiceDetailsPage
