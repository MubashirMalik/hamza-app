import PageTemplate from '../shared/PageTemplate'

function SaleReportsPage() {
  return (
    <PageTemplate
      title="Sale Reports"
      description="Generate and print sales reports."
      actionLabel="Generate Sale Report"
      mode="report"
      fields={[
        { name: 'fromDate', label: 'From Date', placeholder: '', type: 'date' },
        { name: 'toDate', label: 'To Date', placeholder: '', type: 'date' },
      ]}
      reportLines={[
        'Daily sale summary',
        'Customer wise sale report',
        'Item wise sale report',
      ]}
    />
  )
}

export default SaleReportsPage
