import type { FormEvent } from 'react'

export type CustomerFormValues = {
  customerName: string
  phone: string
  address: string
}

type CustomerFormProps = {
  mode: 'add' | 'edit'
  initialValues?: CustomerFormValues
  onSubmit: (values: CustomerFormValues) => Promise<void> | void
  onCancel?: () => void
}

const getInputValue = (
  formData: FormData,
  key: keyof CustomerFormValues,
): string => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function CustomerForm({ mode, initialValues, onSubmit, onCancel }: CustomerFormProps) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const values: CustomerFormValues = {
      customerName: getInputValue(formData, 'customerName'),
      phone: getInputValue(formData, 'phone'),
      address: getInputValue(formData, 'address'),
    }

    if (!values.customerName || !values.phone || !values.address) {
      return
    }

    await onSubmit(values)

    if (mode === 'add') {
      event.currentTarget.reset()
    }
  }

  return (
    <form className="feature-form" onSubmit={handleSubmit}>
      <label>
        Customer Name
        <input
          name="customerName"
          defaultValue={initialValues?.customerName ?? ''}
          placeholder="Mubashir Malik"
        />
      </label>
      <label>
        Phone Number
        <input
          name="phone"
          defaultValue={initialValues?.phone ?? ''}
          placeholder="0300-1234567"
        />
      </label>
      <label>
        Address
        <input
          name="address"
          defaultValue={initialValues?.address ?? ''}
          placeholder="Street, Area, City"
        />
      </label>

      <button className="primary-btn" type="submit">
        {mode === 'edit' ? 'Update Customer' : 'Save Customer'}
      </button>
      {mode === 'edit' && onCancel ? (
        <button className="secondary-btn" type="button" onClick={onCancel}>
          Cancel Edit
        </button>
      ) : null}
    </form>
  )
}

export default CustomerForm
