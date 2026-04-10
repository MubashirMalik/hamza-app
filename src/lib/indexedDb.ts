export type LocalStoreName = 'stock' | 'customers' | 'sales' | 'invoices' | 'workers' | 'vendors'

export type StoredEntry = {
  id: string
  module: LocalStoreName
  pageTitle: string
  actionLabel: string
  createdAt: string
  payload: Record<string, unknown>
}

const DB_NAME = 'field-office-db'
const DB_VERSION = 1
const STORE_NAMES: LocalStoreName[] = [
  'stock',
  'customers',
  'sales',
  'invoices',
  'workers',
  'vendors',
]

const createId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

const getDatabase = async (): Promise<IDBDatabase> => {
  return await new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      STORE_NAMES.forEach((name) => {
        if (!db.objectStoreNames.contains(name)) {
          db.createObjectStore(name, { keyPath: 'id' })
        }
      })
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

const runTransaction = async <T>(
  storeName: LocalStoreName,
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> => {
  const db = await getDatabase()

  return await new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode)
    const store = tx.objectStore(storeName)
    const request = operation(store)

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    tx.onabort = () => reject(tx.error)
    tx.oncomplete = () => db.close()
  })
}

export const saveEntry = async (
  module: LocalStoreName,
  entry: Omit<StoredEntry, 'id' | 'createdAt' | 'module'>,
): Promise<StoredEntry> => {
  const stored: StoredEntry = {
    id: createId(),
    module,
    createdAt: new Date().toISOString(),
    ...entry,
  }

  await runTransaction(module, 'readwrite', (store) => store.put(stored))
  return stored
}

export const readRecentEntries = async (
  module: LocalStoreName,
  limit = 5,
): Promise<StoredEntry[]> => {
  const all = await runTransaction(module, 'readonly', (store) => store.getAll())
  return [...all]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
}

export const readAllEntries = async (
  module: LocalStoreName,
): Promise<StoredEntry[]> => {
  const all = await runTransaction(module, 'readonly', (store) => store.getAll())
  return [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export const updateEntry = async (
  module: LocalStoreName,
  id: string,
  payload: Record<string, unknown>,
): Promise<void> => {
  const existing = await runTransaction(module, 'readonly', (store) =>
    store.get(id),
  )

  if (!existing) {
    throw new Error('Entry not found')
  }

  const updated: StoredEntry = {
    ...existing,
    payload,
    createdAt: new Date().toISOString(),
  }

  await runTransaction(module, 'readwrite', (store) => store.put(updated))
}

export const deleteEntry = async (
  module: LocalStoreName,
  id: string,
): Promise<void> => {
  await runTransaction(module, 'readwrite', (store) => store.delete(id))
}
