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
import {
  courseCategoryApi,
  courseSubCategoryApi,
} from '../../services/masterDataService'

const emptyForm = {
  categoryId: '',
  name: '',
  description: '',
  isActive: true,
}

export default function CourseSubCategoriesPage() {
  const { token } = useAuth()
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const loadCategories = useCallback(async () => {
    try {
      const response = await courseCategoryApi.list(token, {
        isActive: true,
        page: 1,
        limit: 100,
      })
      setCategories(response.data.items || [])
    } catch {
      setCategories([])
    }
  }, [token])

  const loadItems = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await courseSubCategoryApi.list(token, {
        search,
        categoryId: categoryFilter || undefined,
        page: 1,
        limit: 50,
      })
      setItems(response.data.items || [])
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load subcategories')
    } finally {
      setLoading(false)
    }
  }, [token, search, categoryFilter])

  useEffect(() => {
    loadCategories()
  }, [loadCategories])

  useEffect(() => {
    const timer = setTimeout(loadItems, 250)
    return () => clearTimeout(timer)
  }, [loadItems])

  const openCreate = () => {
    setEditing(null)
    setForm({
      ...emptyForm,
      categoryId: categoryFilter || categories[0]?._id || '',
    })
    setFormError('')
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      categoryId: item.categoryId?._id || item.categoryId || '',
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
        await courseSubCategoryApi.update(token, editing._id, form)
      } else {
        await courseSubCategoryApi.create(token, {
          categoryId: form.categoryId,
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
      await courseSubCategoryApi.remove(token, item._id)
      await loadItems()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to deactivate')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="text-sm font-medium text-slate-700">Filter by category</label>
        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <MasterDataPage
        title="Course Sub Categories"
        description="Child topics under a course category, e.g. GST → Registration."
        search={search}
        onSearchChange={setSearch}
        onCreateClick={openCreate}
        createLabel="Add subcategory"
        loading={loading}
        error={error}
        items={items}
        columns={['Name', 'Category', 'Description', 'Status', '']}
        renderRow={(item) => (
          <tr key={item._id} className="hover:bg-slate-50/80">
            <td className="px-4 py-3 font-medium text-slate-900">{item.name}</td>
            <td className="px-4 py-3 text-slate-600">
              {item.categoryId?.name || '—'}
            </td>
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
        modalTitle={editing ? 'Edit subcategory' : 'New subcategory'}
        modalDescription="Must belong to one active course category."
        onCloseModal={() => setModalOpen(false)}
        formError={formError}
        submitting={submitting}
        onSubmit={handleSubmit}
        formContent={
          <>
            <Field label="Parent category">
              <select
                required
                className={inputClassName}
                value={form.categoryId}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, categoryId: event.target.value }))
                }
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Name">
              <input
                required
                className={inputClassName}
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="e.g. Registration"
              />
            </Field>
            <Field label="Description">
              <textarea
                className={textareaClassName}
                value={form.description}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    description: event.target.value,
                  }))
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
                    setForm((prev) => ({
                      ...prev,
                      isActive: event.target.checked,
                    }))
                  }
                />
                Active
              </label>
            ) : null}
          </>
        }
      />
    </div>
  )
}
