import { Layout, Hero, CTA, FAQ, PageJsonLd, jsonLd, whatsappLink, SupportingImages, headingCase } from '../app/layout'
import { Body, rich } from './Rich'

const SITE = 'https://www.onlinenikahservices.com'
export const UPDATED = { iso: '2026-11-30', label: '30 November 2026' }
export const REVIEWER = { name: 'Fiaz Ahmed Khakh', title: 'Advocate Supreme Court of Pakistan' }
export const SOURCES = [
  ['Muslim Family Laws Ordinance 1961 (Pakistan Code)', 'https://pakistancode.gov.pk/'],
  ['National Database and Registration Authority (NADRA)', 'https://www.nadra.gov.pk/'],
]

export function countryMetadata(p) {
  const path = `/${p.slug}/`
  if (p.legacy) return { title: `Online Nikah in ${p.name}`, description: p.description, alternates: { canonical: path }, openGraph: { title: `Online Nikah in ${p.name}`, description: p.description, url: path, type: 'website' } }
  return { title: { absolute: p.title }, description: p.description, alternates: { canonical: path }, openGraph: { title: p.title, description: p.description, url: path, type: 'website' } }
}

// The opening of the two pages that ranked before the November 2026 update (UK, Canada).
// Kept word for word so their title, H1 and first ~270 words do not change.
function LegacyOpening({ p }) {
  return <>
    <section className="intro-band"><div><p className="eyebrow">A Considered Starting Point</p><h2>{p.angle}</h2><h3>Procedure, Documents and Registration Questions Reviewed Before The Ceremony</h3></div><p>{p.lead}</p></section>
    <section className="content-section split-section"><div><p className="eyebrow">01 / Scope</p><h2>What We Can Help You Understand</h2></div><div className="prose"><p>Every enquiry starts with a private conversation about where each person lives, the proposed ceremony, identity and consent, witnesses, Mehr and what you need the documents for. This helps avoid treating a religious ceremony and a government process as interchangeable.</p><p>Where Pakistan-based arrangements are relevant, we can explain the likely sequence and which details need checking. Translation, attestation, immigration evidence and recognition in another country are separate, case-specific steps. We do not promise automatic validity or acceptance by any authority.</p><a className="text-link" href="/contact-us/">Ask about your circumstances <span>↗</span></a></div></section>
    <SupportingImages />
    <section className="process-section"><div className="section-title"><p className="eyebrow">02 / The process</p><h2>Clarity Before A Ceremony Date.</h2></div><div className="process-grid">{[['01', 'Share the outline', 'Tell us where you both live, your preferred timing and what you hope to achieve.'], ['02', 'Review the essentials', 'We discuss identity, consent, witnesses, Mehr and any document or translation questions.'], ['03', 'Agree the route', 'You receive a clear explanation of the ceremony and any separate registration or document steps.'], ['04', 'Prepare carefully', 'We coordinate the agreed arrangements and keep the distinction between each stage visible.']].map(x => <div className="process-item" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></section>
  </>
}

function Section({ s, n }) {
  const num = `${String(n).padStart(2, '0')} / ${s.eyebrow}`
  if (s.layout === 'steps') return <section className="process-section"><div className="section-title"><p className="eyebrow">{num}</p><h2>{s.title}</h2>{s.lead && <p className="section-lead">{rich(s.lead)}</p>}</div><div className="process-grid">{s.steps.map((x, i) => <div className="process-item" key={x[0]}><span>{String(i + 1).padStart(2, '0')}</span><h3>{x[0]}</h3><p>{rich(x[1])}</p></div>)}</div></section>
  if (s.layout === 'wide') return <section className="content-section wide-section"><div className="section-title"><p className="eyebrow">{num}</p><h2>{s.title}</h2></div><div className="prose"><Body blocks={s.body} /></div></section>
  return <section className="content-section split-section guide-section"><div><p className="eyebrow">{num}</p><h2>{s.title}</h2></div><div className="prose"><Body blocks={s.body} /></div></section>
}

export function CountryGuide({ p }) {
  const path = `/${p.slug}/`
  const h1 = p.legacy ? headingCase(`Online Nikah for residents of ${p.name}`) : p.h1
  const wa = whatsappLink(p.wa)
  const first = p.legacy ? 3 : 1
  const service = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${SITE}${path}#service`,
    name: p.serviceName,
    description: p.description,
    url: `${SITE}${path}`,
    serviceType: ['Online Nikah', 'Proxy Nikah through power of attorney', 'Nikah registration assistance'],
    areaServed: { '@type': 'Country', name: p.name },
    provider: { '@id': `${SITE}/#organization` },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: 'https://wa.me/923331127830' },
  }
  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE}${path}#webpage`,
    url: `${SITE}${path}`,
    name: p.legacy ? `Online Nikah in ${p.name}` : p.title,
    inLanguage: 'en-GB',
    dateModified: UPDATED.iso,
    about: { '@id': `${SITE}${path}#service` },
    publisher: { '@id': `${SITE}/#organization` },
    reviewedBy: { '@type': 'Person', name: REVIEWER.name, jobTitle: REVIEWER.title },
  }
  return <Layout><main>
    <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><span>{p.name}</span></nav>
    <Hero rawTitle eyebrow={p.eyebrow || p.name.toUpperCase()} title={h1} image={p.image} imageAlt={p.imageAlt} actions={<><CTA href={wa} children={p.legacy ? 'Start with WhatsApp' : 'Ask on WhatsApp'} /><CTA href="#details" outline children="Read the guide" /></>}><p>{p.lead}</p></Hero>
    <div id="details">
      {p.legacy ? <LegacyOpening p={p} /> : <section className="intro-band"><div><p className="eyebrow">{p.intro[0]}</p><h2>{p.intro[1]}</h2></div><p>{rich(p.intro[2])}</p></section>}
      {p.sections.map((s, i) => <Section s={s} n={first + i} key={s.title} />)}
      <section className="content-section faq-section"><div className="section-title"><p className="eyebrow">Questions</p><h2>{p.faqTitle}</h2></div><FAQ items={p.faq} /></section>
      <aside className="credit-block" aria-label="Review and sources">
        <div><p className="footer-heading">Review</p><p>Reviewed by <strong>{REVIEWER.name}</strong>, {REVIEWER.title} · Published by <strong>Online Nikah Services</strong> · Last updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time></p><p>General guidance on the Pakistani side of the marriage only. Rules abroad change; confirm them with the official authority before you apply.</p></div>
        <div><p className="footer-heading">Official sources</p>{SOURCES.map(([l, u]) => <p key={u}><a href={u} target="_blank" rel="noopener">{l}</a></p>)}</div>
      </aside>
      <section className="cta-band"><p className="eyebrow">Next step</p><h2>{p.cta[0]}</h2><p>{p.cta[1]}</p><CTA href={wa} children="Ask on WhatsApp" /></section>
    </div>
  </main>
  <PageJsonLd breadcrumb={[['Home', '/'], [p.name, path]]} faq={p.faq} />{jsonLd(service)}{jsonLd(webpage)}
  </Layout>
}
