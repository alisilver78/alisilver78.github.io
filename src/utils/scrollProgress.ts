export const scrollProgress = (scrollY: number, maxScroll: number): number => {
  if (maxScroll <= 0) return 0
  const ratio = Math.min(1, Math.max(0, scrollY / maxScroll))
  return ratio * 100
}
