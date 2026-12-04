import { PageGuide, PageGuideLayout } from '../components/PageGuide'
import Image from 'next/image'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { cities, cityPath } from '../lib/cities'

export const metadata = {
  metadataBase: new URL('https://www.onlinenikahservices.com'),
  title: { default: 'Online Nikah Services | Trusted Remote Nikah Guidance', template: '%s | Online Nikah Services' },
  description: 'Professional guidance for couples arranging an online Nikah, document review and Pakistan-based registration assistance.',
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64 128x128 256x256' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: { type: 'website', siteName: 'Online Nikah Services', title: 'Online Nikah Services', description: 'Thoughtful, practical guidance for your Nikah journey.' },
}
export const viewport = { colorScheme: 'light', themeColor: '#f7f4ed', userScalable: true }
export default function RootLayout({ children }) {
  return <html lang="en-GB"><body>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}

export function headingCase(text='') {
  const lowerWords = new Set(['of','for','and'])
  return String(text).replace(/\b([A-Za-z][A-Za-z'-]*)\b/g, (word) => {
    const lower = word.toLowerCase()
    if (lowerWords.has(lower)) return lower
    return lower.charAt(0).toUpperCase() + lower.slice(1)
  })
}

export const siteConfig = {
  phone: '+92 333 1127835', whatsapp: 'https://wa.me/923331127835',
  }

export function jsonLd(data) { return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} /> }

export const organisationSchema = { '@context': 'https://schema.org', '@type': 'Organization', '@id':'https://www.onlinenikahservices.com/#organization', name: 'Online Nikah Services', url: 'https://www.onlinenikahservices.com', description: 'Online Nikah guidance, document review and Pakistan-based registration assistance.' }

export const websiteSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Online Nikah Services', url: 'https://www.onlinenikahservices.com' }

export const countries = [
  ['Pakistan','/pakistan/'], ['United Arab Emirates','/united-arab-emirates/'], ['Saudi Arabia','/saudi-arabia/'], ['Qatar','/qatar/'], ['United Kingdom','/united-kingdom/'], ['United States','/united-states/'], ['Canada','/canada/']
]

export const services = [['Online Nikah ceremony','/our-services/'], ['Document review','/our-services/'], ['Registration assistance','/our-services/'], ['Overseas document use','/our-services/']]

