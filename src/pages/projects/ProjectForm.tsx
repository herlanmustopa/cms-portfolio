import { SaveFeedback } from '@/components/ui/ContentState'
import { projectsApi } from '@/api/projects'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Tabs } from '@/components/ui/Tabs'
import { Textarea } from '@/components/ui/Textarea'
import type { Project } from '@/types'
import { useMutation } from '@tanstack/react-query'
import { Minus, Plus } from 'lucide-react'
import { useFieldArray, useForm } from 'react-hook-form'

interface Props {
  project?: Project
  onSuccess: () => void
}

export function ProjectForm({ project, onSuccess }: Props) {
  const isEdit = !!project

  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: project ?? {
      slug: '', titleEn: '', titleId: '', categoryEn: '', categoryId: '',
      overviewEn: '', overviewId: '', roleEn: '', roleId: '',
      highlightsEn: [''], highlightsId: [''],
      image: '', galleryImages: [],
      stack: [{ name: '', descriptionEn: '', descriptionId: '' }],
      liveLink: '', githubLink: '', articleLink: '',
      inDevelopment: false, order: 0,
    },
  })

  const { fields: stackFields, append: addStack, remove: removeStack } = useFieldArray({ control, name: 'stack' as never })
  const { fields: hlEnFields, append: addHlEn, remove: removeHlEn } = useFieldArray({ control, name: 'highlightsEn' as never })
  const { fields: hlIdFields, append: addHlId, remove: removeHlId } = useFieldArray({ control, name: 'highlightsId' as never })

  const mutation = useMutation({
    mutationFn: (data: Partial<Project>) =>
      isEdit ? projectsApi.update(project!.id, data) : projectsApi.create(data),
    onSuccess,
  })

  return (
    <form onSubmit={handleSubmit((d) => mutation.mutate(d as Partial<Project>))} className="space-y-6">
      <Tabs tabs={[{ id: 'en', label: 'English' }, { id: 'id', label: 'Indonesia' }, { id: 'meta', label: 'Meta & Links' }, { id: 'stack', label: 'Tech Stack' }]}>
        {(tab) => (
          <>
            {tab === 'en' && (
              <div className="space-y-4">
                <Input label="Slug" {...register('slug')} placeholder="my-project" />
                <Input label="Title (EN)" {...register('titleEn')} />
                <Input label="Category (EN)" {...register('categoryEn')} />
                <Textarea label="Overview (EN)" {...register('overviewEn')} rows={5} />
                <Textarea label="Role (EN)" {...register('roleEn')} rows={3} />
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-medium text-muted">Highlights (EN)</label>
                    <Button type="button" size="sm" variant="ghost" onClick={() => addHlEn('')}><Plus size={12} /></Button>
                  </div>
                  <div className="space-y-2">
                    {hlEnFields.map((f, i) => (
                      <div key={f.id} className="flex gap-2">
                        <Input {...register(`highlightsEn.${i}` as never)} className="flex-1" />
                        <Button type="button" size="sm" variant="danger" onClick={() => removeHlEn(i)}><Minus size={12} /></Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {tab === 'id' && (
              <div className="space-y-4">
                <Input label="Title (ID)" {...register('titleId')} />
                <Input label="Category (ID)" {...register('categoryId')} />
                <Textarea label="Overview (ID)" {...register('overviewId')} rows={5} />
                <Textarea label="Role (ID)" {...register('roleId')} rows={3} />
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-medium text-muted">Highlights (ID)</label>
                    <Button type="button" size="sm" variant="ghost" onClick={() => addHlId('')}><Plus size={12} /></Button>
                  </div>
                  <div className="space-y-2">
                    {hlIdFields.map((f, i) => (
                      <div key={f.id} className="flex gap-2">
                        <Input {...register(`highlightsId.${i}` as never)} className="flex-1" />
                        <Button type="button" size="sm" variant="danger" onClick={() => removeHlId(i)}><Minus size={12} /></Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {tab === 'meta' && (
              <div className="space-y-4">
                <Input label="Image URL" {...register('image')} />
                <Input label="Live Link" {...register('liveLink')} />
                <Input label="GitHub Link" {...register('githubLink')} />
                <Input label="Article Link" {...register('articleLink')} />
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="inDev" {...register('inDevelopment')} className="rounded" />
                  <label htmlFor="inDev" className="text-sm text-ink-soft">In Development</label>
                </div>
                <Input label="Order" type="number" {...register('order', { valueAsNumber: true })} />
              </div>
            )}
            {tab === 'stack' && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-medium text-muted">Tech Stack Items</label>
                  <Button type="button" size="sm" variant="ghost" onClick={() => addStack({ name: '', descriptionEn: '', descriptionId: '' })}>
                    <Plus size={12} /> Add
                  </Button>
                </div>
                <div className="space-y-4">
                  {stackFields.map((f, i) => (
                    <div key={f.id} className="rounded-lg border border-line p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-subtle">Tech #{i + 1}</span>
                        <Button type="button" size="sm" variant="danger" onClick={() => removeStack(i)}><Minus size={12} /></Button>
                      </div>
                      <Input label="Name" {...register(`stack.${i}.name` as never)} />
                      <Input label="Description (EN)" {...register(`stack.${i}.descriptionEn` as never)} />
                      <Input label="Description (ID)" {...register(`stack.${i}.descriptionId` as never)} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </Tabs>

      <SaveFeedback error={mutation.isError} />
      <div className="flex justify-end gap-3 pt-4 border-t border-line">
        <Button type="submit" loading={isSubmitting || mutation.isPending}>
          {isEdit ? 'Save Changes' : 'Create Project'}
        </Button>
      </div>
    </form>
  )
}
