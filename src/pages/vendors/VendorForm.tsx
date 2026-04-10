import type { FormEvent } from 'react'

export type VendorFormValues = {
  vendorName: string
  phone: string
  address: string
}

type VendorFormProps = {
  mode: 'add' | 'edit'
  initialValues?: VendorFormValues
  onSubmit: (values: VendorFormValues) => Promise<void> | void
  onCancel?: () => void
}

const getInputValue = (
  formData: FormData,
  key: keyof VendorFormValues,
): string => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function VendorForm({ mode, initialValues, onSubmit, onCancel }: VendorFormProps) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const values: VendorFormValues = {
      vendorName: getInputValue(formData, 'vendorName'),
      phone: getInputValue(formData, 'phone'),
      address: getInputValue(formData, 'address'),
    }

    if (!values.vendorName || !values.phone || !values.address) {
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
        Vendor Name
        <input
          name="vendorName"
          defaultValue={initialValues?.vendorName ?? ''}
          placeholder="Supplier Name"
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
        {mode === 'edit' ? 'Update Vendor' : 'Save Vendor'}
      </button>
      {mode === 'edit' && onCancel ? (
        <button className="secondary-btn" type="button" onClick={onCancel}>
          Cancel Edit
        </button>
      ) : null}
    </form>
  )
}

export default VendorForm
