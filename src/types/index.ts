export interface Project {
  id: string
  slug: string
  titleEn: string; titleId: string
  categoryEn: string; categoryId: string
  overviewEn: string; overviewId: string
  roleEn: string; roleId: string
  highlightsEn: string[]; highlightsId: string[]
  image: string; galleryImages: string[]
  stack: { name: string; descriptionEn: string; descriptionId: string }[]
  liveLink?: string; githubLink?: string; articleLink?: string
  inDevelopment: boolean; order: number
  createdAt: string; updatedAt: string
}

export interface Timeline {
  id: string
  titleEn: string; titleId: string
  company: string
  dateEn: string; dateId: string
  descriptionEn: string; descriptionId: string
  logoUrl?: string; order: number
}

export interface Skill {
  id: string
  categoryEn: string; categoryId: string
  icon?: string; items: string[]; order: number
}

export interface Testimonial {
  id: string
  name: string; role: string; company: string; avatarUrl?: string
  contentEn: string; contentId: string; order: number
}

export interface About {
  id: string
  descriptionEn: string; descriptionId: string; cvUrl?: string
  coreValues: { key: string; titleEn: string; titleId: string; descEn: string; descId: string }[]
}

export interface Contact {
  id: string
  email: string; phone?: string; whatsapp?: string
  github?: string; linkedin?: string; twitter?: string
}

export interface AuthUser {
  id: string; email: string; role: string
}
