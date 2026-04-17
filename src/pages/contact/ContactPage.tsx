import { contactApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

export default function ContactPage() {
  const qc = useQueryClient()
  const { data } = useQuery({ queryKey: ['contact'], queryFn: contactApi.get })
  const { register, reset, handleSubmit, formState: { isSubmitting, isDirty } } = useForm()

  useEffect(() => { if (data) reset(data) }, [data, reset])

  const mutation = useMutation({
    mutationFn: contactApi.update,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['contact'] }); reset(data) },
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-100">Contact & Social Links</h1>
        <p className="text-sm text-zinc-500 mt-0.5">Satu sumber untuk semua info kontak di portfolio</p>
      </div>

      <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="max-w-2xl">
        <Card className="space-y-4">
          <h2 className="text-sm font-semibold text-zinc-300 mb-2">Contact Info</h2>
          <Input label="Email" type="email" {...register('email')} />
          <Input label="Phone" {...register('phone')} placeholder="+62 811-xxxx-xxxx" />
          <Input label="WhatsApp" {...register('whatsapp')} placeholder="628119xxxxxx" />
        </Card>

        <Card className="space-y-4 mt-4">
          <h2 className="text-sm font-semibold text-zinc-300 mb-2">Social Links</h2>
          <Input label="GitHub URL" {...register('github')} placeholder="https://github.com/..." />
          <Input label="LinkedIn URL" {...register('linkedin')} placeholder="https://linkedin.com/in/..." />
          <Input label="Twitter / X URL" {...register('twitter')} placeholder="https://x.com/..." />
        </Card>

        <div className="flex justify-end mt-6">
          <Button type="submit" loading={isSubmitting} disabled={!isDirty}>
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  )
}
