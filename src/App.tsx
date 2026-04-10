import { useMemo, useState } from 'react'
import './App.css'
import { modules, pages } from './pages/registry'
import type { ModuleKey } from './pages/types'

function App() {
  const [activeModule, setActiveModule] = useState<ModuleKey>('stock')
  const [activePageKey, setActivePageKey] = useState('stock-add')

  const visiblePages = useMemo(
    () => pages.filter((page) => page.module === activeModule),
    [activeModule],
  )
  const selectedPage = useMemo(
    () => pages.find((page) => page.key === activePageKey) ?? visiblePages[0],
    [activePageKey, visiblePages],
  )

  const handleModuleSelect = (module: ModuleKey) => {
    setActiveModule(module)
    const firstPage = pages.find((page) => page.module === module)
    if (firstPage) {
      setActivePageKey(firstPage.key)
    }
  }

  return (
    <main className="app-shell">
      <div className="app-content">
        <section className="card workspace-header">
          <div className="app-brand">
            <img className="app-logo" src="/favicon.svg" alt="Hamza APP logo" />
            <h2>Hamza APP</h2>
          </div>
          <p>Choose module and then select the exact page screen.</p>
        </section>

        <section className="card selector-card">
          <div className="action-tabs" role="tablist" aria-label="Module pages">
            {visiblePages.map((page) => (
              <button
                key={page.key}
                className={activePageKey === page.key ? 'active' : ''}
                onClick={() => setActivePageKey(page.key)}
                type="button"
              >
                {page.title}
              </button>
            ))}
          </div>
        </section>

        {selectedPage ? <selectedPage.Component /> : null}
      </div>

      <nav className="module-dock" role="tablist" aria-label="Modules">
        {modules.map((module) => (
          <button
            key={module.key}
            className={activeModule === module.key ? 'active' : ''}
            onClick={() => handleModuleSelect(module.key)}
            type="button"
          >
            <span>{module.icon}</span>
            {module.label}
          </button>
        ))}
      </nav>
    </main>
  )
}

export default App
