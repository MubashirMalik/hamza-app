import PageTemplate from '../shared/PageTemplate'

function EditStockPage() {
  return (
    <PageTemplate
      title="Edit Stock"
      description="Update item name, unit, and available stock information."
      actionLabel="Update Item"
      fields={[
        { name: 'itemCode', label: 'Item Code', placeholder: 'Search by item code' },
        { name: 'itemName', label: 'Item Name', placeholder: 'Updated item name' },
        { name: 'unit', label: 'Unit', placeholder: 'Piece / Meter / Box' },
        { name: 'quantity', label: 'Current Quantity', placeholder: '45', type: 'number' },
      ]}
    />
  )
}

export default EditStockPage
