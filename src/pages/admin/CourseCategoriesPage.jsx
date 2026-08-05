import { useCallback, useEffect, useState } from 'react'
import MasterDataPage, {
  Field,
  RowActions,
  StatusBadge,
  inputClassName,
  textareaClassName,
} from '../../components/admin/MasterDataPage'
import { useAuth } from '../../context/AuthContext'
import { ApiError } from '../../services/api'
import { courseCategoryApi } from '../../services/masterDataService'

const emptyForm = {
  name: '',
  description: '',
  icon: '',
  color: '',
  isActive: true,
}

export default function CourseCategoriesPage() {
  const { token } = useAuth()
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const loadItems = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await courseCategoryApi.list(token, {
        search,
        page: 1,
        limit: 50,
      })
      setItems(response.data.items || [])
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load categories')
    } finally {
      setLoading(false)
    }
  }, [token, search])

  useEffect(() => {
    const timer = setTimeout(loadItems, 250)
    return () => clearTimeout(timer)
  }, [loadItems])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setFormError('')
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      name: item.name || '',
      description: item.description || '',
      icon: item.icon || '',
      color: item.color || '',
      isActive: item.isActive !== false,
    })
    setFormError('')
    setModalOpen(true)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setFormError('')

    try {
      if (editing) {
        await courseCategoryApi.update(token, editing._id, form)
      } else {
        await courseCategoryApi.create(token, {
          name: form.name,
          description: form.description,
          icon: form.icon,
          color: form.color,
        })
      }
      setModalOpen(false)
      await loadItems()
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Unable to save')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeactivate = async (item) => {
    const confirmed = window.confirm(`Deactivate "${item.name}"?`)
    if (!confirmed) return

    try {
      await courseCategoryApi.remove(token, item._id)
      await loadItems()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to deactivate')
    }
  }

  return (
    <MasterDataPage
      title="Course Categories"
      description="Top-level topics like GST, Income Tax, Audit, Excel."
      search={search}
      onSearchChange={setSearch}
      onCreateClick={openCreate}
      createLabel="Add category"
      loading={loading}
      error={error}
      items={items}
      columns={['Name', 'Color', 'Description', 'Status', '']}
      renderRow={(item) => (
        <tr key={item._id} className="hover:bg-slate-50/80">
          <td className="px-4 py-3">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold text-white"
                style={{ backgroundColor: item.color || '#2563eb' }}
              >
                {(item.name || '?').slice(0, 1)}
              </span>
              <span className="font-medium text-slate-900">{item.name}</span>
            </div>
          </td>
          <td className="px-4 py-3 text-slate-600">{item.color || '—'}</td>
          <td className="px-4 py-3 text-slate-600">
            {item.description || '—'}
          </td>
          <td className="px-4 py-3">
            <StatusBadge active={item.isActive} />
          </td>
          <td className="px-4 py-3">
            <RowActions
              active={item.isActive}
              onEdit={() => openEdit(item)}
              onDeactivate={() => handleDeactivate(item)}
            />
          </td>
        </tr>
      )}
      modalOpen={modalOpen}
      modalTitle={editing ? 'Edit course category' : 'New course category'}
      modalDescription="Used to organize courses across the learning portal."
      onCloseModal={() => setModalOpen(false)}
      formError={formError}
      submitting={submitting}
      onSubmit={handleSubmit}
      formContent={
        <>
          <Field label="Name">
            <input
              required
              className={inputClassName}
              value={form.name}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, name: event.target.value }))
              }
              placeholder="e.g. GST"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Icon key">
              <input
                className={inputClassName}
                value={form.icon}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, icon: event.target.value }))
                }
                placeholder="e.g. tax"
              />
            </Field>
            <Field label="Color">
              <input
                className={inputClassName}
                value={form.color}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, color: event.target.value }))
                }
                placeholder="#2563eb"
              />
            </Field>
          </div>
          <Field label="Description">
            <textarea
              className={textareaClassName}
              value={form.description}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, description: event.target.value }))
              }
              placeholder="Short description"
            />
          </Field>
          {editing ? (
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, isActive: event.target.checked }))
                }
              />
              Active
            </label>
          ) : null}
        </>
      }
    />
  )
}
