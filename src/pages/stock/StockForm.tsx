import type { FormEvent } from 'react'

export type StockFormValues = {
  itemName: string
  brandCompany: string
  unitLength: string
  purchaseAmount: string
  saleAmount: string
  quantity: string
}

type StockFormProps = {
  mode: 'add' | 'edit'
  initialValues?: StockFormValues
  onSubmit: (values: StockFormValues) => Promise<void> | void
  onCancel?: () => void
}

const getInputValue = (
  formData: FormData,
  key: keyof StockFormValues,
): string => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function StockForm({ mode, initialValues, onSubmit, onCancel }: StockFormProps) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const values: StockFormValues = {
      itemName: getInputValue(formData, 'itemName'),
      brandCompany: getInputValue(formData, 'brandCompany'),
      unitLength: getInputValue(formData, 'unitLength'),
      purchaseAmount: getInputValue(formData, 'purchaseAmount'),
      saleAmount: getInputValue(formData, 'saleAmount'),
      quantity: getInputValue(formData, 'quantity'),
    }

    if (
      !values.itemName ||
      !values.brandCompany ||
      !values.unitLength ||
      !values.purchaseAmount ||
      !values.saleAmount ||
      !values.quantity
    ) {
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
        Item Name
        <input
          name="itemName"
          defaultValue={initialValues?.itemName ?? ''}
          placeholder="PVC Pipe 1 inch"
        />
      </label>
      <label>
        Brand / Company
        <input
          name="brandCompany"
          defaultValue={initialValues?.brandCompany ?? ''}
          placeholder="TurkPlast, Klass etc"
        />
      </label>
      <label>
        Unit / Length
        <input
          name="unitLength"
          defaultValue={initialValues?.unitLength ?? ''}
          placeholder="10 feet, 20 meter, 1 roll"
        />
      </label>
      <label>
        Purchase Amount / Item
        <input
          name="purchaseAmount"
          type="number"
          defaultValue={initialValues?.purchaseAmount ?? ''}
          placeholder="250"
        />
      </label>
      <label>
        Sale Amount / Item
        <input
          name="saleAmount"
          type="number"
          defaultValue={initialValues?.saleAmount ?? ''}
          placeholder="300"
        />
      </label>
      <label>
        Opening Quantity
        <input
          name="quantity"
          type="number"
          defaultValue={initialValues?.quantity ?? ''}
          placeholder="50"
        />
      </label>

      <button className="primary-btn" type="submit">
        {mode === 'edit' ? 'Update Stock' : 'Save Stock'}
      </button>
      {mode === 'edit' && onCancel ? (
        <button className="secondary-btn" type="button" onClick={onCancel}>
          Cancel Edit
        </button>
      ) : null}
    </form>
  )
}

export default StockForm
