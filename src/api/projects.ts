import { api } from '@/lib/axios'
import { stripMeta } from '@/lib/utils'
import type { Project } from '@/types'

export const projectsApi = {
  list: () => api.get<Project[]>('/projects').then((r) => r.data),
  get: (slug: string) => api.get<Project>(`/projects/${slug}`).then((r) => r.data),
  create: (data: Partial<Project>) => api.post<Project>('/projects', data).then((r) => r.data),
  update: (id: string, data: Partial<Project>) => api.patch<Project>(`/projects/${id}`, stripMeta(data)).then((r) => r.data),
  remove: (id: string) => api.delete(`/projects/${id}`).then((r) => r.data),
  reorder: (ids: string[]) => api.put('/projects/reorder', { ids }).then((r) => r.data),
}
