import { projectsApi } from '@/api/projects'
import { timelineApi, skillsApi, testimonialsApi } from '@/api/content'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState, LoadingState, QueryNotice } from '@/components/ui/ContentState'
import { PageHeader } from '@/components/ui/PageHeader'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, CalendarDays, ExternalLink, Folder, Image, Layers, MessageCircle, Plus, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DashboardPage() {
  const projects = useQuery({ queryKey: ['projects'], queryFn: projectsApi.list })
  const timeline = useQuery({ queryKey: ['timeline'], queryFn: timelineApi.list })
  const skills = useQuery({ queryKey: ['skills'], queryFn: skillsApi.list })
  const testimonials = useQuery({ queryKey: ['testimonials'], queryFn: testimonialsApi.list })
  const queries = [projects, timeline, skills, testimonials]
  const stats = [
    { label: 'Projects', value: projects.data?.length, icon: Folder, to: '/projects' },
    { label: 'Career Entries', value: timeline.data?.length, icon: CalendarDays, to: '/timeline' },
    { label: 'Skill Categories', value: skills.data?.length, icon: Layers, to: '/skills' },
    { label: 'Testimonials', value: testimonials.data?.length, icon: MessageCircle, to: '/testimonials' },
  ]
  const recentProjects = [...(projects.data ?? [])].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).slice(0, 5)
  return (
    <div>
      <PageHeader title="Dashboard" description="Overview konten portfolio kamu." action={<Link className="ui-button ui-button-primary" to="/projects?new=true"><Plus size={15} />New Project</Link>} />
      <section className="welcome-panel">
        <div><h2>Welcome back, Herlan.</h2><p>Your next great project starts here.</p></div>
        <div className="paper-art" aria-hidden="true"><span /><span /><span /></div>
      </section>
      <QueryNotice error={queries.some(query => query.isError)} retry={() => { queries.forEach(query => { void query.refetch() }) }} />
      <div className="stats-grid">
        {stats.map(({ label, value, icon: Icon, to }) => <Link key={label} to={to} className="ui-card stat-card hover:border-[#a6c2b1] transition-colors"><Icon size={23} strokeWidth={1.5} /><div><p>{label}</p><span className="stat-value">{value ?? '—'}</span></div></Link>)}
      </div>
      <div className="dashboard-columns">
        <Card>
          <div className="section-heading"><h2>Recent Projects</h2><Link className="text-link" to="/projects">View all<ArrowRight size={13} /></Link></div>
          <table className="project-table">
            <thead><tr><th scope="col">Project</th><th scope="col" className="stack-column">Stack</th><th scope="col">Status</th></tr></thead>
            <tbody>{recentProjects.map(project => <tr key={project.id}>
              <td><Link to={`/projects?edit=${project.id}`} className="project-name hover:underline">{project.titleEn}</Link><p className="project-category">{project.categoryEn}</p></td>
              <td className="stack-column"><div className="flex flex-wrap gap-1">{project.stack.slice(0, 2).map(item => <Badge key={item.name}>{item.name}</Badge>)}</div></td>
              <td><Badge variant={project.inDevelopment ? 'warning' : 'success'}>{project.inDevelopment ? 'In development' : 'Completed'}</Badge></td>
            </tr>)}</tbody>
          </table>
          {projects.isLoading ? <LoadingState /> : projects.isError ? <EmptyState icon={Folder} title="Projects unavailable" description="Coba muat ulang untuk melihat project terbaru kamu." /> : !recentProjects.length && <EmptyState icon={Folder} title="No projects yet." description="Add your first project to get started." action={<Link className="ui-button ui-button-primary" to="/projects?new=true"><Plus size={14} />Add your first project</Link>} />}
        </Card>
        <aside className="dashboard-aside">
          <Card><div className="section-heading mb-1"><h2>Quick access</h2></div>
            {[{ to: '/about', icon: UserRound, label: 'Edit profile' }, { to: '/skills', icon: Layers, label: 'Manage skills' }, { to: '/media', icon: Image, label: 'Upload media' }].map(({ to, icon: Icon, label }) => <Link className="quick-link" key={to} to={to}><Icon size={18} strokeWidth={1.5} />{label}<ArrowRight size={15} /></Link>)}
          </Card>
          <div className="portfolio-note"><h3>Portfolio, thoughtfully curated.</h3><a className="text-link" href="https://herlanmustopa.com" target="_blank" rel="noreferrer">View portfolio<ExternalLink size={13} /></a></div>
        </aside>
      </div>
    </div>
  )
}
