import { EmptyState, LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { testimonialsApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Tabs } from '@/components/ui/Tabs'
import { Textarea } from '@/components/ui/Textarea'
import type { Testimonial } from '@/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { MessageCircle, Pencil, Plus, Quote, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function TestimonialsPage() {
  const qc = useQueryClient()
  const { data: items = [], isLoading, isError, refetch } = useQuery({ queryKey: ['testimonials'], queryFn: testimonialsApi.list })
  const [editing, setEditing] = useState<Testimonial | null | 'new'>(null)

  const deleteMutation = useMutation({
    mutationFn: testimonialsApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['testimonials'] }),
  })

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Testimonials</h1><p className="page-description">Kind words from the people you work with.</p></div>
        <Button onClick={() => setEditing('new')}><Plus size={15} /> Add Testimonial</Button>
      </div>

      <QueryNotice error={isError} retry={() => { void refetch() }} /><SaveFeedback error={deleteMutation.isError} />
      {isLoading && <LoadingState />}
      {!isLoading && !isError && !items.length && <div className="ui-card"><EmptyState icon={MessageCircle} title="Good words travel far." description="Share feedback from colleagues and clients who know your work." action={<Button onClick={() => setEditing('new')}><Plus size={14} />Add your first testimonial</Button>} /></div>}
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="content-entry">
            <Quote size={23} className="text-[#9cbea9] mb-6" strokeWidth={1.5} />
            <div className="flex items-start justify-between mb-4 gap-3">
              <div>
                <p className="font-medium text-ink-strong">{item.name}</p>
                <p className="text-xs text-subtle">{item.role} · {item.company}</p>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" aria-label={`Edit testimonial by ${item.name}`} onClick={() => setEditing(item)}><Pencil size={13} /></Button>
                <Button variant="ghost" size="sm" aria-label={`Delete testimonial by ${item.name}`} disabled={deleteMutation.isPending} onClick={() => { if (confirm('Hapus?')) deleteMutation.mutate(item.id) }}><Trash2 size={13} /></Button>
              </div>
            </div>
            <p className="text-sm text-muted leading-7 line-clamp-4">"{item.contentEn}"</p>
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
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Name" {...register('name')} />
        <Input label="Role" {...register('role')} />
        <Input label="Company" {...register('company')} />
        <Input label="Avatar URL" {...register('avatarUrl')} />
      </div>
      <Tabs tabs={[{ id: 'en', label: 'English' }, { id: 'id', label: 'Indonesia' }]}>
        {(tab) => <Textarea key={tab} label="Content" {...register(tab === 'en' ? 'contentEn' : 'contentId')} rows={5} />}
      </Tabs>
      <SaveFeedback error={mutation.isError} />
      <div className="flex justify-end"><Button type="submit" loading={isSubmitting || mutation.isPending}>{item ? 'Save' : 'Create'}</Button></div>
    </form>
  )
}
