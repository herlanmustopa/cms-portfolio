import { timelineApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Textarea } from '@/components/ui/Textarea'
import { Tabs } from '@/components/ui/Tabs'
import type { Timeline } from '@/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function TimelinePage() {
  const qc = useQueryClient()
  const { data: items = [] } = useQuery({ queryKey: ['timeline'], queryFn: timelineApi.list })
  const [editing, setEditing] = useState<Timeline | null | 'new'>(null)

  const deleteMutation = useMutation({
    mutationFn: timelineApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['timeline'] }),
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Timeline / Career</h1>
          <p className="text-sm text-zinc-500 mt-0.5">{items.length} career entry</p>
        </div>
        <Button onClick={() => setEditing('new')}><Plus size={16} /> Add Entry</Button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-start gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div className="flex-1">
              <p className="font-medium text-zinc-100">{item.titleEn}</p>
              <p className="text-sm text-zinc-400">{item.company}</p>
              <p className="text-xs text-zinc-500 mt-1">{item.dateEn}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setEditing(item)}><Pencil size={14} /></Button>
              <Button variant="danger" size="sm" onClick={() => { if (confirm('Hapus?')) deleteMutation.mutate(item.id) }}><Trash2 size={14} /></Button>
            </div>
          </div>
        ))}
        {!items.length && <p className="text-zinc-500 text-sm">Belum ada career entry</p>}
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
      <Tabs tabs={[{ id: 'en', label: '🇬🇧 English' }, { id: 'id', label: '🇮🇩 Indonesia' }]}>
        {(tab) => (
          <div className="space-y-4">
            <Input label="Title" {...register(tab === 'en' ? 'titleEn' : 'titleId')} />
            {tab === 'en' && <Input label="Company" {...register('company')} />}
            <Input label="Date Range" {...register(tab === 'en' ? 'dateEn' : 'dateId')} placeholder="Jan 2023 — Present" />
            <Textarea label="Description" {...register(tab === 'en' ? 'descriptionEn' : 'descriptionId')} rows={4} />
          </div>
        )}
      </Tabs>
      <Input label="Order" type="number" {...register('order', { valueAsNumber: true })} />
      <div className="flex justify-end pt-2">
        <Button type="submit" loading={isSubmitting}>{item ? 'Save' : 'Create'}</Button>
      </div>
    </form>
  )
}
