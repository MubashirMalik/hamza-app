import PageTemplate from '../shared/PageTemplate'

function CustomerDetailsPage() {
  return (
    <PageTemplate
      title="Customer Details"
      description="Search and open complete customer profile details."
      actionLabel="Find Customer"
      fields={[
        { name: 'search', label: 'Search', placeholder: 'Customer name, phone, or ID' },
      ]}
      reportLines={[
        'Recent customer: CUS-1021 | Mubashir Malik | 0300-1234567',
        'Recent customer: CUS-1022 | Malik Mubashir | 0302-4445556',
      ]}
    />
  )
}

export default CustomerDetailsPage
