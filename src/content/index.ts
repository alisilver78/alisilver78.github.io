import { cvEn } from './cv.en'
import { cvFa } from './cv.fa'
import type { CVData, Language } from './types'

export type { CVData, Language, Metric, Project, Role, SkillGroup, StackGroup, StackNode, Education, Contact } from './types'

export const cvByLanguage: Record<Language, CVData> = {
  en: cvEn,
  fa: cvFa,
}
