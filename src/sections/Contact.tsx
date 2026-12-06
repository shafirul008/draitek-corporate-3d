import { company, contactSection } from '../data/company'
import { Container, SectionHeader } from '../components/layout/Section'

export function Contact() {
  const { email, phone, address, hours } = company.contact
  const details = [
    { label: 'Email', value: email, href: email ? `mailto:${email}` : undefined },
    { label: 'Phone', value: phone, href: phone ? `tel:${phone.replace(/\s/g, '')}` : undefined },
    { label: 'Address', value: address },
    { label: 'Hours', value: hours },
  ].filter((d) => d.value)

  return (
    <section id="contact" className="relative z-10 bg-navy-950/85 py-28 backdrop-blur-md">
      <Container>
        <div className="glass relative overflow-hidden rounded-[2rem] p-10 md:p-16" data-reveal>
          <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-electric-500/20 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-8">
              <SectionHeader {...contactSection} />
              {email && (
                <a href={`mailto:${email}`} className="btn-primary">{contactSection.cta}</a>
              )}
              {import.meta.env.DEV && !email && (
                <p className="text-sm text-amber-300">Dev note: isikan e-mel syarikat dalam src/data/company.ts untuk paparkan butang hubungi.</p>
              )}
            </div>
            <dl className="space-y-5 self-end">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="text-xs tracking-widest text-slate-500 uppercase">{d.label}</dt>
                  <dd className="mt-1 text-white">
                    {d.href ? <a href={d.href} className="hover:text-electric-300">{d.value}</a> : d.value}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-xs tracking-widest text-slate-500 uppercase">Company</dt>
                <dd className="mt-1 text-white">{company.legalName}</dd>
                <dd className="text-sm text-slate-400">{company.registrationNo}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}
