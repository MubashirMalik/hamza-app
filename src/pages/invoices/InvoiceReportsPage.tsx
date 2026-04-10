import PageTemplate from '../shared/PageTemplate'

function InvoiceReportsPage() {
  return (
    <PageTemplate
      title="Invoice Reports"
      description="Generate invoice summary and print-friendly reports."
      actionLabel="Generate Invoice Report"
      mode="report"
      fields={[
        { name: 'fromDate', label: 'From Date', placeholder: '', type: 'date' },
        { name: 'toDate', label: 'To Date', placeholder: '', type: 'date' },
      ]}
      reportLines={[
        'Paid invoices summary',
        'Pending invoices summary',
        'Customer due statement',
      ]}
    />
  )
}

export default InvoiceReportsPage
