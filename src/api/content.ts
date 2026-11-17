import { api } from '@/lib/axios'
import { stripMeta } from '@/lib/utils'
import type { About, Contact, Skill, Testimonial, Timeline } from '@/types'

export const timelineApi = {
  list: () => api.get<Timeline[]>('/timeline').then((r) => r.data),
  create: (d: Partial<Timeline>) => api.post<Timeline>('/timeline', d).then((r) => r.data),
  update: (id: string, d: Partial<Timeline>) => api.patch<Timeline>(`/timeline/${id}`, stripMeta(d)).then((r) => r.data),
  remove: (id: string) => api.delete(`/timeline/${id}`).then((r) => r.data),
}

export const skillsApi = {
  list: () => api.get<Skill[]>('/skills').then((r) => r.data),
  create: (d: Partial<Skill>) => api.post<Skill>('/skills', d).then((r) => r.data),
  update: (id: string, d: Partial<Skill>) => api.patch<Skill>(`/skills/${id}`, stripMeta(d)).then((r) => r.data),
  remove: (id: string) => api.delete(`/skills/${id}`).then((r) => r.data),
}

export const testimonialsApi = {
  list: () => api.get<Testimonial[]>('/testimonials').then((r) => r.data),
  create: (d: Partial<Testimonial>) => api.post<Testimonial>('/testimonials', d).then((r) => r.data),
  update: (id: string, d: Partial<Testimonial>) => api.patch<Testimonial>(`/testimonials/${id}`, stripMeta(d)).then((r) => r.data),
  remove: (id: string) => api.delete(`/testimonials/${id}`).then((r) => r.data),
}

export const aboutApi = {
  get: () => api.get<About>('/about').then((r) => r.data),
  update: (d: Partial<About>) => api.put<About>('/about', stripMeta(d)).then((r) => r.data),
}

export const contactApi = {
  get: () => api.get<Contact>('/contact').then((r) => r.data),
  update: (d: Partial<Contact>) => api.put<Contact>('/contact', stripMeta(d)).then((r) => r.data),
}

export const mediaApi = {
  list: () => api.get<{ public_id: string; secure_url: string; format: string }[]>('/media').then((r) => r.data),
  upload: (file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post('/media/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data)
  },
  remove: (publicId: string) => api.delete(`/media/${encodeURIComponent(publicId)}`).then((r) => r.data),
}
