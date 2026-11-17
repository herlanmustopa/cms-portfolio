import { projectsApi } from '@/api/projects'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState, LoadingState, QueryNotice, SaveFeedback } from '@/components/ui/ContentState'
import { Modal } from '@/components/ui/Modal'
import { PageHeader } from '@/components/ui/PageHeader'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Folder, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Project } from '@/types'
import { ProjectForm } from './ProjectForm'

export default function ProjectsPage() {
  const qc = useQueryClient()
  const query = useQuery({ queryKey: ['projects'], queryFn: projectsApi.list })
  const projects = query.data ?? []
  const [params, setParams] = useSearchParams()
  const [editing, setEditing] = useState<Project | null | 'new'>(null)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const selected = editing ?? (params.has('new') ? 'new' : projects.find(project => project.id === params.get('edit')) ?? null)
  const close = () => { setEditing(null); setParams({}, { replace: true }) }
  const deleteMutation = useMutation({ mutationFn: projectsApi.remove, onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }) })
  const filtered = projects.filter(project => {
    const matches = `${project.titleEn} ${project.categoryEn} ${project.stack.map(item => item.name).join(' ')}`.toLowerCase().includes(search.toLowerCase())
    return matches && (status === 'all' || (status === 'development' ? project.inDevelopment : !project.inDevelopment))
  })
  return (
    <div>
      <PageHeader title="Projects" description="A collection of the things you've brought to life." action={<Button onClick={() => setEditing('new')}><Plus size={15} />New Project</Button>} />
      <QueryNotice error={query.isError} retry={() => { void query.refetch() }} />
      <SaveFeedback error={deleteMutation.isError} />
      <div className="ui-card !p-0 overflow-hidden">
        <div className="list-toolbar">
          <label className="search-input"><Search size={16} /><input aria-label="Search projects" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search projects…" /></label>
          <div className="flex items-center gap-3"><span className="text-[11px] text-subtle">{projects.length} projects</span><select aria-label="Filter project status" className="filter-select" value={status} onChange={event => setStatus(event.target.value)}><option value="all">All statuses</option><option value="completed">Completed</option><option value="development">In development</option></select></div>
        </div>
        {query.isLoading ? <LoadingState /> : !query.isError && filtered.map(project => (
          <div key={project.id} className="project-list-row">
            {project.image ? <img src={project.image} alt={project.titleEn} className="project-thumb" loading="lazy" /> : <div className="project-thumb project-thumb-placeholder"><Folder size={25} strokeWidth={1.5} /></div>}
            <div className="flex-1 min-w-[110px]">
              <button className="text-sm font-semibold text-ink-strong text-left hover:text-accent" onClick={() => setEditing(project)}>{project.titleEn}</button>
              <p className="text-[11px] text-subtle mt-1">{project.categoryEn}</p>
              <div className="flex gap-1 mt-3 flex-wrap">{project.stack.slice(0, 4).map(item => <Badge key={item.name}>{item.name}</Badge>)}{project.stack.length > 4 && <Badge>+{project.stack.length - 4}</Badge>}</div>
            </div>
            <div className="project-row-actions">
              <Badge variant={project.inDevelopment ? 'warning' : 'success'}>{project.inDevelopment ? 'In development' : 'Completed'}</Badge>
              <Button variant="ghost" size="sm" aria-label={`Edit ${project.titleEn}`} onClick={() => setEditing(project)}><Pencil size={14} /></Button>
              <Button variant="ghost" size="sm" aria-label={`Delete ${project.titleEn}`} disabled={deleteMutation.isPending} className="hover:!text-red-400" onClick={() => { if (confirm('Hapus project ini?')) deleteMutation.mutate(project.id) }}><Trash2 size={14} /></Button>
            </div>
          </div>
        ))}
        {!query.isLoading && !query.isError && !filtered.length && <EmptyState icon={Folder} title={projects.length ? 'No matching projects.' : 'Good work deserves a place.'} description={projects.length ? 'Try a different keyword or change the status filter.' : 'Add your first project and start telling the story behind your work.'} action={projects.length ? <Button variant="secondary" onClick={() => { setSearch(''); setStatus('all') }}>Clear filters</Button> : <Button onClick={() => setEditing('new')}><Plus size={14} />Add your first project</Button>} />}
      </div>
      <Modal open={selected !== null} onClose={close} title={selected === 'new' ? 'New Project' : `Edit: ${selected?.titleEn ?? ''}`} size="xl">
        <ProjectForm key={selected === 'new' ? 'new' : selected?.id} project={selected === 'new' ? undefined : selected ?? undefined} onSuccess={() => { close(); void qc.invalidateQueries({ queryKey: ['projects'] }) }} />
      </Modal>
    </div>
  )
}
