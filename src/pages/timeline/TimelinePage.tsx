import { EmptyState, LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { timelineApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Textarea } from '@/components/ui/Textarea'
import { Tabs } from '@/components/ui/Tabs'
import type { Timeline } from '@/types'
import { formatCareerDates, parseCareerDates } from '@/lib/career-dates'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'

export default function TimelinePage() {
  const qc = useQueryClient()
  const { data: items = [], isLoading, isError, refetch } = useQuery({ queryKey: ['timeline'], queryFn: timelineApi.list })
  const [editing, setEditing] = useState<Timeline | null | 'new'>(null)

  const deleteMutation = useMutation({
    mutationFn: timelineApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['timeline'] }),
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Timeline / Career</h1>
          <p className="page-description">Every step in your professional journey. <span className="ml-1">{items.length} entries</span></p>
        </div>
        <Button onClick={() => setEditing('new')}><Plus size={16} /> Add Entry</Button>
      </div>

      <QueryNotice error={isError} retry={() => { void refetch() }} /><SaveFeedback error={deleteMutation.isError} />
      {isLoading && <LoadingState />}
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="content-entry timeline-entry flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <p className="font-medium text-ink-strong">{item.titleEn}</p>
              <p className="text-sm text-muted">{item.company}</p>
              <p className="text-xs text-subtle mt-1">{item.dateEn}</p>
            </div>
            <div className="entry-actions">
              <Button variant="ghost" size="sm" aria-label={`Edit ${item.titleEn}`} onClick={() => setEditing(item)}><Pencil size={14} /></Button>
              <Button variant="ghost" size="sm" aria-label={`Delete ${item.titleEn}`} disabled={deleteMutation.isPending} onClick={() => { if (confirm('Hapus?')) deleteMutation.mutate(item.id) }}><Trash2 size={14} /></Button>
            </div>
          </div>
        ))}
        {!isLoading && !isError && !items.length && <div className="ui-card"><EmptyState icon={CalendarDays} title="Every journey starts somewhere." description="Add your career experiences and the milestones that shaped your work." action={<Button onClick={() => setEditing('new')}><Plus size={14} />Add your first entry</Button>} /></div>}
      </div>

      <Modal open={editing !== null} onClose={() => setEditing(null)}
        title={editing === 'new' ? 'Add Career Entry' : 'Edit Entry'}>
        <TimelineForm
          item={editing === 'new' ? undefined : (editing as Timeline)}
          onSuccess={() => { setEditing(null); qc.invalidateQueries({ queryKey: ['timeline'] }) }}
        />
      </Modal>
    </div>
  )
}

function TimelineForm({ item, onSuccess }: { item?: Timeline; onSuccess: () => void }) {
  const initialDates = parseCareerDates(item?.dateEn || item?.dateId)
  const { register, handleSubmit, control, getValues, formState: { isSubmitting, errors, dirtyFields } } = useForm({
    defaultValues: { ...item, ...initialDates },
  })
  const startMonth = useWatch({ control, name: 'startMonth' })
  const isCurrent = useWatch({ control, name: 'isCurrent' })
  const mutation = useMutation({
    mutationFn: (d: Partial<Timeline>) => item ? timelineApi.update(item.id, d) : timelineApi.create(d),
    onSuccess,
  })
  return (
    <form onSubmit={handleSubmit(({ startMonth, endMonth, isCurrent, ...data }) => {
      const datesChanged = dirtyFields.startMonth || dirtyFields.endMonth || dirtyFields.isCurrent
      const dates = item && !datesChanged
        ? { dateEn: item.dateEn, dateId: item.dateId }
        : formatCareerDates(startMonth, endMonth, isCurrent)
      mutation.mutate({ ...data, ...dates })
    })} className="space-y-4">
      <Tabs tabs={[{ id: 'en', label: 'English' }, { id: 'id', label: 'Indonesia' }]}>
        {(tab) => (
          <div key={tab} className="space-y-4">
            <Input label="Title" {...register(tab === 'en' ? 'titleEn' : 'titleId')} />
            {tab === 'en' && <Input label="Company" {...register('company')} />}
            <Textarea label="Description" {...register(tab === 'en' ? 'descriptionEn' : 'descriptionId')} rows={4} />
          </div>
        )}
      </Tabs>
      <fieldset className="space-y-4 rounded-lg border border-line p-4">
        <legend className="px-1 text-xs font-medium text-ink-soft">Date Range</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Start date" type="month" required
            {...register('startMonth', { required: 'Pilih bulan dan tahun mulai.', deps: ['endMonth'] })}
            error={errors.startMonth?.message} />
          <Input label="End date" type="month" min={startMonth || undefined} disabled={isCurrent} required={!isCurrent}
            {...register('endMonth', {
              validate: value => getValues('isCurrent') || (!!value && value >= getValues('startMonth')) || 'Tanggal selesai harus sama atau setelah tanggal mulai.',
            })}
            error={!isCurrent ? errors.endMonth?.message : undefined} />
        </div>
        <label className="flex items-center gap-2.5 text-xs text-muted">
          <input type="checkbox" {...register('isCurrent', { deps: ['endMonth'] })} />
          I currently work here
        </label>
        <p className="text-xs text-subtle">Pilih bulan dan tahun. Rentang tanggal untuk kedua bahasa dibuat otomatis.</p>
      </fieldset>
      <Input label="Order" type="number" {...register('order', { valueAsNumber: true })} />
      <SaveFeedback error={mutation.isError} />
      <div className="flex justify-end pt-2">
        <Button type="submit" loading={isSubmitting || mutation.isPending}>{item ? 'Save' : 'Create'}</Button>
      </div>
    </form>
  )
}
