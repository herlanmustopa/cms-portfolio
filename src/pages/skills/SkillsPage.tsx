import { EmptyState, LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { skillsApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import type { Skill } from '@/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Layers, Minus, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'

export default function SkillsPage() {
  const qc = useQueryClient()
  const { data: items = [], isLoading, isError, refetch } = useQuery({ queryKey: ['skills'], queryFn: skillsApi.list })
  const [editing, setEditing] = useState<Skill | null | 'new'>(null)

  const deleteMutation = useMutation({
    mutationFn: skillsApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['skills'] }),
  })

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Skills / Expertise</h1><p className="page-description">The tools and technologies behind your work.</p></div>
        <Button onClick={() => setEditing('new')}><Plus size={16} /> Add Category</Button>
      </div>

      <QueryNotice error={isError} retry={() => { void refetch() }} /><SaveFeedback error={deleteMutation.isError} />
      {isLoading && <LoadingState />}
      {!isLoading && !isError && !items.length && <div className="ui-card"><EmptyState icon={Layers} title="Your expertise, organized." description="Group your skills into categories to show what you bring to the table." action={<Button onClick={() => setEditing('new')}><Plus size={14} />Add your first category</Button>} /></div>}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="content-entry">
            <div className="flex items-start justify-between mb-5 gap-3">
              <div><span className="avatar mb-5"><Layers size={17} /></span><p className="text-sm font-semibold text-ink-strong">{item.categoryEn}</p><p className="text-[10px] text-subtle mt-1">{item.items.length} skills</p></div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" aria-label={`Edit ${item.categoryEn}`} onClick={() => setEditing(item)}><Pencil size={13} /></Button>
                <Button variant="ghost" size="sm" aria-label={`Delete ${item.categoryEn}`} disabled={deleteMutation.isPending} onClick={() => { if (confirm('Hapus?')) deleteMutation.mutate(item.id) }}><Trash2 size={13} /></Button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {item.items.map((s) => (
                <span key={s} className="ui-badge">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal open={editing !== null} onClose={() => setEditing(null)}
        title={editing === 'new' ? 'Add Skill Category' : 'Edit Category'}>
        <SkillForm
          item={editing === 'new' ? undefined : (editing as Skill)}
          onSuccess={() => { setEditing(null); qc.invalidateQueries({ queryKey: ['skills'] }) }}
        />
      </Modal>
    </div>
  )
}

function SkillForm({ item, onSuccess }: { item?: Skill; onSuccess: () => void }) {
  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: item ?? { categoryEn: '', categoryId: '', items: [''], order: 0 },
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'items' as never })
  const mutation = useMutation({
    mutationFn: (d: Partial<Skill>) => item ? skillsApi.update(item.id, d) : skillsApi.create(d),
    onSuccess,
  })
  return (
    <form onSubmit={handleSubmit((d) => mutation.mutate(d as Partial<Skill>))} className="space-y-4">
      <Input label="Category (EN)" {...register('categoryEn')} />
      <Input label="Category (ID)" {...register('categoryId')} />
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-muted">Skill Items</label>
          <Button type="button" size="sm" variant="ghost" aria-label="Add skill" onClick={() => append('')}><Plus size={12} /></Button>
        </div>
        <div className="space-y-2">
          {fields.map((f, i) => (
            <div key={f.id} className="flex gap-2">
              <Input {...register(`items.${i}` as never)} className="flex-1" placeholder="e.g. React" />
              <Button type="button" size="sm" variant="danger" aria-label={`Remove skill ${i + 1}`} onClick={() => remove(i)}><Minus size={12} /></Button>
            </div>
          ))}
        </div>
      </div>
      <Input label="Order" type="number" {...register('order', { valueAsNumber: true })} />
      <SaveFeedback error={mutation.isError} />
      <div className="flex justify-end"><Button type="submit" loading={isSubmitting || mutation.isPending}>{item ? 'Save' : 'Create'}</Button></div>
    </form>
  )
}
