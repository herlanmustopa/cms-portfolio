import { EmptyState, LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { timelineApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Textarea } from '@/components/ui/Textarea'
import { Tabs } from '@/components/ui/Tabs'
import type { Timeline } from '@/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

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
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues: item })
  const mutation = useMutation({
    mutationFn: (d: Partial<Timeline>) => item ? timelineApi.update(item.id, d) : timelineApi.create(d),
    onSuccess,
  })
  return (
    <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
      <Tabs tabs={[{ id: 'en', label: 'English' }, { id: 'id', label: 'Indonesia' }]}>
        {(tab) => (
          <div key={tab} className="space-y-4">
            <Input label="Title" {...register(tab === 'en' ? 'titleEn' : 'titleId')} />
            {tab === 'en' && <Input label="Company" {...register('company')} />}
            <Input label="Date Range" {...register(tab === 'en' ? 'dateEn' : 'dateId')} placeholder="Jan 2023 — Present" />
            <Textarea label="Description" {...register(tab === 'en' ? 'descriptionEn' : 'descriptionId')} rows={4} />
          </div>
        )}
      </Tabs>
      <Input label="Order" type="number" {...register('order', { valueAsNumber: true })} />
      <SaveFeedback error={mutation.isError} />
      <div className="flex justify-end pt-2">
        <Button type="submit" loading={isSubmitting || mutation.isPending}>{item ? 'Save' : 'Create'}</Button>
      </div>
    </form>
  )
}
