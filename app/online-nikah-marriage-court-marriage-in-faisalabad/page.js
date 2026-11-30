import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'faisalabad',
  description: 'Online Nikah and court marriage in Faisalabad: Union Council registration across a large Punjab district, Punjab’s 2026 minimum age of 18, NADRA certificates and proxy Nikah for relatives abroad.',
  imageAlt: 'A modest Muslim couple preparing for their Nikah, as in Faisalabad',
  image: '/hero-nikah.webp',
  lead: 'Faisalabad district covers a busy industrial city and a wide rural hinterland. We help couples find the right Union Council, prepare the papers and see the marriage through to a NADRA record.',
  intro: ['A Large District Means Many Councils — and Many Ways to Lose a Record.', 'Faisalabad’s Union Councils stretch from the city’s textile neighbourhoods to villages around Jaranwala, Samundri and Tandlianwala. The law is the same everywhere in Punjab, but the most common problem we see is practical: a Nikah Nama that never reached the council, so no NADRA certificate can be issued.'],
  sections: [
    { eyebrow: "Online service", title: "Faisalabad Clients Do Not Need an Office Visit", body: [
      "We serve Faisalabad online. You share your documents on WhatsApp, we check them and prepare any drafts, and the Nikah is registered through a licensed Nikah Registrar with the competent Union Council for the ceremony address.",
      "There is no local office to visit, and none is needed for a properly registered Nikah.",
    ] },
    { eyebrow: 'The real risk', title: 'Unregistered Nikah Namas in Faisalabad', body: [
      'Section 5 of the Muslim Family Laws Ordinance 1961 places the duty to register on the licensed Nikah Registrar. In practice, families sometimes have a Nikah read by a respected local figure who is not a licensed registrar, or by a registrar who never lodges the form. Years later, when a passport, inheritance or visa application needs a NADRA Marriage Registration Certificate, the record simply is not there.',
      'Failure to register does not by itself make a Nikah void, but it creates real difficulty and can be an offence under the Ordinance. Our first job in any Faisalabad matter is to confirm that the registrar is licensed by the relevant Union Council and that the form will be lodged there.',
      'If your Nikah has already taken place and was never registered, tell us. Late registration is a separate process that depends on the facts.',
    ] },
    { eyebrow: 'Punjab age law', title: 'Eighteen Is Now the Minimum Age in Punjab', body: [
      'Punjab’s 2026 child marriage legislation sets 18 as the minimum age for both bride and groom, and makes solemnising or registering an underage marriage an offence. Registrars in Faisalabad should refuse to register a Nikah where either party is under 18.',
      'We confirm age from the CNIC or passport before anything else and do not act in underage matters. The relevant statutes are published on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Families abroad', title: 'Faisalabad Relatives in Britain, Europe and the Gulf', body: [
      'Faisalabad families have members living in the United Kingdom, in several European countries and in the Gulf. A typical request is a Nikah where the bride is in Madina Town or Peoples Colony and the groom is in Birmingham, Barcelona or Sharjah.',
      'If the absent party cannot travel, the law permits appointment of a vakil by a written authority. The authority is signed abroad before witnesses and then attested by the Pakistani mission or apostilled. The Nikah Nama has separate entries for the vakil and the witnesses to the appointment, and the registrar will compare these with the authority, so accuracy matters.',
      'Video can let relatives abroad follow the ceremony, but the legal record rests on the documents.',
    ] },
    { eyebrow: "City areas", title: "Faisalabad Neighbourhoods", body: [
      "We regularly hear from families in D Ground, Madina Town, Peoples Colony, Jinnah Colony, Gulberg and Susan Road, as well as from the rural tehsils around the city. Where a family lives in town but holds the Nikah at an ancestral village, the village Union Council will keep the record.",
      "We point this out early, because it is a frequent reason a NADRA certificate request goes to the wrong office.",
    ] },
    { eyebrow: 'Court marriage', title: 'Court Marriage in Faisalabad', body: [
      'In Faisalabad, a court marriage is a Nikah arranged by a lawyer, with each adult signing an affidavit of free consent, usually attested at the district courts, followed by registration at the Union Council. It does not involve a judge solemnising the marriage.',
      'We keep these matters formal: identity checked, consent documented and registration completed. We will not proceed where either person’s consent is uncertain.',
    ] },
    { eyebrow: 'Documents', title: 'What to Bring Together', body: [
      { ul: [
        'CNIC or NICOP of the bride and groom and two adult witnesses.',
        'Divorce effectiveness certificate, court decree or death certificate for any earlier marriage.',
        'Arbitration Council permission where the husband has an existing wife.',
        'Agreed Mehr and any special conditions, including the delegated right of divorce.',
        'The attested vakil authority, where relevant.',
      ] },
      'The national process is set out on the [Pakistan page](/pakistan/), and our full scope is listed under [our services](/our-services/).',
    ] },
  ],
  siblings: ['lahore', 'multan', 'gujranwala'],
  faq: [
    ['Our Nikah in Faisalabad was never registered. What can we do?', 'Late registration may be possible depending on the facts and the Union Council. Send us the details and we will explain the options.'],
    ['Is an unregistered Nikah void?', 'Not by that fact alone, but non-registration can be an offence under the 1961 Ordinance and makes it hard to obtain a NADRA certificate.'],
    ['What is the marriage age in Faisalabad?', 'Eighteen for both parties under Punjab’s 2026 law.'],
    ['Can my fiancé in Spain be represented at the Nikah?', 'Yes, through a vakil appointed by a written authority signed in Spain and apostilled or attested.'],
    ['How do I know the registrar is licensed?', 'Ask which Union Council issued the licence. We check this before the ceremony.'],
    ['How do we contact you?', 'WhatsApp 0333-1127830 with your area in Faisalabad and what you need. We reply with the steps and our fees in writing.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Faisalabad – Punjab Registration Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
