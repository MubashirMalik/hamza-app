import { useEffect, useMemo, useState } from 'react'
import { readAllEntries, saveEntry, updateEntry, type StoredEntry } from '../../lib/indexedDb'
import StockForm, { type StockFormValues } from '../stock/StockForm'

const getPayloadText = (entry: StoredEntry, key: string) => {
  const value = entry.payload[key]
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }
  return ''
}

const toNumber = (value: string) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function PurchaseItemsPage() {
  const [stockEntries, setStockEntries] = useState<StoredEntry[]>([])
  const [selectedItemId, setSelectedItemId] = useState('')
  const [purchaseMode, setPurchaseMode] = useState<'existing' | 'new'>('existing')
  const [purchaseQuantity, setPurchaseQuantity] = useState('')
  const [purchaseAmountPerItem, setPurchaseAmountPerItem] = useState('')
  const [saleAmountPerItem, setSaleAmountPerItem] = useState('')
  const [saveMessage, setSaveMessage] = useState('')

  const selectedEntry = useMemo(
    () => stockEntries.find((entry) => entry.id === selectedItemId) ?? null,
    [selectedItemId, stockEntries],
  )

  const loadStockItems = async () => {
    const entries = await readAllEntries('stock')
    setStockEntries(entries)
  }

  useEffect(() => {
    let isMounted = true

    readAllEntries('stock')
      .then((entries) => {
        if (isMounted) {
          setStockEntries(entries)
        }
      })
      .catch(() => {
        if (isMounted) {
          setStockEntries([])
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleExistingPurchase = async () => {
    if (!selectedEntry) {
      return
    }

    const quantityToAdd = toNumber(purchaseQuantity)
    if (!quantityToAdd) {
      return
    }

    const currentPurchaseAmount = toNumber(
      getPayloadText(selectedEntry, 'purchaseAmount') || getPayloadText(selectedEntry, 'amountPerItem'),
    )
    const currentSaleAmount = toNumber(
      getPayloadText(selectedEntry, 'saleAmount') || getPayloadText(selectedEntry, 'amountPerItem'),
    )
    const nextPurchaseAmount = purchaseAmountPerItem.trim()
      ? toNumber(purchaseAmountPerItem)
      : currentPurchaseAmount
    const nextSaleAmount = saleAmountPerItem.trim()
      ? toNumber(saleAmountPerItem)
      : currentSaleAmount

    const currentQuantity = toNumber(getPayloadText(selectedEntry, 'quantity'))
    const nextQuantity = currentQuantity + quantityToAdd

    await updateEntry('stock', selectedEntry.id, {
      ...selectedEntry.payload,
      quantity: String(nextQuantity),
      purchaseAmount: String(nextPurchaseAmount),
      saleAmount: String(nextSaleAmount),
      amountPerItem: String(nextSaleAmount),
    })

    await loadStockItems()
    setSaveMessage(
      `Updated ${getPayloadText(selectedEntry, 'itemName') || 'item'} quantity at ${new Date().toLocaleTimeString()}`,
    )
    setPurchaseQuantity('')
    setPurchaseAmountPerItem('')
    setSaleAmountPerItem('')
  }

  const handleNewPurchase = async (values: StockFormValues) => {
    const entry = await saveEntry('stock', {
      pageTitle: 'Purchase Items',
      actionLabel: 'Add New Purchase',
      payload: {
        ...values,
        amountPerItem: values.saleAmount,
      },
    })
    await loadStockItems()
    setSaveMessage(`Added new item offline at ${new Date(entry.createdAt).toLocaleTimeString()}`)
  }

  const hasStockItems = stockEntries.length > 0
  const existingItemQuantity = selectedEntry ? toNumber(getPayloadText(selectedEntry, 'quantity')) : 0
  const existingItemPurchaseRate = selectedEntry
    ? toNumber(getPayloadText(selectedEntry, 'purchaseAmount') || getPayloadText(selectedEntry, 'amountPerItem'))
    : 0
  const existingItemSaleRate = selectedEntry
    ? toNumber(getPayloadText(selectedEntry, 'saleAmount') || getPayloadText(selectedEntry, 'amountPerItem'))
    : 0
  const effectivePurchaseRate = purchaseAmountPerItem.trim()
    ? toNumber(purchaseAmountPerItem)
    : existingItemPurchaseRate
  const effectiveSaleRate = saleAmountPerItem.trim() ? toNumber(saleAmountPerItem) : existingItemSaleRate
  const nextQuantity = existingItemQuantity + toNumber(purchaseQuantity)

  return (
    <section className="card feature-screen">
      <h2>Purchase Items</h2>
      <p className="screen-description">
        Restock an existing item or add a completely new item to stock.
      </p>

      <div className="purchase-switch">
        <button
          className={`secondary-btn ${purchaseMode === 'existing' ? 'active-toggle' : ''}`}
          type="button"
          onClick={() => setPurchaseMode('existing')}
          disabled={!hasStockItems}
        >
          Existing Item
        </button>
        <button
          className={`secondary-btn ${purchaseMode === 'new' ? 'active-toggle' : ''}`}
          type="button"
          onClick={() => setPurchaseMode('new')}
        >
          New Item
        </button>
      </div>

      {purchaseMode === 'existing' ? (
        <div className="feature-form">
          <label>
            Select Existing Item
            <select value={selectedItemId} onChange={(event) => setSelectedItemId(event.target.value)}>
              <option value="" disabled>
                Choose stock item
              </option>
              {stockEntries.map((entry) => {
                const itemName = getPayloadText(entry, 'itemName') || 'Unnamed item'
                return (
                  <option key={entry.id} value={entry.id}>
                    {itemName}
                  </option>
                )
              })}
            </select>
          </label>

          <label>
            Purchase Quantity
            <input
              type="number"
              value={purchaseQuantity}
              onChange={(event) => setPurchaseQuantity(event.target.value)}
              placeholder="20"
              min="1"
            />
          </label>

          <label>
            Purchase Amount / Item
            <input
              type="number"
              value={purchaseAmountPerItem}
              onChange={(event) => setPurchaseAmountPerItem(event.target.value)}
              placeholder={selectedEntry ? String(existingItemPurchaseRate || '') : '250'}
              min="0"
            />
          </label>

          <label>
            Sale Amount / Item
            <input
              type="number"
              value={saleAmountPerItem}
              onChange={(event) => setSaleAmountPerItem(event.target.value)}
              placeholder={selectedEntry ? String(existingItemSaleRate || '') : '300'}
              min="0"
            />
          </label>

          {selectedEntry ? (
            <div className="sale-summary">
              <div>
                <span>Current Quantity</span>
                <strong>{existingItemQuantity}</strong>
              </div>
              <div>
                <span>Current Purchase</span>
                <strong>Rs. {existingItemPurchaseRate || 0}</strong>
              </div>
              <div>
                <span>Current Sale</span>
                <strong>Rs. {existingItemSaleRate || 0}</strong>
              </div>
              <div>
                <span>New Quantity</span>
                <strong>{nextQuantity}</strong>
              </div>
              <div>
                <span>New Purchase</span>
                <strong>Rs. {effectivePurchaseRate || 0}</strong>
              </div>
              <div>
                <span>New Sale</span>
                <strong>Rs. {effectiveSaleRate || 0}</strong>
              </div>
            </div>
          ) : null}

          <button
            className="primary-btn"
            type="button"
            onClick={handleExistingPurchase}
            disabled={!selectedEntry || !toNumber(purchaseQuantity)}
          >
            Update Quantity
          </button>
        </div>
      ) : (
        <StockForm mode="add" onSubmit={handleNewPurchase} />
      )}

      {!hasStockItems ? (
        <p className="empty-state">No stock items yet. Add a new item to start purchasing.</p>
      ) : null}

      {saveMessage ? <p className="save-message">{saveMessage}</p> : null}
    </section>
  )
}

export default PurchaseItemsPage
