import { chapters } from '../../data/chapters'

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Hermite smoothstep: 0 → 1 between edge0 and edge1. */
export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/** Index of the chapter that contains the given story progress. */
export function chapterIndexAt(progress: number) {
  const i = chapters.findIndex((c) => progress >= c.start && progress < c.end)
  return i === -1 ? chapters.length - 1 : i
}

/** Animation phases derived from chapter boundaries. */
export function phases(p: number) {
  const [core, layers, eco, vision] = chapters
  return {
    /** 0→1 as the core appears */
    appear: smoothstep(core.start, core.start + (core.end - core.start) * 0.5, p),
    /** 0→1 as layers separate */
    explode: smoothstep(layers.start, layers.end, p),
    /** 0→1 as modules move out to the ecosystem */
    ecosystem: smoothstep(eco.start, eco.end, p),
    /** 0→1 as everything reassembles */
    vision: smoothstep(vision.start, vision.end - 0.05, p),
  }
}
