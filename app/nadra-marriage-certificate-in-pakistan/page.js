import { GuidePage, Section, guideMetadata } from '../../components/GuidePage'
import { Body } from '../../components/Rich'

const path = '/nadra-marriage-certificate-in-pakistan/'
const title = 'NADRA Marriage Certificate in Pakistan – How the MRC Is Issued'
const description = 'What the NADRA computerised Marriage Registration Certificate (MRC) is, how it follows Nikah registration at the Union Council, what to check before applying, corrections, overseas applicants and use of the certificate abroad.'

export const metadata = guideMetadata({ title, description, path })

const faq = [
  ['What is a NADRA marriage certificate?', 'It is the computerised Marriage Registration Certificate (MRC) generated from NADRA’s civil registration system after the local council has entered the marriage. It is separate from the handwritten Nikah Nama.'],
  ['Who issues the MRC?', 'It is issued through the Union Council (or equivalent local council) where the Nikah Nama was lodged, using NADRA’s system. NADRA itself is the database; the council is usually the counter.'],
  ['Can I get an MRC if my Nikah was never registered?', 'Not until the marriage is registered. Late registration depends on the facts and the council. Contact us with the details.'],
  ['What if the details on my MRC are wrong?', 'Errors usually trace back to the Nikah Nama or the council entry. Correction has to start from the source record, and the process depends on the type of error.'],
  ['Can I apply for an MRC from abroad?', 'An overseas spouse can usually authorise someone in Pakistan to deal with the council. The authority and identity documents need to be in order. We can explain what the council will ask for.'],
  ['Will an embassy accept the MRC?', 'Many embassies ask for it, often with translation and authentication. Each embassy or immigration authority decides what it accepts.'],
]

const s = [
  ['01', 'Definition', 'Nikah Nama and MRC Are Two Different Documents', [
    'The Nikah Nama is the prescribed form completed at the time of the Nikah. It records the parties, their representatives, the witnesses, Mehr and any conditions, and it is signed by all of them and by the Nikah Registrar. It is a primary record, but it is handwritten and in a format that foreign officials often find hard to read.',
    'The Marriage Registration Certificate, commonly called the NADRA marriage certificate or MRC, is a computer-generated certificate produced from NADRA’s civil registration system. It carries a unique number and can be verified. Passport offices, embassies and foreign registries usually ask for it.',
  ]],
  ['02', 'Sequence', 'How the Certificate Is Produced', [
    { ol: [
      'The Nikah is solemnised and registered by a licensed Nikah Registrar under section 5 of the Muslim Family Laws Ordinance 1961.',
      'The registrar lodges the Nikah Nama with the Union Council (or the equivalent council in Khyber Pakhtunkhwa, Sindh’s Union Committees, or Balochistan’s urban councils).',
      'The council secretary enters the marriage in NADRA’s civil registration management system.',
      'The council prints the MRC, which can then be collected by the spouses or their authorised representative.',
    ] },
    'Each step depends on the one before it. If the registrar never lodged the form, the council cannot enter it, and NADRA has nothing to print. That is why our work does not stop at the ceremony.',
    'General information on civil registration is on [NADRA’s website](https://www.nadra.gov.pk/).',
  ]],
  ['03', 'Before applying', 'Checks That Prevent Later Problems', [
    { ul: [
      'Names and parentage on the Nikah Nama match the CNICs or NICOPs exactly.',
      'CNIC numbers are written correctly for the bride, the groom and the witnesses.',
      'The registrar’s licence number and Union Council name are legible.',
      'Marital status entries are accurate, and any divorce or Arbitration Council documents are attached.',
    ] },
    'Most correction requests we see come from simple transcription errors. They are much easier to prevent than to fix.',
  ]],
  ['04', 'Corrections', 'If the Certificate Shows the Wrong Details', [
    'An error on the MRC usually originates in the Nikah Nama or in the council’s data entry. Where the council made a typing mistake, it may be able to correct its own entry. Where the Nikah Nama itself is wrong, correction is more involved and may require documentary evidence or, in some cases, a court order. We review the documents and explain which path applies; we do not quote processing times because they depend on the council and the error.',
  ]],
  ['05', 'Related records', 'Divorce Certificates and Other NADRA Records', [
    'NADRA’s civil registration system also holds divorce records. When a divorce becomes effective under section 7 of the Muslim Family Laws Ordinance 1961, the Union Council can enter it and a computerised divorce certificate can be issued. A person who wishes to remarry, or to update their marital status on a CNIC, will usually need that record.',
    'After marriage, a wife may wish to update her CNIC to show her husband’s name; this is a separate NADRA process and depends on the marriage first being registered. Children’s birth registrations and B-Forms also draw on the parents’ marital record. A missing or inaccurate MRC can therefore affect several later applications.',
  ]],
  ['06', 'Abroad', 'Overseas Spouses and Foreign Use', [
    'If both spouses live abroad, a relative in Pakistan can often deal with the council under a written authority, with copies of the spouses’ CNICs or NICOPs. For use outside Pakistan, the MRC may need translation and authentication — by apostille for countries that accept it, or by legalisation for others. The receiving authority decides.',
    'For the wider legal picture see [validity of online Nikah](/online-nikah-services-and-validity-of-online-nikah/), and for help with registration see [our services](/our-services/) or the [Pakistan page](/pakistan/).',
  ]],
]

export default function Page() {
  return <GuidePage rawTitle date="2026-11-30" path={path} crumb="NADRA marriage certificate" eyebrow="NADRA MRC"
    h1="NADRA Marriage Certificate in Pakistan" headline="NADRA Marriage Certificate in Pakistan: How the MRC Is Issued" description={description}
    image="/support-rings.webp" imageAlt="Wedding rings resting on a marriage document"
    lead="How the computerised Marriage Registration Certificate follows from Nikah registration, and how to avoid the errors that hold it up."
    intro={['The MRC Is Only as Good as the Nikah Nama Behind It.', 'NADRA’s marriage certificate is printed from the local council’s entry, which is made from the registered Nikah Nama. Get the Nikah Nama right and lodged, and the certificate follows; leave a gap, and nothing can be printed.']}
    faq={faq} waMessage="Hello, I would like to ask about a NADRA marriage certificate.">
    {s.map(([n, e, t, b]) => <Section key={n} n={n} eyebrow={e} title={t}><Body blocks={b} /></Section>)}
  </GuidePage>
}
