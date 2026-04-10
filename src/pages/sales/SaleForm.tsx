import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'

export type SaleCustomerOption = {
  id: string
  name: string
}

export type SaleItemOption = {
  id: string
  name: string
  amountPerItem: number
  quantity: number
}

export type SaleFormValues = {
  customerId: string
  itemId: string
  quantity: string
}

type SaleFormProps = {
  customers: SaleCustomerOption[]
  items: SaleItemOption[]
  submitLabel?: string
  onSubmit: (values: {
    customerId: string
    customerName: string
    itemId: string
    itemName: string
    quantity: number
    amountPerItem: number
    totalAmount: number
  }) => Promise<void> | void
}

const getInputValue = (formData: FormData, key: keyof SaleFormValues): string => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function SaleForm({ customers, items, submitLabel = 'Process Sale', onSubmit }: SaleFormProps) {
  const [customerId, setCustomerId] = useState('')
  const [itemId, setItemId] = useState('')
  const [quantity, setQuantity] = useState('')

  const selectedItem = useMemo(
    () => items.find((item) => item.id === itemId) ?? null,
    [itemId, items],
  )
  const selectedCustomer = useMemo(
    () => customers.find((customer) => customer.id === customerId) ?? null,
    [customerId, customers],
  )

  const quantityNumber = Number(quantity || 0)
  const amountPerItem = selectedItem?.amountPerItem ?? 0
  const availableQuantity = selectedItem?.quantity ?? 0
  const effectiveQuantity = selectedItem ? Math.min(quantityNumber, selectedItem.quantity) : quantityNumber
  const totalAmount = effectiveQuantity * amountPerItem

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const selectedCustomerId = getInputValue(formData, 'customerId')
    const selectedItemId = getInputValue(formData, 'itemId')
    const quantityValue = Number(getInputValue(formData, 'quantity'))

    const customer = customers.find((entry) => entry.id === selectedCustomerId)
    const item = items.find((entry) => entry.id === selectedItemId)

    if (!customer || !item || !quantityValue || quantityValue > item.quantity) {
      return
    }

    await onSubmit({
      customerId: customer.id,
      customerName: customer.name,
      itemId: item.id,
      itemName: item.name,
      quantity: quantityValue,
      amountPerItem: item.amountPerItem,
      totalAmount: quantityValue * item.amountPerItem,
    })

    event.currentTarget.reset()
    setCustomerId('')
    setItemId('')
    setQuantity('')
  }

  return (
    <form className="feature-form" onSubmit={handleSubmit}>
      <label>
        Customer
        <select value={customerId} onChange={(event) => setCustomerId(event.target.value)} name="customerId">
          <option value="" disabled>
            Select customer
          </option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Item
        <select value={itemId} onChange={(event) => setItemId(event.target.value)} name="itemId">
          <option value="" disabled>
            Select stock item
          </option>
          {items.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Quantity
        <input
          name="quantity"
          type="number"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          placeholder="2"
          min="1"
          max={availableQuantity || undefined}
        />
      </label>

      <div className="sale-summary">
        <div>
          <span>Available Quantity</span>
          <strong>{availableQuantity || 0}</strong>
        </div>
        <div>
          <span>Amount / Item</span>
          <strong>Rs. {amountPerItem || 0}</strong>
        </div>
        <div>
          <span>Total Amount</span>
          <strong>Rs. {totalAmount || 0}</strong>
        </div>
      </div>

      {selectedItem && quantityNumber > availableQuantity ? (
        <p className="sale-error">Quantity cannot exceed available stock.</p>
      ) : null}

      {selectedCustomer ? (
        <p className="sale-hint">Customer: {selectedCustomer.name}</p>
      ) : null}

      {selectedItem ? (
        <p className="sale-hint">
          Item: {selectedItem.name} | Available: {selectedItem.quantity} | Rate: Rs. {selectedItem.amountPerItem}
        </p>
      ) : null}

      <button className="primary-btn" type="submit">
        {submitLabel}
      </button>
    </form>
  )
}

export default SaleForm
