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
import { employeeCategoryApi } from '../../services/masterDataService'

const emptyForm = {
  name: '',
  description: '',
  isActive: true,
}

export default function EmployeeCategoriesPage() {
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
      const response = await employeeCategoryApi.list(token, {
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
        await employeeCategoryApi.update(token, editing._id, form)
      } else {
        await employeeCategoryApi.create(token, {
          name: form.name,
          description: form.description,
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
      await employeeCategoryApi.remove(token, item._id)
      await loadItems()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to deactivate')
    }
  }

  return (
    <MasterDataPage
      title="Employee Categories"
      description="Learning levels such as Fresher, Beginner, Intermediate."
      search={search}
      onSearchChange={setSearch}
      onCreateClick={openCreate}
      createLabel="Add category"
      loading={loading}
      error={error}
      items={items}
      columns={['Name', 'Description', 'Status', '']}
      renderRow={(item) => (
        <tr key={item._id} className="hover:bg-slate-50/80">
          <td className="px-4 py-3 font-medium text-slate-900">{item.name}</td>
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
      modalTitle={editing ? 'Edit employee category' : 'New employee category'}
      modalDescription="These labels help assign the right learning path."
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
              placeholder="e.g. Intermediate"
            />
          </Field>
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
