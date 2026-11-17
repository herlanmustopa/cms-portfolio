import { contactApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { PageHeader } from '@/components/ui/PageHeader'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Mail, Save, Share2 } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

export default function ContactPage() {
  const qc = useQueryClient()
  const query = useQuery({ queryKey: ['contact'], queryFn: contactApi.get })
  const { register, reset, handleSubmit, formState: { isDirty } } = useForm()
  useEffect(() => { if (query.data) reset(query.data) }, [query.data, reset])
  const mutation = useMutation({
    mutationFn: contactApi.update,
    onSuccess: saved => { qc.setQueryData(['contact'], saved); reset(saved) },
  })
  return <div>
    <PageHeader title="Contact & Social" description="Make it easy for the right people to find you." />
    <QueryNotice error={query.isError} retry={() => { void query.refetch() }} />
    {query.isLoading ? <LoadingState /> : <form onSubmit={handleSubmit(data => mutation.mutate(data))} className="content-form">
      <div className="grid lg:grid-cols-2 gap-5">
        <section className="form-panel space-y-5">
          <div><div className="flex gap-2 items-center mb-2"><Mail size={17} className="text-accent" /><h2>Contact information</h2></div><p className="text-xs text-subtle leading-relaxed">Your direct line for new conversations.</p></div>
          <Input label="Email" type="email" {...register('email')} placeholder="hello@example.com" />
          <Input label="Phone" type="tel" {...register('phone')} placeholder="+62 811-xxxx-xxxx" />
          <Input label="WhatsApp" type="tel" {...register('whatsapp')} placeholder="628119xxxxxx" />
        </section>
        <section className="form-panel space-y-5">
          <div><div className="flex gap-2 items-center mb-2"><Share2 size={17} className="text-accent" /><h2>Social links</h2></div><p className="text-xs text-subtle leading-relaxed">Connect your work across the web.</p></div>
          <Input label="GitHub" type="url" {...register('github')} placeholder="https://github.com/…" />
          <Input label="LinkedIn" type="url" {...register('linkedin')} placeholder="https://linkedin.com/in/…" />
          <Input label="Twitter / X" type="url" {...register('twitter')} placeholder="https://x.com/…" />
        </section>
      </div>
      <SaveFeedback error={mutation.isError} success={mutation.isSuccess && !isDirty} />
      <div className="form-actions"><span>{isDirty ? 'You have unsaved changes.' : 'Keep your details up to date.'}</span><Button type="submit" loading={mutation.isPending} disabled={!isDirty || query.isError}><Save size={14} />Save Changes</Button></div>
    </form>}
  </div>
}
