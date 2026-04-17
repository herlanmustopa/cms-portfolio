import { skillsApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import type { Skill } from '@/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Minus, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'

export default function SkillsPage() {
  const qc = useQueryClient()
  const { data: items = [] } = useQuery({ queryKey: ['skills'], queryFn: skillsApi.list })
  const [editing, setEditing] = useState<Skill | null | 'new'>(null)

  const deleteMutation = useMutation({
    mutationFn: skillsApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['skills'] }),
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-zinc-100">Skills / Expertise</h1>
        <Button onClick={() => setEditing('new')}><Plus size={16} /> Add Category</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-medium text-zinc-100">{item.categoryEn}</p>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => setEditing(item)}><Pencil size={13} /></Button>
                <Button variant="danger" size="sm" onClick={() => { if (confirm('Hapus?')) deleteMutation.mutate(item.id) }}><Trash2 size={13} /></Button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {item.items.map((s) => (
                <span key={s} className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded">{s}</span>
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
          <label className="text-xs font-medium text-zinc-400">Skill Items</label>
          <Button type="button" size="sm" variant="ghost" onClick={() => append('')}><Plus size={12} /></Button>
        </div>
        <div className="space-y-2">
          {fields.map((f, i) => (
            <div key={f.id} className="flex gap-2">
              <Input {...register(`items.${i}` as never)} className="flex-1" placeholder="e.g. React" />
              <Button type="button" size="sm" variant="danger" onClick={() => remove(i)}><Minus size={12} /></Button>
            </div>
          ))}
        </div>
      </div>
      <Input label="Order" type="number" {...register('order', { valueAsNumber: true })} />
      <div className="flex justify-end"><Button type="submit" loading={isSubmitting}>{item ? 'Save' : 'Create'}</Button></div>
    </form>
  )
}
