import PageTemplate from '../shared/PageTemplate'

function PurchaseReportsPage() {
  return (
    <PageTemplate
      title="Purchase Reports"
      description="Generate and print purchase reports."
      actionLabel="Generate Purchase Report"
      mode="report"
      fields={[
        { name: 'fromDate', label: 'From Date', placeholder: '', type: 'date' },
        { name: 'toDate', label: 'To Date', placeholder: '', type: 'date' },
      ]}
      reportLines={[
        'Vendor wise purchase report',
        'Item wise purchase report',
        'Monthly purchase summary',
      ]}
    />
  )
}

export default PurchaseReportsPage
