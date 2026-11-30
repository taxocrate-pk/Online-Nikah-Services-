import { GuidePage, Section, guideMetadata } from '../../components/GuidePage'
import { Body } from '../../components/Rich'

const path = '/court-marriage-civil-marriage-in-pakistan-about-court-marriage/'
const title = 'Court Marriage and Civil Marriage in Pakistan – What the Law Provides'
const description = 'What “court marriage” and “civil marriage” mean in Pakistan: the Nikah with affidavits of free consent, registration under the Muslim Family Laws Ordinance 1961, provincial age laws, and the separate laws for Hindu, Christian and Sikh marriages.'

export const metadata = guideMetadata({ title, description, path })

const faq = [
  ['Is there a civil marriage for Muslims in Pakistan?', 'No separate civil ceremony exists for Muslims. A Muslim marriage is a Nikah registered under the Muslim Family Laws Ordinance 1961. “Court marriage” is a popular name for a Nikah arranged with legal assistance and affidavits of consent.'],
  ['Does a judge conduct a court marriage?', 'No. The Nikah is solemnised in the usual way and registered by a licensed Nikah Registrar. Affidavits are attested by an oath commissioner, often at the district courts.'],
  ['Can adults marry without their parents’ consent?', 'Pakistani courts have recognised that an adult Muslim woman can contract her own marriage with her free consent. Many families still involve parents; the legal requirement is free consent of both adults and registration.'],
  ['What is the minimum age for court marriage?', 'Eighteen in Sindh (2013 Act), the Islamabad Capital Territory (2025 Act) and Punjab (2026 law). In Khyber Pakhtunkhwa and Balochistan the Child Marriage Restraint Act 1929 framework applies. We act only for adults.'],
  ['How do non-Muslims marry in Pakistan?', 'Under their own statutes: for example, the Christian Marriage Act 1872, the Hindu Marriage Act 2017 (Sindh has its own 2016 Act) and Punjab’s Sikh Anand Karaj Marriage Act 2018.'],
  ['Is a court marriage registered with NADRA?', 'Once the Union Council records the Nikah, it can be entered in NADRA’s system and a computerised Marriage Registration Certificate can be issued.'],
]

const s = [
  ['01', 'Terms', 'Court Marriage, Civil Marriage and Nikah', [
    'In everyday Pakistani usage, “court marriage” means a marriage arranged with a lawyer, usually near or within the district courts, where both parties sign sworn statements that they are marrying by their own free will. The marriage itself is a Nikah, solemnised in the ordinary way and registered by a licensed Nikah Registrar.',
    '“Civil marriage” is a term people bring from other countries, where a registry office conducts a secular ceremony. Pakistan has no general secular marriage procedure for Muslims. Marriage law follows personal law: Muslims marry under Muslim family law, and other communities under their own statutes.',
  ]],
  ['02', 'Muslim marriages', 'How a Court Marriage Works for Muslims', [
    { ol: [
      'Eligibility is checked: age, marital status and, for a husband with an existing wife, Arbitration Council permission under section 6 of the Muslim Family Laws Ordinance 1961.',
      'Each party swears an affidavit confirming identity, age, marital status and free consent.',
      'The Nikah is solemnised with witnesses, and the Nikah Nama is completed, including Mehr and any conditions.',
      'The licensed Nikah Registrar registers the marriage under section 5 and lodges the Nikah Nama with the Union Council.',
      'The council enters the marriage in NADRA’s system, after which a computerised Marriage Registration Certificate can be issued.',
    ] },
    'The affidavits are not a legal requirement for every Nikah. Their purpose is evidential: they create a clear, contemporaneous record of consent that can be produced if anyone later questions the marriage.',
    'Statutes are available on [Pakistan Code](https://pakistancode.gov.pk/).',
  ]],
  ['03', 'Age', 'Minimum Age Laws by Province', [
    { ul: [
      'Sindh: 18 for both parties under the Sindh Child Marriages Restraint Act 2013.',
      'Islamabad Capital Territory: 18 for both parties under the Islamabad Capital Territory Child Marriage Restraint Act 2025.',
      'Punjab: 18 for both parties under Punjab’s 2026 legislation.',
      'Khyber Pakhtunkhwa and Balochistan: the Child Marriage Restraint Act 1929 framework applies.',
    ] },
    'We act only for adults and do not take part in any marriage that the law treats as a child marriage.',
  ]],
  ['04', 'Other communities', 'Marriages Outside Muslim Personal Law', [
    'Pakistan’s non-Muslim communities marry under their own laws. Christian marriages are governed by the Christian Marriage Act 1872. Hindu marriages are registered under the Hindu Marriage Act 2017 in the Islamabad Capital Territory, Punjab, Khyber Pakhtunkhwa and Balochistan, and under the Sindh Hindu Marriage Act 2016 in Sindh. Punjab enacted the Punjab Sikh Anand Karaj Marriage Act 2018 for Sikh marriages. The Special Marriage Act 1872 also remains on the statute book for limited situations.',
    'Marriages between people of different faiths raise particular legal questions. We set out the legal position as it stands and do not express religious opinions.',
  ]],
  ['05', 'Myths', 'Common Misunderstandings', [
    { ul: [
      'A court marriage is not “more legal” than a family Nikah. Both are registered in the same way.',
      'An affidavit alone does not create a marriage. Without a Nikah registered by a licensed registrar, there is no marriage record.',
      'A stamp paper “marriage agreement” is not a substitute for the prescribed Nikah Nama.',
      'Holding the Nikah near a court does not change which provincial age law applies; the place of the Nikah does.',
    ] },
    'Being clear about these points protects both spouses, especially when the documents will later be relied on by NADRA, a family court or a foreign embassy.',
  ]],
  ['06', 'Choosing', 'When Couples Choose a Court Marriage', [
    'Couples usually choose this route when they want the consent of both parties on record, when family circumstances are complicated, or when one party lives abroad and wants the Pakistani paperwork handled formally. City-specific guides explain the local registration bodies: see [Karachi](/online-nikah-marriage-court-marriage-in-karachi/), [Lahore](/online-nikah-marriage-court-marriage-in-lahore/) and [Islamabad](/online-nikah-marriage-court-marriage-in-islamabad/), or the full list on the [Pakistan page](/pakistan/#cities).',
  ]],
]

export default function Page() {
  return <GuidePage rawTitle date="2026-11-30" path={path} crumb="Court and civil marriage" eyebrow="COURT MARRIAGE"
    h1="Court Marriage and Civil Marriage in Pakistan" headline="Court Marriage and Civil Marriage in Pakistan: What the Law Provides" description={description}
    image="/support-signing.webp" imageAlt="Hands signing a marriage document with a fountain pen"
    lead="What people mean by court marriage, why Pakistan has no separate civil ceremony for Muslims, and which laws apply to each community."
    intro={['A Court Marriage Is a Registered Nikah With Consent on Record.', 'No judge conducts it and it is not a separate form of marriage. It is a Nikah solemnised and registered under the Muslim Family Laws Ordinance 1961, with sworn affidavits that both adults chose to marry freely.']}
    faq={faq} waMessage="Hello, I would like to ask about court marriage in Pakistan.">
    {s.map(([n, e, t, b]) => <Section key={n} n={n} eyebrow={e} title={t}><Body blocks={b} /></Section>)}
  </GuidePage>
}
