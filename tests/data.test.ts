import { describe, it, expect } from 'vitest'
import { company, navLinks, hero, about, services } from '../src/data/company'
import { chapters } from '../src/data/chapters'
import { layers } from '../src/data/technology'
import { products } from '../src/data/products'
import { visionSection } from '../src/data/vision'

describe('Data files load without errors', () => {
  it('company has required fields', () => {
    expect(company.shortName).toBeTruthy()
    expect(company.legalName).toContain('Draitek')
    expect(company.registrationNo).toBeTruthy()
  })

  it('navLinks has at least 3 items', () => {
    expect(navLinks.length).toBeGreaterThanOrEqual(3)
    navLinks.forEach((l) => expect(l.href).toMatch(/^#/))
  })

  it('hero has titles', () => {
    expect(hero.title).toBeTruthy()
    expect(hero.subtitle).toBeTruthy()
  })

  it('chapters cover 0–1 range without gaps', () => {
    expect(chapters[0].start).toBe(0)
    expect(chapters[chapters.length - 1].end).toBe(1)
    for (let i = 1; i < chapters.length; i++) {
      expect(chapters[i].start).toBe(chapters[i - 1].end)
    }
  })

  it('layers has at least 3 entries', () => {
    expect(layers.length).toBeGreaterThanOrEqual(3)
  })

  it('products each have id, name and description', () => {
    expect(products.length).toBeGreaterThanOrEqual(2)
    products.forEach((p) => {
      expect(p.id).toBeTruthy()
      expect(p.name).toBeTruthy()
      expect(p.description).toBeTruthy()
    })
  })

  it('about has stats', () => {
    expect(about.stats.length).toBeGreaterThanOrEqual(1)
  })

  it('services is not empty', () => {
    expect(services.length).toBeGreaterThanOrEqual(1)
  })

  it('visionSection has pillars', () => {
    expect(visionSection.pillars.length).toBeGreaterThanOrEqual(2)
  })
})
