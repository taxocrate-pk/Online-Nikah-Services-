import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'sialkot',
  description: 'Online Nikah and court marriage in Sialkot: Punjab Union Council registration, the 2026 minimum age of 18, and preparing Pakistani marriage documents for use in Europe and the UK — spellings, translation and attestation.',
  imageAlt: 'Wedding rings beside a Nikah document, representing papers prepared for use abroad from Sialkot',
  image: '/support-rings.webp',
  lead: 'Sialkot families are spread across Italy, Spain, Germany, the UK and the Gulf. A Nikah registered here is often used abroad, so we pay particular attention to how the documents will read to a foreign official.',
  intro: ['A Sialkot Marriage Record Is Often Read in a European Office.', 'The legal steps in Sialkot are those of any Punjab district: a licensed registrar, a Nikah Nama lodged with the Union Council and a NADRA entry. What makes Sialkot different is how often those documents end up in front of a European municipality, embassy or immigration office.'],
  sections: [
    { eyebrow: 'Consistency', title: 'Spellings, Dates and Names Must Match Everywhere', body: [
      'The single most common problem with Pakistani marriage papers used abroad is inconsistency. A name spelt one way on the CNIC, another way on the passport and a third way on the Nikah Nama will cause questions at any foreign registry. So will a date of birth written in a different format, or a father’s name shortened on one document.',
      'Before a Sialkot Nikah, we compare every name and date across the CNIC, the passport (and any foreign residence card) and the draft Nikah Nama. Where documents already disagree, it is usually better to correct the source document first than to carry the error into the marriage record.',
    ] },
    { eyebrow: "Local families", title: "Sialkot Areas Our Clients Live In", body: [
      "We assist families from Sialkot Cantt, Model Town, Paris Road, Ugoki, Kashmir Road and Pasrur Road, many of whom have relatives in Italy, Spain or the UK. Their papers are often destined for a European town hall, which is why we start with spellings and dates.",
      "Every first conversation takes place on WhatsApp, with documents shared for review before anyone travels.",
    ] },
    { eyebrow: 'Registration', title: 'Union Council and NADRA Steps in Sialkot', body: [
      'Under section 5 of the Muslim Family Laws Ordinance 1961, a Nikah Registrar licensed by the Union Council registers the marriage and lodges the Nikah Nama with that council. The council can then enter the marriage in NADRA’s system so that a computerised Marriage Registration Certificate is available.',
      'Foreign authorities usually want the NADRA certificate rather than, or as well as, the handwritten Nikah Nama. They may also want it in English or translated into their own language, and authenticated. Pakistan is a party to the Hague Apostille Convention, so for many European countries an apostille now replaces the older chain of attestations; others still ask for embassy legalisation. The receiving authority decides what it accepts.',
    ] },
    { eyebrow: 'Punjab law', title: 'Minimum Age and Eligibility', body: [
      'Punjab’s 2026 child marriage legislation sets 18 as the minimum age for both parties. We confirm age from identity documents and do not act in any underage matter. A husband with a living wife needs the prior written permission of the Arbitration Council under section 6 of the 1961 Ordinance, and anyone previously married must show that the earlier marriage has ended.',
      'The statutes are on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Absent spouse', title: 'Marrying in Sialkot From Europe', body: [
      'Where one spouse lives in Europe and cannot travel, Pakistani law allows a vakil appointed in writing. The authority is signed before a notary or at the Pakistani consulate and authenticated as required, then presented to the registrar. The Nikah Nama records the vakil and the witnesses to the appointment.',
      'Be aware that some European countries look closely at marriages where one party was absent. We prepare the Pakistani side carefully, but we cannot advise on foreign law; check with the authority in your country of residence before you decide on the route.',
      'A court marriage — a Nikah with affidavits of free consent attested at the district courts and then registered — follows the same registration and the same document rules.',
    ] },
    { eyebrow: "Remote by default", title: "Sialkot Matters Without an Office Visit", body: [
      "Sialkot clients, and their relatives in Europe, are served online. We review documents on WhatsApp, prepare the drafts, and arrange registration through a licensed Nikah Registrar with the competent Union Council.",
      "Nothing about the legal record depends on meeting us in person.",
    ] },
    { eyebrow: 'Documents', title: 'What to Gather', body: [
      { ul: [
        'CNIC and passport for each party, plus any foreign residence permit.',
        'CNICs of two adult witnesses.',
        'Evidence that any previous marriage has ended, with the foreign divorce decree if granted abroad.',
        'The authenticated vakil authority where needed.',
      ] },
      'See the [Pakistan page](/pakistan/) for the national picture and [our services](/our-services/) for our full scope.',
    ] },
  ],
  siblings: ['gujranwala', 'lahore', 'rawalpindi'],
  faq: [
    ['Why do spellings matter so much?', 'Foreign registries compare names and dates across documents. A mismatch between CNIC, passport and Nikah Nama is one of the commonest reasons for queries.'],
    ['Do European offices accept the Nikah Nama?', 'Most ask for the NADRA Marriage Registration Certificate, often translated and authenticated. The receiving authority decides.'],
    ['Does Pakistan use the apostille?', 'Yes. Pakistan joined the Hague Apostille Convention, so many countries now accept an apostille. Some still require embassy legalisation.'],
    ['What is the marriage age in Sialkot?', 'Eighteen for both parties under Punjab’s 2026 law.'],
    ['I was divorced in Italy. Can I remarry in Sialkot?', 'The foreign divorce and its effect in Pakistan need to be checked first. Send us the decree and we will explain the next step.'],
    ['How do we reach you?', 'WhatsApp 0333-1127835 with your country of residence and what you need the papers for.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Sialkot – Documents for Use Abroad', description: c.description })
export default function Page() { return <CityPage c={c} /> }
