import PageTemplate from '../shared/PageTemplate'

function EditCustomerPage() {
  return (
    <PageTemplate
      title="Edit Customer"
      description="Update customer information and contact details."
      actionLabel="Update Customer"
      fields={[
        { name: 'customerId', label: 'Customer ID', placeholder: 'CUS-1021' },
        { name: 'customerName', label: 'Customer Name', placeholder: 'Updated name' },
        { name: 'phone', label: 'Phone Number', placeholder: '03xx-xxxxxxx' },
      ]}
    />
  )
}

export default EditCustomerPage
