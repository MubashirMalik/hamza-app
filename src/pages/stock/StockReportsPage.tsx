import PageTemplate from '../shared/PageTemplate'

function StockReportsPage() {
  return (
    <PageTemplate
      title="Stock Reports"
      description="Generate and print daily or monthly stock reports."
      actionLabel="Generate Report"
      mode="report"
      fields={[
        { name: 'fromDate', label: 'From Date', placeholder: '', type: 'date' },
        { name: 'toDate', label: 'To Date', placeholder: '', type: 'date' },
      ]}
      reportLines={[
        'Current stock summary',
        'Issued items report',
        'Transfer history report',
      ]}
    />
  )
}

export default StockReportsPage
