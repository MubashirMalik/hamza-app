import PageTemplate from '../shared/PageTemplate'

function DeleteStockPage() {
  return (
    <PageTemplate
      title="Delete Stock"
      description="Remove a stock item from inventory records."
      actionLabel="Delete Item"
      mode="danger"
      fields={[
        { name: 'itemCode', label: 'Item Code', placeholder: 'STK-1001' },
        { name: 'reason', label: 'Reason', placeholder: 'Duplicate entry / Wrong item' },
      ]}
    />
  )
}

export default DeleteStockPage
