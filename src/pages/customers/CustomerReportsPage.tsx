import PageTemplate from '../shared/PageTemplate'

function CustomerReportsPage() {
  return (
    <PageTemplate
      title="Customer Reports"
      description="Generate customer list and due amount reports."
      actionLabel="Generate Customer Report"
      mode="report"
      fields={[
        { name: 'fromDate', label: 'From Date', placeholder: '', type: 'date' },
        { name: 'toDate', label: 'To Date', placeholder: '', type: 'date' },
      ]}
      reportLines={[
        'Customer ledger summary',
        'Pending dues report',
        'New customers report',
      ]}
    />
  )
}

export default CustomerReportsPage
