import PageTemplate from '../shared/PageTemplate'

function TransferStockPage() {
  return (
    <PageTemplate
      title="Stock Transfer"
      description="Transfer stock between stores or job locations."
      actionLabel="Transfer Stock"
      fields={[
        { name: 'itemCode', label: 'Item Code', placeholder: 'STK-1001' },
        { name: 'quantity', label: 'Transfer Quantity', placeholder: '10', type: 'number' },
        { name: 'fromStore', label: 'From Store', placeholder: 'Main Store' },
        { name: 'toStore', label: 'To Store', placeholder: 'Site Store' },
      ]}
    />
  )
}

export default TransferStockPage
