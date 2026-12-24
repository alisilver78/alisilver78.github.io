export type Language = 'en' | 'fa'

export interface Metric {
  value: number
  suffix: string
  label: string
  exact: string
}

export interface Project {
  name: string
  bullets: string[]
}

export interface Role {
  company: string
  title: string
  period: string
  note?: string
  projects?: Project[]
  bullets?: string[]
}

export interface SkillGroup {
  name: string
  items: string[]
}

export type StackGroup = 'service' | 'messaging' | 'cache' | 'data'

export interface StackNode {
  id: string
  label: string
  group: StackGroup
}

export interface Education {
  school: string
  period: string
  degree: string
}

export interface Contact {
  email: string
  phone: string
  linkedin: string
  github: string
}

export interface CVData {
  name: string
  role: string
  location: string
  availability: string
  statement: string
  summary: string
  metrics: Metric[]
  roles: Role[]
  skillGroups: SkillGroup[]
  stackNodes: StackNode[]
  education: Education[]
  recognition: string[]
  contact: Contact
  pdfLabel: string
  printLabel: string
  nav: Record<string, string>
}
