import type { AppPage, ModuleKey } from './types'
import AddCustomerPage from './customers/AddCustomerPage'
import ViewCustomersPage from './customers/ViewCustomersPage'
import InvoiceReportsPage from './invoices/InvoiceReportsPage'
import NewInvoicePage from './invoices/NewInvoicePage'
import OldInvoiceDetailsPage from './invoices/OldInvoiceDetailsPage'
import PurchaseItemsPage from './sales/PurchaseItemsPage'
import PurchaseReportsPage from './sales/PurchaseReportsPage'
import SaleItemsPage from './sales/SaleItemsPage'
import SaleReportsPage from './sales/SaleReportsPage'
import AddStockPage from './stock/AddStockPage'
import ViewStocksPage from './stock/ViewStocksPage'
import AddWorkerPage from './workers/AddWorkerPage'
import ViewWorkersPage from './workers/ViewWorkersPage'
import AddVendorPage from './vendors/AddVendorPage'
import ViewVendorsPage from './vendors/ViewVendorsPage'

export const modules: Array<{ key: ModuleKey; label: string; icon: string }> = [
  { key: 'stock', label: 'Stock', icon: '📦' },
  { key: 'customers', label: 'Customers', icon: '👥' },
  { key: 'sales', label: 'Sales', icon: '🧾' },
  { key: 'invoices', label: 'Invoices', icon: '📄' },
  { key: 'workers', label: 'Workers', icon: '🛠️' },
  { key: 'vendors', label: 'Vendors', icon: '🏭' },
]

export const pages: AppPage[] = [
  { key: 'stock-add', module: 'stock', title: 'Add Stock', Component: AddStockPage },
  { key: 'stock-view', module: 'stock', title: 'View Stocks', Component: ViewStocksPage },
  { key: 'customer-add', module: 'customers', title: 'Add Customer', Component: AddCustomerPage },
  { key: 'customer-view', module: 'customers', title: 'View Customers', Component: ViewCustomersPage },
  { key: 'purchase-items', module: 'sales', title: 'Purchase Items', Component: PurchaseItemsPage },
  { key: 'sale-items', module: 'sales', title: 'Sale Items', Component: SaleItemsPage },
  { key: 'sale-reports', module: 'sales', title: 'Sale Reports', Component: SaleReportsPage },
  { key: 'purchase-reports', module: 'sales', title: 'Purchase Reports', Component: PurchaseReportsPage },
  { key: 'invoice-new', module: 'invoices', title: 'New Invoice', Component: NewInvoicePage },
  { key: 'invoice-old', module: 'invoices', title: 'Old Invoice Details', Component: OldInvoiceDetailsPage },
  { key: 'invoice-reports', module: 'invoices', title: 'Invoice Reports', Component: InvoiceReportsPage },
  { key: 'worker-add', module: 'workers', title: 'Add Worker', Component: AddWorkerPage },
  { key: 'worker-view', module: 'workers', title: 'View Workers', Component: ViewWorkersPage },
  { key: 'vendor-add', module: 'vendors', title: 'Add Vendor', Component: AddVendorPage },
  { key: 'vendor-view', module: 'vendors', title: 'View Vendors', Component: ViewVendorsPage },
]
