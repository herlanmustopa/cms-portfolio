import { testimonialsApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Tabs } from '@/components/ui/Tabs'
import { Textarea } from '@/components/ui/Textarea'
import type { Testimonial } from '@/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function TestimonialsPage() {
  const qc = useQueryClient()
  const { data: items = [] } = useQuery({ queryKey: ['testimonials'], queryFn: testimonialsApi.list })
  const [editing, setEditing] = useState<Testimonial | null | 'new'>(null)

  const deleteMutation = useMutation({
    mutationFn: testimonialsApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['testimonials'] }),
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-zinc-100">Testimonials</h1>
        <Button onClick={() => setEditing('new')}><Plus size={16} /> Add</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-medium text-zinc-100">{item.name}</p>
                <p className="text-xs text-zinc-500">{item.role} · {item.company}</p>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => setEditing(item)}><Pencil size={13} /></Button>
                <Button variant="danger" size="sm" onClick={() => { if (confirm('Hapus?')) deleteMutation.mutate(item.id) }}><Trash2 size={13} /></Button>
              </div>
            </div>
            <p className="text-sm text-zinc-400 line-clamp-3">"{item.contentEn}"</p>
          </div>
        ))}
      </div>

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add Testimonial' : 'Edit Testimonial'}>
        <TestimonialForm
          item={editing === 'new' ? undefined : (editing as Testimonial)}
          onSuccess={() => { setEditing(null); qc.invalidateQueries({ queryKey: ['testimonials'] }) }}
        />
      </Modal>
    </div>
  )
}

function TestimonialForm({ item, onSuccess }: { item?: Testimonial; onSuccess: () => void }) {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues: item })
  const mutation = useMutation({
    mutationFn: (d: Partial<Testimonial>) => item ? testimonialsApi.update(item.id, d) : testimonialsApi.create(d),
    onSuccess,
  })
  return (
    <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Name" {...register('name')} />
        <Input label="Role" {...register('role')} />
        <Input label="Company" {...register('company')} />
        <Input label="Avatar URL" {...register('avatarUrl')} />
      </div>
      <Tabs tabs={[{ id: 'en', label: '🇬🇧 English' }, { id: 'id', label: '🇮🇩 Indonesia' }]}>
        {(tab) => <Textarea label="Content" {...register(tab === 'en' ? 'contentEn' : 'contentId')} rows={5} />}
      </Tabs>
      <div className="flex justify-end"><Button type="submit" loading={isSubmitting}>{item ? 'Save' : 'Create'}</Button></div>
    </form>
  )
}
