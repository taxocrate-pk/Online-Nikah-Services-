import { GuidePage, Section, guideMetadata } from '../../components/GuidePage'
import { Body } from '../../components/Rich'

const path = '/online-nikah-documentation-by-expert-lawyers/'
const title = 'Online Nikah Documentation – The Papers Lawyers Prepare and Check'
const description = 'The documents behind an online Nikah in Pakistan: identity papers, vakil authority, affidavits, previous-marriage evidence, Arbitration Council permission, the Nikah Nama review, and translation and authentication for use abroad.'

export const metadata = guideMetadata({ title, description, path })

const faq = [
  ['What documents are needed for an online Nikah?', 'At minimum, identity documents for both parties and the witnesses. Depending on the case: a vakil authority, affidavits of consent, evidence that an earlier marriage has ended, and Arbitration Council permission for a husband with an existing wife.'],
  ['Who drafts the vakil authority?', 'We draft it after reviewing both parties’ details. The person abroad signs it before witnesses and has it attested or apostilled as required.'],
  ['Do I need an affidavit?', 'Not always. Affidavits of free consent are commonly used in court marriages and in arrangements where a clear record of consent is useful.'],
  ['Can documents be emailed?', 'Copies can be shared for review, but registrars and councils need originals or properly attested documents at the relevant stage. We tell you which is which.'],
  ['Do you translate documents?', 'We can arrange translation where needed. The receiving authority abroad may specify its own requirements for translators.'],
  ['How are your fees confirmed?', 'In writing on WhatsApp, after we know which documents your case needs. Official charges are separate.'],
]

const s = [
  ['01', 'Why papers', 'The Ceremony Takes an Hour; the Papers Last a Lifetime', [
    'An online Nikah raises the same legal questions as any Nikah, but answers them at a distance. Who are the parties? Are they free to marry? Did each consent? Who represented the absent party? Each answer has to be supported by a document that a registrar, a Union Council and, later, NADRA or a foreign embassy will accept. Our documentation work is about making those answers provable.',
  ]],
  ['02', 'Identity', 'Identity and Eligibility Documents', [
    { ul: [
      'CNIC for Pakistani nationals in Pakistan; NICOP or passport for those overseas; passport for foreign nationals.',
      'CNICs for two adult witnesses.',
      'Proof of age where there is any doubt. We act only for adults and follow the minimum age law of the province concerned.',
      'For a previously married party: the Union Council certificate that a divorce has become effective, a court decree of dissolution or khula, or a death certificate.',
      'For a husband with a living wife: written permission from the Arbitration Council under section 6 of the Muslim Family Laws Ordinance 1961.',
    ] },
  ]],
  ['03', 'Representation', 'The Vakil Authority', [
    'When a party cannot attend, they appoint a vakil by a written authority. A well-drafted authority identifies the principal and the vakil by name, parentage and identity number, identifies the other party, and records any agreed Mehr and conditions. It is signed before witnesses.',
    'If it is signed abroad, it normally needs attestation at a Pakistani embassy or consulate, or an apostille where the country is a party to the Hague Apostille Convention. A vague or inaccurate authority is the most common reason a registrar hesitates, so we send a draft to be checked before it is signed.',
  ]],
  ['04', 'Consent', 'Affidavits and the Nikah Nama Review', [
    'Affidavits of free consent, sworn before an oath commissioner, are often used to place each party’s free choice on record. They are not a substitute for registration but they are valuable evidence.',
    'Before the Nikah, we review the draft Nikah Nama line by line: names, parentage, addresses, marital status, Mehr (prompt and deferred), the delegated right of divorce, special conditions, vakil details and witness details. We do not tell parties what to agree; we make sure what they agree is written down correctly.',
    'The Muslim Family Laws Ordinance 1961 and related statutes are on [Pakistan Code](https://pakistancode.gov.pk/).',
  ]],
  ['05', 'Common errors', 'Document Problems We See Most Often', [
    { ul: [
      'A name spelt differently on the CNIC, the passport and the draft Nikah Nama.',
      'A vakil authority that names the vakil but not the other party, or gives the wrong identity number.',
      'An authority signed abroad but never attested or apostilled.',
      'A previous divorce where the notice under section 7 of the 1961 Ordinance was never given to the Union Council, so no certificate exists.',
      'Witnesses who attend without their CNICs.',
    ] },
    'Each of these can delay registration or cause problems with the NADRA certificate later. Most are simple to fix if they are spotted before the day, which is why we ask for copies of everything at the start.',
  ]],
  ['06', 'How we work', 'Reviewed Online, Registered Properly', [
    'Our documentation work is done remotely. You send clear copies on WhatsApp, we check them against each other, draft the vakil authority or affidavits that your case needs, and explain the signing and attestation steps. Originals are needed only where the registrar, an oath commissioner or the council requires them, and we tell you which stage that is.',
  ]],
  ['07', 'After the Nikah', 'Registration, Certificates and Use Abroad', [
    'After registration, the Union Council can enter the marriage in NADRA’s system for a computerised Marriage Registration Certificate. For foreign use, translation and authentication may follow. Read about the [NADRA marriage certificate](/nadra-marriage-certificate-in-pakistan/), the [legal validity of online Nikah](/online-nikah-services-and-validity-of-online-nikah/), and the scope of [our services](/our-services/).',
  ]],
]

export default function Page() {
  return <GuidePage rawTitle date="2026-11-30" path={path} crumb="Online Nikah documentation" eyebrow="DOCUMENTATION"
    h1="Online Nikah Documentation by Lawyers" headline="Online Nikah Documentation: The Papers Lawyers Prepare and Check" description={description}
    image="/support-signing.webp" imageAlt="A lawyer’s hand signing Nikah documentation with a fountain pen"
    lead="Every document an online Nikah may need, why it matters, and what a registrar or embassy will look for."
    intro={['An Online Nikah Is Only as Strong as Its Paperwork.', 'Distance means the registrar cannot see everyone in the room. Identity papers, a precise vakil authority and an accurate Nikah Nama take the place of that certainty. We prepare and check each one.']}
    faq={faq} waMessage="Hello, I would like help with online Nikah documents.">
    {s.map(([n, e, t, b]) => <Section key={n} n={n} eyebrow={e} title={t}><Body blocks={b} /></Section>)}
  </GuidePage>
}
