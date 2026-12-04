import { PageGuide, PageGuideLayout } from './PageGuide'
import { Layout, Hero, CTA, FAQ, PageJsonLd, jsonLd, whatsappLink } from '../app/layout'
import { Body } from './Rich'
import { cityByKey, cityPath } from '../lib/cities'

const SITE = 'https://www.onlinenikahservices.com'

export function cityMetadata({ key, title, description }) {
  const path = cityPath(key)
  return { title: { absolute: title }, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: 'website' } }
}

export function CityPage({ c }) {
  const city = cityByKey[c.key]
  const path = cityPath(c.key)
  const h1 = c.opening?.title || `Online Nikah and Court Marriage in ${city.name}`
  // City pages (owner, 30 Nov 2026): Islamabad uses 0333-1127836, Rawalpindi 0333-1127831.
  const cityWa = c.key === 'islamabad' ? '923331127836' : c.key === 'rawalpindi' ? '923331127831' : '923331127835'
  const waMsg = c.opening ? `Hello, I would like to ask about online Nikah services in ${city.name}.` : `Hello, I would like to ask about online Nikah or court marriage in ${city.name}.`
  const wa = cityWa === '923331127835' ? whatsappLink(waMsg) : `https://wa.me/${cityWa}?text=${encodeURIComponent(waMsg)}`
  const service = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${SITE}${path}#service`,
    name: h1,
    description: c.description,
    url: `${SITE}${path}`,
    serviceType: c.opening ? ['Online Nikah', 'Nikah registration assistance'] : ['Online Nikah', 'Court marriage', 'Nikah registration assistance'],
    areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'AdministrativeArea', name: `${city.province}, Pakistan` } },
    provider: { '@id': `${SITE}/#organization` },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://wa.me/${cityWa}` },
  }
  const sectionId = i => c.showPageGuide ? `nikah-topic-${i + 1}` : undefined
  const guide = c.showPageGuide ? <PageGuide entries={[[ 'details', c.opening.bodyHeading ], ...c.sections.map((s,i) => [sectionId(i),s.title]), ['nikah-questions', `${city.name} Online Nikah FAQs`]]} /> : null
  const content = <>
    <section className="intro-band" id="details"><div><p className="eyebrow">{city.name} at a glance</p><h2>{c.opening?.bodyHeading || c.intro[0]}</h2></div>{c.opening ? <div className="prose">{c.opening.paragraphs.map(text => <p key={text}>{text}</p>)}</div> : <p>{c.intro[1]}</p>}</section>
    {c.sections.map((s, i) => <section className="content-section split-section guide-section" key={s.title}><div><p className="eyebrow">{String(i + 1).padStart(2, '0')} / {s.eyebrow}</p><h2 id={sectionId(i)}>{s.title}</h2></div><div className="prose"><Body blocks={s.body} /></div></section>)}
    <section className="city-section"><div className="section-title"><p className="eyebrow">Nearby</p><h2>Other Cities We Serve</h2><p className="section-lead">Every city page explains the local registration framework. See the full list on the <a className="text-link" href="/pakistan/#cities">Pakistan page</a>.</p></div><div className="city-grid">{c.siblings.map((k) => { const s = cityByKey[k]; return <article key={k}><div><span className="city-pin">{s.name.slice(0, 1)}</span><h3>{s.name}</h3></div><p>{s.blurb}</p><a href={cityPath(k)}>Online Nikah in {s.name} <span>↗</span></a></article> })}</div></section>
    <section className="content-section faq-section"><div className="section-title"><p className="eyebrow">Questions</p><h2 id={c.showPageGuide ? 'nikah-questions' : undefined}>{c.showPageGuide ? `${city.name} Online Nikah FAQs` : `${city.name}: Questions People Ask`}</h2></div><FAQ items={c.faq} /></section>
    <section className="cta-band"><p className="eyebrow">Next step</p><h2>Tell Us About Your {city.name} Matter.</h2><p>Send the city, where each of you lives and what you need the papers for. We reply on WhatsApp with the steps that apply and our fees in writing.</p><CTA href={wa} children="Ask on WhatsApp" /></section>
  </>
  return <Layout><main>
    <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/pakistan/">Pakistan</a><span aria-hidden="true">›</span><span>{city.name}</span></nav>
    <Hero rawTitle eyebrow={`${city.name.toUpperCase()} · ${city.province.toUpperCase()}`} title={h1} image={c.image || '/hero-pakistan.webp'} imageAlt={c.imageAlt} actions={<><CTA href={wa} children="Ask on WhatsApp" /><CTA href="#details" outline children="Read the guide" /></>}>{c.opening ? <><h2>{c.opening.h2}</h2><p>{c.opening.offer}</p></> : <p>{c.lead}</p>}</Hero>
    <PageGuideLayout guide={guide}>{content}</PageGuideLayout>
  </main>
  <PageJsonLd breadcrumb={[['Home', '/'], ['Pakistan', '/pakistan/'], [city.name, path]]} faq={c.faq} />{jsonLd(service)}
  </Layout>
}
