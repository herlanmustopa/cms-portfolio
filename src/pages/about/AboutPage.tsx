import { aboutApi } from '@/api/content'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Tabs } from '@/components/ui/Tabs'
import { Textarea } from '@/components/ui/Textarea'
import { LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { PageHeader } from '@/components/ui/PageHeader'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FileText, Save, UserRound } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

export default function AboutPage() {
  const qc = useQueryClient()
  const query = useQuery({ queryKey: ['about'], queryFn: aboutApi.get })
  const { register, reset, handleSubmit, formState: { isDirty } } = useForm()
  useEffect(() => { if (query.data) reset(query.data) }, [query.data, reset])
  const mutation = useMutation({
    mutationFn: aboutApi.update,
    onSuccess: (saved) => { qc.setQueryData(['about'], saved); reset(saved) },
  })
  return <div>
    <PageHeader title="About / Profile" description="Tell your story, in your own words." />
    <QueryNotice error={query.isError} retry={() => { void query.refetch() }} />
    {query.isLoading ? <LoadingState /> : <form onSubmit={handleSubmit(data => mutation.mutate(data))} className="content-form space-y-5">
      <section className="form-panel">
        <div className="flex items-center gap-3 mb-5"><span className="avatar"><UserRound size={17} /></span><div><h2>Your story</h2><p className="text-xs text-subtle">Introduce the person behind the work.</p></div></div>
        <Tabs tabs={[{ id: 'en', label: 'English' }, { id: 'id', label: 'Indonesia' }]}>{tab => <Textarea key={tab} label={tab === 'en' ? 'Description (EN)' : 'Description (ID)'} {...register(tab === 'en' ? 'descriptionEn' : 'descriptionId')} rows={9} placeholder="A little about you, your experience, and what drives you…" />}</Tabs>
      </section>
      <section className="form-panel">
        <div className="flex items-center gap-2 mb-2"><FileText size={16} className="text-accent" /><h2>Resume</h2></div>
        <p>Make your latest CV available from your portfolio.</p>
        <Input label="CV / Resume URL" type="url" {...register('cvUrl')} placeholder="https://…" />
      </section>
      <SaveFeedback error={mutation.isError} success={mutation.isSuccess && !isDirty} />
      <div className="form-actions"><span>{isDirty ? 'You have unsaved changes.' : 'Your profile, thoughtfully put together.'}</span><Button type="submit" loading={mutation.isPending} disabled={!isDirty || query.isError}><Save size={14} />Save Changes</Button></div>
    </form>}
  </div>
}
