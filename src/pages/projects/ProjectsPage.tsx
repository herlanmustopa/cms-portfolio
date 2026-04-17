import { projectsApi } from '@/api/projects'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '@/types'
import { ProjectForm } from './ProjectForm'

export default function ProjectsPage() {
  const qc = useQueryClient()
  const { data: projects = [], isLoading } = useQuery({ queryKey: ['projects'], queryFn: projectsApi.list })
  const [editing, setEditing] = useState<Project | null | 'new'>(null)

  const deleteMutation = useMutation({
    mutationFn: projectsApi.remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Projects</h1>
          <p className="text-sm text-zinc-500 mt-0.5">{projects.length} project terdaftar</p>
        </div>
        <Button onClick={() => setEditing('new')} className="gap-2">
          <Plus size={16} /> New Project
        </Button>
      </div>

      {isLoading ? (
        <div className="text-zinc-500 text-sm">Loading...</div>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
              <img src={p.image} alt={p.titleEn} className="w-20 h-14 object-cover rounded-lg bg-zinc-800 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium text-zinc-100 truncate">{p.titleEn}</p>
                  {p.inDevelopment && <Badge variant="warning">In Dev</Badge>}
                </div>
                <p className="text-xs text-zinc-500 truncate">{p.categoryEn}</p>
                <div className="flex gap-1 mt-2 flex-wrap">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s.name} className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded">{s.name}</span>
                  ))}
                  {p.stack.length > 4 && <span className="text-xs text-zinc-600">+{p.stack.length - 4}</span>}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button variant="ghost" size="sm" onClick={() => setEditing(p)}>
                  <Pencil size={14} />
                </Button>
                <Button
                  variant="danger" size="sm"
                  onClick={() => { if (confirm('Hapus project ini?')) deleteMutation.mutate(p.id) }}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
          ))}
          {!projects.length && (
            <div className="text-center py-16 text-zinc-500">
              <p className="mb-4">Belum ada project</p>
              <Button onClick={() => setEditing('new')}><Plus size={16} /> Tambah Project</Button>
            </div>
          )}
        </div>
      )}

      <Modal
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === 'new' ? 'New Project' : `Edit: ${(editing as Project)?.titleEn}`}
        size="xl"
      >
        <ProjectForm
          project={editing === 'new' ? undefined : (editing as Project)}
          onSuccess={() => { setEditing(null); qc.invalidateQueries({ queryKey: ['projects'] }) }}
        />
      </Modal>
    </div>
  )
}
