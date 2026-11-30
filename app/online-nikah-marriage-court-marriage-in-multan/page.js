import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'multan',
  description: 'Online Nikah and court marriage in Multan: South Punjab registration with Union Councils, Punjab’s 2026 minimum age of 18, the Nikah Nama clauses to check and help for families in the Gulf and the UK.',
  imageAlt: 'Hands signing a Nikah Nama with a fountain pen, as at a Nikah in Multan',
  image: '/support-signing.webp',
  lead: 'Couples in Multan and across South Punjab often come to us with one question: what exactly should the Nikah Nama say? We explain the clauses, the Punjab rules and the registration that follows.',
  intro: ['In Multan, We Spend Most of Our Time on the Nikah Nama Itself.', 'The Nikah Nama is a printed form with columns that families often leave blank without understanding them. Each column has legal consequences under Pakistani family law. Before a Multan Nikah, we go through the form with both sides so that the registered record reflects what was actually agreed.'],
  sections: [
    { eyebrow: 'The form', title: 'Nikah Nama Columns Worth Discussing', body: [
      'The prescribed Nikah Nama used across Punjab records far more than names. Several entries deserve attention before the day:',
      { ul: [
        'Mehr: the amount, how much is prompt and how much deferred, and whether any property is given in lieu.',
        'Delegated right of divorce (talaq-e-tafweez): whether the husband delegates the right of divorce to the wife, and on what conditions.',
        'Special conditions: any restrictions or undertakings the parties agree, such as residence or education.',
        'Marital status: whether either party was married before, and for the husband, whether he has an existing wife and Arbitration Council permission.',
        'Vakil and witnesses: details of any vakil and the witnesses to that appointment.',
      ] },
      'Blank or struck-out columns are often argued about in family court years later. We do not tell families what to agree, but we make sure they know what each entry means.',
    ] },
    { eyebrow: "Local context", title: "Multan Areas We Assist", body: [
      "Our Multan enquiries come from Gulgasht, Cantt, Shah Rukn-e-Alam Colony, Bosan Road, New Multan and Mumtazabad. In each case the Nikah Nama is lodged with the Union Council for the ceremony address.",
      "Many of these families have a son or brother working in Saudi Arabia, so the conversation about the Nikah Nama columns often happens by WhatsApp across two time zones.",
    ] },
    { eyebrow: 'Registration', title: 'From Signed Form to NADRA Record', body: [
      'Under section 5 of the Muslim Family Laws Ordinance 1961, the Nikah Registrar licensed by the Union Council registers the marriage and lodges the form with that council. The council secretary can then enter it in NADRA’s civil registration system, after which a computerised Marriage Registration Certificate can be issued.',
      'In Multan district, Union Councils range from the old city around Hussain Agahi to rural councils towards Shujabad and Jalalpur Pirwala. We confirm which council holds the record so that later applications go to the right place.',
    ] },
    { eyebrow: 'Punjab law', title: 'Minimum Age in Multan', body: [
      'Multan is in Punjab, where the 2026 child marriage legislation sets 18 as the minimum age for both parties. Solemnising or registering an underage marriage is an offence. We verify age from identity documents and do not act where either party is under 18.',
      'Statutes are available on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Abroad', title: 'South Punjab Families Overseas', body: [
      'Many Multan families have relatives working in Saudi Arabia, the UAE and Kuwait, and some in the United Kingdom. Where a spouse cannot travel, the law allows a vakil to be appointed in writing. The authority is signed abroad and attested by the Pakistani mission or apostilled before it is used in Multan.',
      'We draft the authority with the names and CNIC numbers exactly as they appear on the identity documents, so that it matches the Nikah Nama. If you need the papers for a visa later, let us know; the foreign authority decides what it accepts, but a consistent Pakistani record helps.',
    ] },
    { eyebrow: "Working remotely", title: "No Office Trip Needed in Multan", body: [
      "Multan clients are looked after remotely. We go through the Nikah Nama with you on WhatsApp, arrange a licensed Nikah Registrar, and make sure registration is completed with the competent Union Council.",
      "A relative abroad can take part in the planning just as easily as someone in Gulgasht.",
    ] },
    { eyebrow: 'Court marriage', title: 'Court Marriage in Multan', body: [
      'A court marriage in Multan is a Nikah arranged by a lawyer, with each adult swearing an affidavit of free consent, commonly attested at the district courts, then registered with the Union Council. It is not a judge-led ceremony. Adults may marry with their free consent, and the affidavits simply record that consent.',
      'See the [Pakistan page](/pakistan/) for the national overview and [our services](/our-services/) for what we can help with.',
    ] },
  ],
  siblings: ['faisalabad', 'lahore', 'hyderabad'],
  faq: [
    ['What is the delegated right of divorce in the Nikah Nama?', 'It is an entry where the husband may delegate the right of divorce to the wife, with or without conditions. Whether to include it is for the parties to decide; we explain what it means.'],
    ['Does leaving a Nikah Nama column blank matter?', 'It can. Blank or struck-out entries are often disputed later, so it is better to discuss each one before signing.'],
    ['What is the minimum marriage age in Multan?', 'Eighteen for both parties under Punjab’s 2026 law.'],
    ['Who registers the Nikah in Multan?', 'The Nikah Registrar licensed by the local Union Council, who lodges the form with that council.'],
    ['Can a relative in Kuwait act through a vakil?', 'Yes, by signing a written authority attested by the Pakistani mission in Kuwait.'],
    ['How do we start?', 'WhatsApp 0333-1127830 with where each party lives and what you need. We reply with the steps and our fees in writing.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Multan – South Punjab Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
