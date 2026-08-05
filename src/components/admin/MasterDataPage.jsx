import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import Icon from '../../components/common/Icon'
import LoadingState from '../../components/common/LoadingState'
import Modal from '../../components/common/Modal'

export default function MasterDataPage({
  title,
  description,
  search,
  onSearchChange,
  onCreateClick,
  createLabel = 'Add new',
  loading,
  error,
  items,
  columns,
  renderRow,
  modalOpen,
  modalTitle,
  modalDescription,
  onCloseModal,
  formContent,
  formError,
  onSubmit,
  submitting,
  submitLabel = 'Save',
}) {
  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <Button onClick={onCreateClick}>
          <Icon name="plus" size="sm" />
          {createLabel}
        </Button>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <Icon
              name="search"
              size="sm"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by name..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-3 pl-10 text-sm outline-none focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
          <p className="text-xs text-slate-500">{items.length} records</p>
        </div>

        {loading ? (
          <div className="p-10">
            <LoadingState label="Loading records..." />
          </div>
        ) : error ? (
          <div className="p-6">
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No records found"
              description="Create your first item to get started."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs tracking-wide text-slate-500 uppercase">
                <tr>
                  {columns.map((column) => (
                    <th key={column} className="px-4 py-3 font-semibold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => renderRow(item))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        title={modalTitle}
        description={modalDescription}
        onClose={onCloseModal}
      >
        <form className="space-y-4" onSubmit={onSubmit}>
          {formContent}

          {formError ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              {formError}
            </div>
          ) : null}

          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="secondary" onClick={onCloseModal}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : submitLabel}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export function StatusBadge({ active }) {
  return (
    <Badge tone={active ? 'green' : 'slate'}>
      {active ? 'Active' : 'Inactive'}
    </Badge>
  )
}

export function RowActions({ onEdit, onDeactivate, active }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        aria-label="Edit"
      >
        <Icon name="edit" size="sm" />
      </button>
      {active ? (
        <button
          type="button"
          onClick={onDeactivate}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
          aria-label="Deactivate"
        >
          <Icon name="trash" size="sm" />
        </button>
      ) : null}
    </div>
  )
}

export function Field({ label, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  )
}

export const inputClassName =
  'h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 outline-none transition focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20'

export const textareaClassName =
  'min-h-24 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20'
