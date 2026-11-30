import { GuidePage, Section, guideMetadata } from '../../components/GuidePage'
import { Body } from '../../components/Rich'

const path = '/court-marriage-in-karachi-islamabad-rawalpindi-pakistan/'
const title = 'Court Marriage in Karachi, Islamabad and Rawalpindi – How the Three Cities Differ'
const description = 'Court marriage in Karachi, Islamabad and Rawalpindi compared: Sindh, ICT and Punjab age laws, Union Committees and Union Councils, affidavits of consent, registration and NADRA certificates.'

export const metadata = guideMetadata({ title, description, path })

const faq = [
  ['Is court marriage the same in Karachi, Islamabad and Rawalpindi?', 'The core is the same: a Nikah with affidavits of free consent, registered under the Muslim Family Laws Ordinance 1961. The local council system and the provincial age statute differ.'],
  ['What is the minimum age in each city?', 'Eighteen in all three: Karachi under the Sindh Child Marriages Restraint Act 2013, Islamabad under the ICT Child Marriage Restraint Act 2025, and Rawalpindi under Punjab’s 2026 law.'],
  ['Who registers a court marriage?', 'A licensed Nikah Registrar, who lodges the Nikah Nama with the local council: a Union Committee or Union Council in Karachi, an ICT Union Council in Islamabad, a Punjab Union Council in Rawalpindi.'],
  ['Do we need to appear before a judge?', 'No. Affidavits are attested by an oath commissioner, often at the district courts, but no judge solemnises the marriage.'],
  ['Can one of us be abroad?', 'Yes, through a vakil appointed by a written authority that is attested or apostilled where it is signed.'],
  ['Who coordinates matters in these cities?', 'All three cities are served online, with documents reviewed on WhatsApp. Islamabad and Rawalpindi matters are coordinated through Kashif Mumtaz, Advocate High Court. All enquiries go to WhatsApp 0333-1127830.'],
]

const s = [
  ['01', 'Common ground', 'What a Court Marriage Is in All Three Cities', [
    'In Karachi, Islamabad and Rawalpindi alike, a court marriage is a Nikah arranged with legal assistance. Each adult swears an affidavit confirming identity, age, marital status and free consent; the Nikah is solemnised before witnesses; and a licensed Nikah Registrar registers it under section 5 of the Muslim Family Laws Ordinance 1961 and lodges the Nikah Nama with the local council. The council can then enter the marriage in NADRA’s system for a computerised Marriage Registration Certificate.',
    'The differences between the cities come from where each sits in Pakistan’s federal structure.',
  ]],
  ['02', 'Karachi', 'Karachi: Sindh Law and Union Committees', [
    'Karachi is governed by Sindh law. The Sindh Child Marriages Restraint Act 2013 sets 18 as the minimum age for both parties. Under the Sindh Local Government Act 2013, urban Karachi uses Union Committees as the lowest tier, with Union Councils in some rural parts of the division. Affidavits are often attested at the City Courts.',
    'Full detail is on our [Karachi page](/online-nikah-marriage-court-marriage-in-karachi/).',
  ]],
  ['03', 'Islamabad', 'Islamabad: Federal Law for the Capital Territory', [
    'Islamabad is not part of any province. The Islamabad Capital Territory Child Marriage Restraint Act 2025 sets 18 as the minimum age, and Nikahs are registered with ICT Union Councils under the capital’s local government framework.',
    'Full detail is on our [Islamabad page](/online-nikah-marriage-court-marriage-in-islamabad/).',
  ]],
  ['04', 'Rawalpindi', 'Rawalpindi: Punjab Law Next Door to the Capital', [
    'Rawalpindi is in Punjab. Punjab’s 2026 legislation sets 18 as the minimum age, and Nikahs are registered with Punjab Union Councils. Because Rawalpindi and Islamabad run into each other, couples should confirm which side of the boundary the ceremony address falls on, since that decides which council keeps the record.',
    'Full detail is on our [Rawalpindi page](/online-nikah-marriage-court-marriage-in-rawalpindi/).',
  ]],
  ['05', 'Abroad', 'When One Spouse Lives Outside Pakistan', [
    'In all three cities, a spouse who cannot travel can appoint a vakil by a written authority. The authority is signed before witnesses abroad and attested by a Pakistani embassy or consulate, or apostilled where the country accepts it. The registrar then records the vakil and the witnesses to the appointment on the Nikah Nama.',
    'Karachi families most often write to us from the Gulf; Islamabad and Rawalpindi families more often from the United Kingdom, the United States and Australia. The legal step is the same, but the authentication route depends on the country where the authority is signed, so tell us that country at the start.',
    'Recognition of the marriage abroad is decided by the foreign authority. We make the Pakistani record complete and consistent so that the documents can be presented with confidence.',
  ]],
  ['06', 'Remote service', 'No Office Visit Needed in Any of the Three Cities', [
    'We serve clients in Karachi, Islamabad and Rawalpindi online. Documents are reviewed over WhatsApp, the Nikah is arranged through a licensed Nikah Registrar, and registration is completed with the competent council. You attend only the steps the law itself requires, such as the Nikah sitting and the attestation of any affidavit, and we tell you in advance which those are.',
  ]],
  ['07', 'Comparison', 'At a Glance', [
    { ul: [
      'Karachi — Sindh; Sindh Child Marriages Restraint Act 2013 (18); Union Committee or Union Council.',
      'Islamabad — Islamabad Capital Territory; ICT Child Marriage Restraint Act 2025 (18); ICT Union Council.',
      'Rawalpindi — Punjab; Punjab 2026 law (18); Punjab Union Council.',
    ] },
    'In every city, a husband with a living wife needs Arbitration Council permission under section 6 of the 1961 Ordinance, and anyone previously married must show the earlier marriage has ended. The statutes are on [Pakistan Code](https://pakistancode.gov.pk/). For the general legal background, read [court marriage and civil marriage in Pakistan](/court-marriage-civil-marriage-in-pakistan-about-court-marriage/); for other cities, see the [Pakistan page](/pakistan/#cities).',
  ]],
]

export default function Page() {
  return <GuidePage rawTitle date="2026-11-30" path={path} crumb="Court marriage in three cities" eyebrow="COURT MARRIAGE"
    h1="Court Marriage in Karachi, Islamabad and Rawalpindi" headline="Court Marriage in Karachi, Islamabad and Rawalpindi: How the Three Cities Differ" description={description}
    image="/hero-pakistan.webp" imageAlt="A Pakistani couple signing a Nikah Nama at a registration table"
    lead="The same national process, three different local frameworks. A side-by-side guide to court marriage in Pakistan’s two largest legal centres and the capital."
    intro={['One Process, Three Legal Settings.', 'A court marriage everywhere in Pakistan is a registered Nikah with affidavits of consent. In Karachi, Islamabad and Rawalpindi, the age statute and the registering council differ, and that affects where your record is kept.']}
    faq={faq} waMessage="Hello, I would like to ask about court marriage in Karachi, Islamabad or Rawalpindi.">
    {s.map(([n, e, t, b]) => <Section key={n} n={n} eyebrow={e} title={t}><Body blocks={b} /></Section>)}
  </GuidePage>
}