export function breadcrumbSchema(items) { return { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type':'ListItem', position:index+1, name:item[0], item:`https://www.onlinenikahservices.com${item[1]}` })) } }

export function PageJsonLd({ breadcrumb, service, faq }) { return <>{jsonLd(organisationSchema)}{jsonLd(websiteSchema)}{breadcrumb && jsonLd(breadcrumbSchema(breadcrumb))}{service && jsonLd({ '@context':'https://schema.org', '@graph':[
  { '@type':'LegalService', '@id':'https://www.onlinenikahservices.com/#legalservice', name:service, url:'https://www.onlinenikahservices.com/', areaServed:'Worldwide', provider:{'@id':'https://www.onlinenikahservices.com/#organization'} },
  { '@type':'WebPage', '@id':'https://www.onlinenikahservices.com/#webpage', url:'https://www.onlinenikahservices.com/', name:service, about:{'@id':'https://www.onlinenikahservices.com/#legalservice'} },
  { '@type':'LocalBusiness', '@id':'https://www.onlinenikahservices.com/#localbusiness', name:'Online Nikah Services', url:'https://www.onlinenikahservices.com/', telephone:siteConfig.phone, areaServed:['Pakistan','United Kingdom','United States','Canada','United Arab Emirates','Saudi Arabia','Qatar'] }
] })}{faq && jsonLd({ '@context':'https://schema.org', '@type':'FAQPage', mainEntity:faq.map(x => ({ '@type':'Question', name:x[0], acceptedAnswer:{ '@type':'Answer', text:x[1] } }))})}</> }

export function makeMetadata(title, description, path) { return { title, description, alternates:{canonical:path}, openGraph:{title, description, url:path, type:'website'} } }

export function whatsappLink(message='Hello, I would like to ask about your online Nikah services.') { return `${siteConfig.whatsapp}?text=${encodeURIComponent(message)}` }

export function safeCityWhatsApp(city) { return whatsappLink(`Hello, I would like to ask about online Nikah in ${city}.`) }

export function SectionTitle({ eyebrow, title, children, light=false }) { return <div className={`section-title ${light ? 'section-title-light' : ''}`}><p className="eyebrow">{eyebrow}</p><h2>{headingCase(title)}</h2>{children && <p className="section-lead">{children}</p>}</div> }

export function CTA({ href=siteConfig.whatsapp, children='Start a conversation', outline=false }) { return <a className={`button ${outline ? 'button-outline' : ''}`} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{children}<span aria-hidden="true">↗</span></a> }

export function Footer() { return <footer className="footer"><div className="footer-inner"><div><a className="brand footer-brand" href="/">Online <span>Nikah</span><br/><span>Services</span></a><p className="footer-note">Thoughtful guidance for couples arranging their Nikah across borders.</p></div><div><p className="footer-heading">Explore</p><a href="/our-services/">Our services</a><a href="/pakistan/">Nikah in Pakistan</a><a href="/online-nikah-in-islam/">Online nikah in Islam</a><a href="/is-online-nikah-free/">Online nikah fee</a><a href="/blogs/">Helpful guides</a><a href="/about-us/">About us</a></div><div><p className="footer-heading">Cities</p>{cities.slice(0,6).map((c) => <a key={c.key} href={cityPath(c.key)}>{c.name}</a>)}<a href="/pakistan/#cities">All cities</a></div><div><p className="footer-heading">Contact</p><a href={siteConfig.whatsapp}>{siteConfig.phone} (WhatsApp)</a><a href={siteConfig.whatsapp}>WhatsApp us</a><a href="/contact-us/">Send an enquiry</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Online Nikah Services</span><span>Information is general guidance, not legal advice.</span></div></footer> }

export function PageFrame({ children, dark=false }) { return <>{children}<Footer/><a className="mobile-action" href={siteConfig.whatsapp}>WhatsApp us <span>↗</span></a></> }

export function Hero({ eyebrow='ONLINE NIKAH SERVICES', title, rawTitle=false, children, image='/hero-nikah.webp', imageAlt='A modest Muslim couple preparing for their Nikah ceremony', actions }) { return <section className="hero"><div className="hero-copy"><p className="eyebrow">{eyebrow}</p><h1>{rawTitle ? title : headingCase(title)}</h1><div className="hero-description">{children}</div><div className="hero-actions">{actions}</div></div><div className="hero-image"><Image src={image} alt={imageAlt} fill preload sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1240px) 48vw, 580px" className="hero-image-media" /><span className="image-caption" dir="ltr" lang="en">Respectful. Remote. Considered.</span></div></section> }

export function SupportingImages() { return <section className="supporting-images" aria-label="Nikah ceremony details"><figure><Image src="/support-signing.webp" alt="Hands signing a Nikah document with a fountain pen" width={900} height={675} loading="lazy" sizes="(max-width: 800px) 100vw, 33vw" /><figcaption>Nikah Nama signing</figcaption></figure><figure><Image src="/support-rings.webp" alt="Simple wedding rings beside a Nikah document" width={900} height={675} loading="lazy" sizes="(max-width: 800px) 100vw, 33vw" /><figcaption>The details matter</figcaption></figure><figure><Image src="/support-video-call.webp" alt="A remote Nikah ceremony coordinated over a laptop video call" width={900} height={675} loading="lazy" sizes="(max-width: 800px) 100vw, 33vw" /><figcaption>Remote coordination</figcaption></figure></section> }

export function FAQ({ items }) { return <div className="faq-list">{items.map(([q,a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div> }

export function Header() { return <header className="site-header"><div className="header-inner"><a className="brand" href="/">Online <span>Nikah</span><br/><span>Services</span></a><nav className="desktop-nav" aria-label="Main navigation"><a href="/">Home</a><div className="nav-menu"><button type="button">Our Services <span>⌄</span></button><div className="nav-dropdown">{services.map(([name, href]) => <a key={name} href={href}>{name}</a>)}</div></div><div className="nav-menu"><button type="button">Countries <span>⌄</span></button><div className="nav-dropdown countries-menu">{countries.map(([name, href]) => <a key={name} href={href}>{name}</a>)}</div></div><div className="nav-menu"><button type="button">Cities <span>⌄</span></button><div className="nav-dropdown cities-menu">{cities.map((c) => <a key={c.key} href={cityPath(c.key)}>{c.name}</a>)}</div></div><a href="/blogs/">Blog</a><a href="/about-us/">About Us</a><a href="/contact-us/">Contact Us</a></nav><a className="header-whatsapp" href={siteConfig.whatsapp}>WhatsApp <span>↗</span></a><details className="mobile-nav"><summary aria-label="Open menu">☰</summary><nav>{[['Home','/'],['Our services','/our-services/'],['Pakistan','/pakistan/'],['Pakistan cities','/pakistan/#cities'],['Other countries','#countries'],['Blog','/blogs/'],['About us','/about-us/'],['Contact us','/contact-us/']].map(([n,h]) => <a key={n} href={h}>{n}</a>)}</nav></details></div></header> }

export function Layout({ children }) { return <PageFrame><Header />{children}</PageFrame> }

export function CountryGrid() { return <div className="country-grid">{countries.map(([name, href], i) => <a className="country-tile" href={href} key={name}><span className="country-number">0{i+1}</span><span><strong>{name}</strong><small>Explore service guidance</small></span><span className="arrow">↗</span></a>)}</div> }

export function ContactForm() { return <form className="contact-form" action={siteConfig.whatsapp} target="_blank"><div className="form-grid"><label>Your name<input required name="name" placeholder="Full name" /></label><label>Your country<input required name="country" placeholder="Where do you live?" /></label></div><label>WhatsApp number<input required name="phone" placeholder="Include country code" /></label><label>How can we help?<textarea required name="message" rows="5" placeholder="Tell us briefly about your situation" /></label><button className="button" type="submit">Continue to WhatsApp <span>↗</span></button><p className="form-note">Your details will open in WhatsApp for you to review and send. We do not request identity document uploads through this form.</p></form> }

export const countryData = {
 'united-arab-emirates': { name:'United Arab Emirates', short:'the UAE', intro:'Practical coordination for residents of the UAE considering a Nikah arranged with Pakistan-based support.', image:'/hero-uae.webp', angle:'Your ceremony, planned around distance and time zones.' },
 'saudi-arabia': { name:'Saudi Arabia', short:'Saudi Arabia', intro:'A considered starting point for couples in Saudi Arabia who need clarity on an online Nikah and the documents that may follow.', image:'/hero-saudi.webp', angle:'Begin with the right questions and a clear document path.' },
 'qatar': { name:'Qatar', short:'Qatar', intro:'Remote Nikah guidance for residents of Qatar, with careful attention to identity, consent, witnesses and intended document use.', image:'/hero-qatar.webp', angle:'A respectful process for couples arranging their Nikah remotely.' },
 'united-kingdom': { name:'United Kingdom', short:'the UK', intro:'Clear, careful guidance for couples in the UK exploring an online Nikah with Pakistan-based arrangements.', image:'/hero-uk.webp', angle:'Understand what a Nikah is — and what it is not — in your circumstances.' },
 'united-states': { name:'United States', short:'the United States', intro:'Remote planning support for couples in the United States who want to explore a Nikah ceremony and possible Pakistan-based registration steps.', image:'/hero-usa.webp', angle:'A grounded conversation before you commit to a process.' },
 'canada': { name:'Canada', short:'Canada', intro:'A practical guide for residents of Canada considering an online Nikah, document review and next steps.', image:'/hero-canada.webp', angle:'Plan your Nikah with care, clarity and realistic expectations.' }
}

export const countryFaq = (name) => [
[`Can a couple in ${name} attend remotely?`, 'Remote participation may be possible depending on identity, consent, witnesses, attorney or proxy arrangements and the proposed ceremony format. The details should be reviewed before a date is confirmed.'],
['Will an online Nikah automatically be recognised where I live?','No automatic recognition is promised. A religious ceremony, statutory marriage registration and foreign use of documents are separate matters. The receiving authority should assess the final documents for its own purpose.'],
['What should we prepare first?','Start with both parties’ identity details, current locations, marital status, preferred date, witness availability, Mahr discussion and the intended use of the documents.'],
['Can one spouse be in Pakistan and the other in another country?','Yes, that arrangement can be assessed. The team should first settle identity, consent, participation, witness and authority-document requirements.'],
['Can both spouses be outside Pakistan?','Both spouses can request an initial remote review. The practical route depends on nationality, locations, ceremony structure and whether Pakistan-based registration assistance is required.'],
['Is a power of attorney always required?','No. The need for attorney or proxy representation depends on the proposed arrangement. Any authority document should be drafted for the specific acts required.'],
['Who prepares the authority documents?','Where needed, the legal team can prepare the relevant affidavit or attorney authority draft after reviewing the couple’s circumstances. Overseas execution requirements should be checked before signing.'],
['How is free consent handled?','Each intended spouse should give clear voluntary instructions. Any concern about coercion, impersonation or conflicting instructions should be disclosed before arrangements proceed.'],
['Are witnesses still required?', 'Remote coordination does not remove applicable witness requirements. Witness identity and participation should be settled before the ceremony and recorded accurately.'],
['What is the professional service fee?','The usual professional service range is PKR 40,000–60,000 depending on the agreed scope, locations and documentation requirements. Additional official, courier, translation or attestation costs should be identified separately.'],
['How is the professional fee paid?','The usual arrangement is 50% in advance and the remaining 50% after Nikah and registration, subject to the written scope agreed for the matter.'],
['Is Mahr included in the service fee?','No. Mahr is agreed between the intended spouses and is separate from professional legal-service fees. Its amount and payment terms should be settled before finalising the Nikah Nama.'],
['Is a video call enough by itself?', 'No. Video participation may support the ceremony arrangement but does not replace consent, witnesses, solemnisation, registration or later document requirements.'],
['What is the difference between Nikah Nama and a Marriage Registration Certificate?','The Nikah Nama records the Muslim marriage contract. A computerised marriage certificate is a separate civil registration document obtained through the relevant process.'],
['Can a divorced person arrange an online Nikah?','The previous marriage’s termination and present eligibility should be reviewed first. Provide the relevant divorce, dissolution or death record before fixing arrangements.'],
['Will Pakistani documents automatically work in another country?','No. Translation, authentication, attestation or further evidence may be required depending on the embassy, immigration authority or civil registry that will receive them.'],
['Can you guarantee immigration or visa acceptance?','No. We can help organise the Pakistan-side marriage documentation and identify questions for the receiving authority, but immigration and visa decisions remain with the relevant authority.'],
['Which lawyers handle these matters?','Karachi coordination may involve Mohsin Ali Shah, Consulting Lawyer; Chairman, Qanoon Group. Islamabad and Rawalpindi matters are coordinated through Kashif Mumtaz, Advocate High Court, and Lahore matters through Junaid Kahloon, Advocate High Court.'],
['How long does the process take?','Timing depends on document readiness, participation arrangements, registration steps and any attestation or courier work. A case-specific estimate is more reliable after the initial review.'],
[`How do we start an Online Nikah matter from ${name}?`, 'Send both parties’ countries and cities, nationality, marital status, proposed date and intended document use. The team can then identify the initial documents and next practical step.']
]

export const pakistanFaq = [
['Can a Nikah be arranged while one or both parties are abroad?','Remote arrangements may be possible after an eligibility and document review. The ceremony format, witnesses and registration route should be discussed before a date is confirmed.'],
['Do you provide an office in every Pakistani city?','No. Nationwide remote coverage is different from a physical office. Contact the team to confirm the current arrangement relevant to your matter.'],
['Is the ceremony the same as legal registration?','No. Nikah solemnisation, statutory registration and later translation, attestation or overseas use are different stages.'],
['What should we send first?','Send both parties’ CNIC, NICOP or passport details, current locations, marital status, proposed date and a short explanation of the intended arrangement.'],
['Can one spouse be abroad and one in Pakistan?','Yes, the arrangement can be reviewed. Identity, consent, witnesses and any attorney or proxy requirements should be settled before the ceremony.'],
['Can both spouses be abroad?','Both spouses can request an initial review. The team should confirm how participation, representation and Pakistan-side documentation will be handled.'],
['Is a power of attorney always needed?','No. The need for an attorney or proxy depends on the ceremony structure and the acts that need to be performed in Pakistan.'],
['Who prepares the attorney or affidavit draft?','Where required, the legal team can prepare the relevant authority or affidavit draft after reviewing the facts and the proposed arrangement.'],
['How is free consent checked?','Both intended spouses should provide clear voluntary instructions. Any concern about coercion or impersonation should be raised before the ceremony is arranged.'],
['Are witnesses required?', 'Applicable witness requirements remain relevant even where participation is remote. The proposed witnesses and their role should be settled in advance.'],
['What is the professional service fee?','The usual professional service range is PKR 40,000–60,000 depending on scope and documentation. Additional official, courier, translation or attestation charges should be identified separately where applicable.'],
['How is the fee paid?','The usual arrangement is 50% advance and the remaining 50% after Nikah and registration, subject to the written scope agreed for the matter.'],
['Is Mahr included in the fee?','No. Mahr is a separate term agreed between the spouses and should be recorded accurately in the Nikah documentation.'],
['Can registration be guaranteed on the ceremony date?','No. Ceremony timing and official registration timing are separate. Registration follows the competent authority’s process.'],
['Can a divorced person arrange an online Nikah?','Yes, subject to current eligibility. The relevant divorce or dissolution record should be reviewed before arrangements are confirmed.'],
['Will the documents automatically be accepted abroad?','No. Foreign acceptance depends on the receiving authority and may require translation, attestation, authentication or further evidence.'],
['Which Karachi offices can handle consultation?', 'Karachi consultation can be coordinated through the DHA Phase 7 and Gulistan-e-Jauhar offices. The correct legal or registration forum is assessed separately from the consultation location.'],
['Which lawyers handle Online Nikah matters?', 'Karachi coordination may involve Mohsin Ali Shah, Consulting Lawyer; Chairman, Qanoon Group. Islamabad and Rawalpindi matters are coordinated through Kashif Mumtaz, Advocate High Court, and Lahore matters through Junaid Kahloon, Advocate High Court.'],
['How long does the process take?','Timing depends on document readiness, participation arrangements, registration work and any later attestation or courier requirements.'],
['How do we start?', 'Send both parties’ locations, nationality, marital status, preferred date and document needs through WhatsApp so the team can identify the initial checklist and next step.']
]

export function CountryBody({ data, isPakistan=false }) { const faq = isPakistan ? pakistanFaq : countryFaq(data.name); return <>{data.opening ? <section className="intro-band"><div><h2>{data.opening.bodyHeading}</h2></div><div className="prose">{data.opening.paragraphs.map(text => <p key={text}>{text}</p>)}</div></section> : <section className="intro-band"><div><p className="eyebrow">A Considered Starting Point</p><h2>{isPakistan ? 'A Remote Service With Local Context.' : data.angle}</h2><h3>Procedure, Documents and Registration Questions Reviewed Before The Ceremony</h3></div><p>{isPakistan ? 'Our role is to help you understand the practical sequence: eligibility review, ceremony planning, witnesses and Mehr, followed where appropriate by registration assistance and document-use guidance.' : data.intro}</p></section>}<section className="content-section split-section"><div><p className="eyebrow">01 / Scope</p><h2 id={data.showPageGuide ? 'nikah-service-scope' : undefined}>{data.showPageGuide ? 'Online Nikah Services: What We Can Help With' : "What We Can Help You Understand"}</h2></div><div className="prose"><p>Every enquiry starts with a private conversation about where each person lives, the proposed ceremony, identity and consent, witnesses, Mehr and what you need the documents for. This helps avoid treating a religious ceremony and a government process as interchangeable.</p><p>Where Pakistan-based arrangements are relevant, we can explain the likely sequence and which details need checking. Translation, attestation, immigration evidence and recognition in another country are separate, case-specific steps. We do not promise automatic validity or acceptance by any authority.</p><a className="text-link" href="/contact-us/">Ask about your circumstances <span>↗</span></a></div></section><SupportingImages/><section className="process-section"><div className="section-title"><p className="eyebrow">02 / The process</p><h2 id={data.showPageGuide ? 'nikah-process' : undefined}>{data.showPageGuide ? 'Online Nikah Process' : "Clarity Before A Ceremony Date."}</h2></div><div className="process-grid">{[['01','Share the outline','Tell us where you both live, your preferred timing and what you hope to achieve.'],['02','Review the essentials','We discuss identity, consent, witnesses, Mehr and any document or translation questions.'],['03','Agree the route','You receive a clear explanation of the ceremony and any separate registration or document steps.'],['04','Prepare carefully','We coordinate the agreed arrangements and keep the distinction between each stage visible.']].map(x => <div className="process-item" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></section><section className="content-section faq-section"><div className="section-title"><p className="eyebrow">03 / Questions</p><h2 id={data.showPageGuide ? 'nikah-questions' : undefined}>{data.showPageGuide ? 'Pakistan Online Nikah FAQs' : `Useful answers for ${isPakistan ? 'Pakistan' : data.name} residents.`}</h2></div><FAQ items={faq} /></section><section className="cta-band"><p className="eyebrow">Next step</p><h2>Tell Us What You Need To Arrange.</h2><p>We will help you separate the ceremony, registration and document-use questions before you decide how to proceed.</p><CTA href={whatsappLink(`Hello, I live in ${isPakistan ? 'Pakistan' : data.name} and would like to ask about online Nikah services.`)} children="Ask on WhatsApp" /></section></> }

export function CountryPage({ data, isPakistan=false }) { return <Layout><main><nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><span>{isPakistan ? 'Pakistan' : data.name}</span></nav><Hero eyebrow={isPakistan ? 'PAKISTAN' : data.name.toUpperCase()} rawTitle={Boolean(data.opening)} title={data.opening?.title || (isPakistan ? 'Online Nikah in Pakistan' : `Online Nikah for residents of ${data.name}`)} image={isPakistan ? '/hero-pakistan.webp' : data.image} imageAlt={isPakistan ? 'A Pakistani Muslim couple signing a Nikah Nama' : `A modest Muslim couple preparing for a Nikah in ${data.name}`} actions={<><CTA href={whatsappLink()} children="Start with WhatsApp" /><CTA href="#details" outline children="Read the guide" /></>}>{data.opening ? <><h2>{data.opening.h2}</h2><p>{data.opening.offer}</p></> : <p>{isPakistan ? 'A careful, remote-first service for couples who need help understanding ceremony arrangements, eligibility, witnesses, documents and possible registration assistance.' : data.intro}</p>}</Hero><PageGuideLayout guide={data.showPageGuide ? <PageGuide entries={[[ 'details', data.opening.bodyHeading ],['nikah-service-scope','Online Nikah Services: What We Can Help With'],['nikah-process','Online Nikah Process'],['nikah-questions','Pakistan Online Nikah FAQs'],[ 'cities','Online Nikah Services by City' ]]}/> : null}><div id="details"><CountryBody data={data} isPakistan={isPakistan} /></div>{isPakistan && <PakistanCities onlineNikahOnly={Boolean(data.opening)} />}</PageGuideLayout></main></Layout> }

export function PakistanCities({ onlineNikahOnly = false } = {}) { return <section className="city-section" id="cities"><div className="section-title"><p className="eyebrow">04 / Cities we serve</p><h2>{onlineNikahOnly ? 'Online Nikah Services by City' : 'Online Nikah and Court Marriage by City'}</h2><p className="section-lead">Each city page explains the local registration body, the minimum age law of that province and the documents to prepare. These are remote service areas, not a list of claimed offices.</p></div><div className="city-grid">{cities.map((c) => <article id={c.key} key={c.key}><div><span className="city-pin">{c.name.slice(0,1)}</span><h3>{c.name}</h3></div><p>{c.province}. {c.blurb}</p><a href={cityPath(c.key)}>Online Nikah in {c.name} <span>↗</span></a></article>)}</div></section> }

// end
