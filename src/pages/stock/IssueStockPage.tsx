import PageTemplate from '../shared/PageTemplate'

function IssueStockPage() {
  return (
    <PageTemplate
      title="Issue Stock"
      description="Issue inventory for a job or service call."
      actionLabel="Issue Item"
      fields={[
        { name: 'itemCode', label: 'Item Code', placeholder: 'STK-1001' },
        { name: 'quantity', label: 'Issue Quantity', placeholder: '2', type: 'number' },
        { name: 'issuedTo', label: 'Issued To', placeholder: 'Worker or Site Name' },
        { name: 'date', label: 'Issue Date', placeholder: '', type: 'date' },
      ]}
    />
  )
}

export default IssueStockPage
