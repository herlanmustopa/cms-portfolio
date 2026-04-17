import { projectsApi } from '@/api/projects'
import { timelineApi, skillsApi, testimonialsApi } from '@/api/content'
import { Card } from '@/components/ui/Card'
import { useQuery } from '@tanstack/react-query'
import { Briefcase, Clock, MessageSquare, Wrench } from 'lucide-react'

export default function DashboardPage() {
  const { data: projects } = useQuery({ queryKey: ['projects'], queryFn: projectsApi.list })
  const { data: timeline } = useQuery({ queryKey: ['timeline'], queryFn: timelineApi.list })
  const { data: skills } = useQuery({ queryKey: ['skills'], queryFn: skillsApi.list })
  const { data: testimonials } = useQuery({ queryKey: ['testimonials'], queryFn: testimonialsApi.list })

  const stats = [
    { label: 'Projects', value: projects?.length ?? '—', icon: Briefcase, color: 'text-violet-400' },
    { label: 'Career Entries', value: timeline?.length ?? '—', icon: Clock, color: 'text-blue-400' },
    { label: 'Skill Categories', value: skills?.length ?? '—', icon: Wrench, color: 'text-green-400' },
    { label: 'Testimonials', value: testimonials?.length ?? '—', icon: MessageSquare, color: 'text-amber-400' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-100 mb-1">Dashboard</h1>
      <p className="text-sm text-zinc-500 mb-8">Overview konten portfolio kamu</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="flex items-center gap-4">
            <div className={`p-2.5 rounded-xl bg-zinc-800 ${color}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-zinc-100">{value}</p>
              <p className="text-xs text-zinc-500">{label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="text-sm font-semibold text-zinc-300 mb-4">Recent Projects</h2>
        <div className="space-y-3">
          {projects?.slice(0, 5).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0">
              <div>
                <p className="text-sm font-medium text-zinc-100">{p.titleEn}</p>
                <p className="text-xs text-zinc-500">{p.categoryEn}</p>
              </div>
              {p.inDevelopment && (
                <span className="text-xs bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded-full">In Dev</span>
              )}
            </div>
          ))}
          {!projects?.length && <p className="text-sm text-zinc-500">No projects yet</p>}
        </div>
      </Card>
    </div>
  )
}
