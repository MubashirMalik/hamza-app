import PageTemplate from '../shared/PageTemplate'

function RemoveCustomerPage() {
  return (
    <PageTemplate
      title="Remove Customer"
      description="Remove a customer from active records."
      actionLabel="Remove Customer"
      mode="danger"
      fields={[
        { name: 'customerId', label: 'Customer ID', placeholder: 'CUS-1021' },
        { name: 'reason', label: 'Reason', placeholder: 'Inactive / Duplicate' },
      ]}
    />
  )
}

export default RemoveCustomerPage
