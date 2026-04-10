import PageTemplate from '../shared/PageTemplate'

function StockDetailsPage() {
  return (
    <PageTemplate
      title="Stock Details"
      description="View batch, item, and current quantity details."
      actionLabel="Search Item"
      fields={[
        { name: 'search', label: 'Search Item', placeholder: 'Item name or code' },
      ]}
      reportLines={[
        'Example: STK-1001 | PVC Pipe 1 inch | Qty 44 | Main Store',
        'Example: STK-1021 | Elbow 90 degree | Qty 120 | Main Store',
      ]}
    />
  )
}

export default StockDetailsPage
