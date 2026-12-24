import type { Language } from '../content'

export const pdfHref = (language: Language): '/Alireza_CV.pdf' | '/Alireza_CV_FA.pdf' =>
  language === 'fa' ? '/Alireza_CV_FA.pdf' : '/Alireza_CV.pdf'
