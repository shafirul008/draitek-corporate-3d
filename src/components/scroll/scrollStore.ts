/**
 * Stor ringkas untuk kemajuan scroll (0–1) dalam bahagian cerita.
 * Ditulis oleh GSAP ScrollTrigger, dibaca oleh scene 3D setiap frame
 * (tanpa re-render React) dan oleh komponen UI melalui subscribe().
 */
type Listener = (progress: number) => void

const listeners = new Set<Listener>()

export const scrollStore = {
  progress: 0,
  set(progress: number) {
    this.progress = progress
    listeners.forEach((l) => l(progress))
  },
  subscribe(listener: Listener) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
