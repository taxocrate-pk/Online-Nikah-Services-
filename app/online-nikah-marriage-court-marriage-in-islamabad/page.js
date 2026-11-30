import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'islamabad',
  description: 'Online Nikah and court marriage in Islamabad: registration with ICT Union Councils, the Islamabad Capital Territory Child Marriage Restraint Act 2025, proxy Nikah papers and NADRA certificates.',
  imageAlt: 'A remote Nikah being coordinated on a laptop video call, as families in Islamabad often arrange',
  image: '/support-video-call.webp',
  lead: 'Islamabad sits outside the four provinces, so its marriage rules come from federal law. We explain what that means for registration and age, and we prepare the papers when one of you is abroad.',
  intro: ['The Capital Has Its Own Marriage Age Law and Its Own Local Councils.', 'Islamabad Capital Territory is governed directly by federal legislation. Registration still runs through the Muslim Family Laws Ordinance 1961, but the councils are created under the ICT’s own local government law, and since 2025 the minimum age of marriage in the capital is 18 under a dedicated federal Act.'],
  sections: [
    { eyebrow: 'Why ICT differs', title: 'Federal Law, Not Provincial Law', body: [
      'Family law in Pakistan is partly federal and partly provincial. Lahore follows Punjab’s statutes and Karachi follows Sindh’s; Islamabad follows the laws Parliament makes for the Capital Territory. For a couple marrying in the sectors or in the rural Union Councils around Tarnol, Bhara Kahu or Sihala, this means the Islamabad Capital Territory Child Marriage Restraint Act 2025 and the ICT local government framework apply.',
      'The 2025 Act fixes 18 as the minimum age for both parties and makes solemnising or registering an underage marriage an offence. We confirm both parties’ ages from their CNIC or passport before anything else, and we will not take part in a marriage where either is below 18.',
    ] },
    { eyebrow: 'Registration', title: 'How a Nikah Is Recorded in the Capital', body: [
      'A licensed Nikah Registrar solemnises or witnesses the Nikah and lodges the Nikah Nama with the ICT Union Council that licensed them. That council keeps the register and can enter the marriage in NADRA’s system, which is what allows a computerised Marriage Registration Certificate to be issued.',
      'Islamabad residents sometimes hold a Nikah in Rawalpindi for family reasons. That is lawful, but the record will then sit with a Punjab council and Punjab’s age law applies, which is also 18 since 2026. We make sure both of you know where the record is kept, because NADRA and embassies will ask for it by council name.',
      'The statutes are available on [Pakistan Code](https://pakistancode.gov.pk/), and NADRA’s own guidance on civil registration is on [nadra.gov.pk](https://www.nadra.gov.pk/).',
    ] },
    { eyebrow: 'International', title: 'Diplomatic, Professional and Overseas Families', body: [
      'Islamabad has a large number of families with members working in the United Kingdom, the United States, Australia and the Gulf, and many professionals who move between postings. The most common arrangement we see is one spouse in Islamabad and the other overseas, marrying through a vakil appointed by a written authority.',
      'The authority is usually signed abroad in front of witnesses and then attested by a Pakistani mission or apostilled, depending on the country. We prepare it in a form the registrar will accept and tell the signatory exactly what to bring. A video link can let the absent spouse and relatives follow the ceremony; the registered paperwork is what gives the marriage its legal record.',
    ] },
    { eyebrow: "Sectors", title: "Islamabad Sectors and Societies", body: [
      "Clients contact us from F-6, F-7, G-9, G-11, I-8, E-11, DHA and Bahria Town, and from the newer sectors along the Srinagar Highway. Note that parts of DHA and Bahria Town fall within Rawalpindi district rather than the Capital Territory, so the age law is the same but the registering council is not.",
      "We check that boundary for every address before the date is fixed.",
    ] },
    { eyebrow: 'Court marriage', title: 'Court Marriage in Islamabad', body: [
      'A court marriage in Islamabad is not a hearing before a judge. It is a Nikah arranged with a lawyer, with affidavits in which each adult confirms free consent, followed by registration at an ICT Union Council. The affidavits are often attested at the district courts.',
      'Islamabad and Rawalpindi matters are coordinated through Kashif Mumtaz, Advocate High Court. We keep the process formal and documented, and we decline any matter where consent is unclear.',
    ] },
    { eyebrow: "Online by design", title: "Serving Islamabad Without a Front Desk", body: [
      "Our Islamabad work is done online. Identity papers and drafts are exchanged on WhatsApp, the Nikah is arranged with a licensed Nikah Registrar, and the record is lodged with the competent ICT Union Council.",
      "For overseas families this is usually the point: nobody needs to take leave just for a first meeting.",
    ] },
    { eyebrow: 'Documents', title: 'Your Islamabad Checklist', body: [
      { ul: [
        'CNIC, NICOP or passport for both parties and two adult witnesses.',
        'Proof that any earlier marriage has ended.',
        'Arbitration Council permission under section 6 of the 1961 Ordinance where the husband is already married.',
        'Agreed Mehr and any terms for the Nikah Nama.',
        'Signed and attested vakil authority if a party is abroad.',
      ] },
      'See the [Pakistan overview](/pakistan/) or [our services](/our-services/) for the full scope.',
    ] },
  ],
  siblings: ['rawalpindi', 'peshawar', 'lahore'],
  faq: [
    ['What is the legal minimum age of marriage in Islamabad?', 'Eighteen for both parties, under the Islamabad Capital Territory Child Marriage Restraint Act 2025.'],
    ['Which office registers a Nikah in Islamabad?', 'The ICT Union Council that licensed the Nikah Registrar. The council keeps the register and enters the marriage in NADRA’s system.'],
    ['Can we hold the Nikah in Rawalpindi and still live in Islamabad?', 'Yes, but the record will then be with a Punjab Union Council. That affects where you later apply for certificates.'],
    ['My fiancée is in Australia. Can we marry in Islamabad?', 'Yes, if she appoints a vakil by a written authority signed and attested in Australia. We prepare the draft and explain each formality.'],
    ['Is a court marriage in Islamabad a separate legal category?', 'No. It is a Nikah supported by affidavits of free consent and registered in the usual way.'],
    ['How do I start?', 'Message us on WhatsApp 0333-1127830 with where each of you lives and what you need the papers for. We reply with the steps and our fees in writing.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Islamabad – ICT Law and Registration', description: c.description })
export default function Page() { return <CityPage c={c} /> }
