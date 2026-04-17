import { aboutApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Tabs } from '@/components/ui/Tabs'
import { Textarea } from '@/components/ui/Textarea'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

export default function AboutPage() {
  const qc = useQueryClient()
  const { data } = useQuery({ queryKey: ['about'], queryFn: aboutApi.get })
  const { register, reset, handleSubmit, formState: { isSubmitting, isDirty } } = useForm()

  useEffect(() => { if (data) reset(data) }, [data, reset])

  const mutation = useMutation({
    mutationFn: aboutApi.update,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['about'] }),
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-zinc-100">About / Profile</h1>
      </div>

      <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="max-w-3xl space-y-6">
        <Tabs tabs={[{ id: 'en', label: '🇬🇧 English' }, { id: 'id', label: '🇮🇩 Indonesia' }]}>
          {(tab) => (
            <Textarea
              label="Description"
              {...register(tab === 'en' ? 'descriptionEn' : 'descriptionId')}
              rows={8}
              placeholder="Write about yourself..."
            />
          )}
        </Tabs>
        <Input label="CV / Resume URL" {...register('cvUrl')} placeholder="https://..." />

        <div className="flex justify-end pt-2">
          <Button type="submit" loading={isSubmitting} disabled={!isDirty}>
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  )
}
