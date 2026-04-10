import { useEffect, useMemo, useState } from 'react'
import { saveEntry, readAllEntries, updateEntry, type StoredEntry } from '../../lib/indexedDb'
import SaleForm, { type SaleCustomerOption, type SaleItemOption } from './SaleForm'

const getPayloadText = (entry: StoredEntry, key: string) => {
  const value = entry.payload[key]
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }
  return ''
}

const toNumber = (value: string) => Number(value || 0)

function SaleItemsPage() {
  const [stockEntries, setStockEntries] = useState<StoredEntry[]>([])
  const [customers, setCustomers] = useState<SaleCustomerOption[]>([])
  const [items, setItems] = useState<SaleItemOption[]>([])
  const [saveMessage, setSaveMessage] = useState('')

  const loadSaleOptions = async () => {
    const [customerEntries, stockEntries] = await Promise.all([
      readAllEntries('customers'),
      readAllEntries('stock'),
    ])

    setCustomers(
      customerEntries.map((entry) => ({
        id: entry.id,
        name: getPayloadText(entry, 'customerName') || 'Unnamed customer',
      })),
    )

    setStockEntries(stockEntries)
    setItems(
      stockEntries.map((entry) => ({
        id: entry.id,
        name: getPayloadText(entry, 'itemName') || 'Unnamed item',
        amountPerItem: toNumber(
          getPayloadText(entry, 'saleAmount') || getPayloadText(entry, 'amountPerItem'),
        ),
        quantity: toNumber(getPayloadText(entry, 'quantity')),
      })),
    )
  }

  useEffect(() => {
    let isMounted = true

    loadSaleOptions()
      .then(() => {
        if (!isMounted) {
          return
        }
      })
      .catch(() => {
        if (isMounted) {
          setCustomers([])
          setItems([])
          setStockEntries([])
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  const hasData = useMemo(() => customers.length > 0 && items.length > 0, [customers, items])

  const handleSubmit = async (values: {
    customerId: string
    customerName: string
    itemId: string
    itemName: string
    quantity: number
    amountPerItem: number
    totalAmount: number
  }) => {
    const currentStockEntry = stockEntries.find((entry) => entry.id === values.itemId)

    await saveEntry('sales', {
      pageTitle: 'Sale',
      actionLabel: 'Process Sale',
      payload: {
        ...values,
        saleType: 'sale',
      },
    })

    if (currentStockEntry) {
      const currentQuantity = toNumber(getPayloadText(currentStockEntry, 'quantity'))
      const nextQuantity = currentQuantity - values.quantity

      await updateEntry('stock', currentStockEntry.id, {
        ...currentStockEntry.payload,
        quantity: String(nextQuantity < 0 ? 0 : nextQuantity),
      })
    }

    await loadSaleOptions()
    setSaveMessage(`Sale processed at ${new Date().toLocaleTimeString()}`)
  }

  return (
    <section className="card feature-screen">
      <h2>Sale Items</h2>
      <p className="screen-description">
        Select customer and item, then quantity and total amount calculate automatically.
      </p>

      {saveMessage ? <p className="save-message">{saveMessage}</p> : null}

      {!hasData ? (
        <p className="empty-state">Add customers and stock items first.</p>
      ) : (
        <SaleForm customers={customers} items={items} submitLabel="Process Sale" onSubmit={handleSubmit} />
      )}
    </section>
  )
}

export default SaleItemsPage
