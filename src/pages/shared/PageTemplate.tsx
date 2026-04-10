import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  saveEntry,
  type LocalStoreName,
} from '../../lib/indexedDb'
import type { FormField } from '../types'

type PageTemplateProps = {
  title: string
  description: string
  actionLabel: string
  fields?: FormField[]
  mode?: 'normal' | 'danger' | 'report'
  reportLines?: string[]
}

function PageTemplate({
  title,
  description,
  actionLabel,
  fields = [],
  mode = 'normal',
  reportLines = [],
}: PageTemplateProps) {
  const [saveMessage, setSaveMessage] = useState('')

  const detectModule = (): LocalStoreName => {
    const lower = title.toLowerCase()
    if (lower.includes('stock')) {
      return 'stock'
    }
    if (lower.includes('customer')) {
      return 'customers'
    }
    if (lower.includes('sale') || lower.includes('purchase')) {
      return 'sales'
    }
    if (lower.includes('invoice')) {
      return 'invoices'
    }
    return 'workers'
  }

  const moduleName = detectModule()

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = Object.fromEntries(formData.entries())

    saveEntry(moduleName, { pageTitle: title, actionLabel, payload })
      .then((entry) => {
        setSaveMessage(`Saved offline at ${new Date(entry.createdAt).toLocaleTimeString()}`)
      })
      .catch(() => {
        setSaveMessage('Could not save. Please retry.')
      })

    event.currentTarget.reset()
  }

  return (
    <section className="card feature-screen">
      <h2>{title}</h2>
      <p className="screen-description">{description}</p>

      {fields.length > 0 ? (
        <form className="feature-form" onSubmit={onSubmit}>
          {fields.map((field) => (
            <label key={field.name}>
              {field.label}
              <input
                name={field.name}
                type={field.type ?? 'text'}
                placeholder={field.placeholder}
              />
            </label>
          ))}
          <button className={`primary-btn ${mode}`} type="submit">
            {actionLabel}
          </button>
        </form>
      ) : null}

      {reportLines.length > 0 ? (
        <ul className="report-list">
          {reportLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : null}

      {saveMessage ? <p className="save-message">{saveMessage}</p> : null}
    </section>
  )
}

export default PageTemplate
