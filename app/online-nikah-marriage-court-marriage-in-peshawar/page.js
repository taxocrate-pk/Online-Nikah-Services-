import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'peshawar',
  description: 'Online Nikah and court marriage in Peshawar: registration through village and neighbourhood councils in Khyber Pakhtunkhwa, the Child Marriage Restraint Act 1929 framework, and proxy Nikah for families in the Gulf.',
  imageAlt: 'A Pakistani couple signing a Nikah Nama, as for a registered Nikah in Peshawar',
  lead: 'For families in Peshawar and across Khyber Pakhtunkhwa, and for sons and daughters working in Saudi Arabia, the UAE or Qatar. We explain how registration works in the province and prepare the papers.',
  intro: ['Khyber Pakhtunkhwa Registers Marriages Through Its Own Local Council System.', 'The Muslim Family Laws Ordinance 1961 applies in Peshawar as elsewhere, but the local tier that licenses Nikah Registrars and keeps the register is organised under the Khyber Pakhtunkhwa Local Government Act 2013, which uses village councils and neighbourhood councils. Knowing this helps when NADRA or an embassy asks which council holds your record.'],
  sections: [
    { eyebrow: 'Local councils', title: 'Village and Neighbourhood Councils, Not Only Union Councils', body: [
      'Families arriving from other provinces often ask for “the Union Council” in Peshawar. Under the Khyber Pakhtunkhwa Local Government Act 2013, the lowest tier is made up of village councils in rural areas and neighbourhood councils in urban areas such as Hayatabad, University Town or the old city. These councils perform the marriage registration functions under the 1961 Ordinance.',
      'In practice the Nikah Registrar lodges the Nikah Nama with the council for the area, and the council secretary maintains the register and enters the marriage in NADRA’s system. That entry is what allows a computerised Marriage Registration Certificate to be issued. We confirm the correct council and the registrar’s licence before the ceremony so that nothing has to be corrected later.',
    ] },
    { eyebrow: "Remote first", title: "Peshawar Matters Are Handled Online", body: [
      "You do not have to come to an office. We work with Peshawar families remotely: documents are checked on WhatsApp, a licensed Nikah Registrar conducts the registration, and the Nikah Nama is lodged with the competent village or neighbourhood council.",
      "This suits households where the decision-maker is working abroad and can only join by phone.",
    ] },
    { eyebrow: 'Age law', title: 'The Minimum Age Framework in Khyber Pakhtunkhwa', body: [
      'Unlike Sindh, Punjab and Islamabad, Khyber Pakhtunkhwa has not, so far as we can confirm, enacted its own replacement for the Child Marriage Restraint Act 1929. The 1929 Act framework therefore continues to apply in Peshawar. Provincial legislation on the subject has been under discussion, and the position may change.',
      'Because of that uncertainty we do not quote a figure on this page. What we can say plainly is that we only act for adults, we verify age from the CNIC or passport, and we will not take part in any marriage that the law treats as a child marriage. The 1929 Act and the 1961 Ordinance can be read on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Working abroad', title: 'Peshawar Families With Members in the Gulf', body: [
      'A large number of Peshawar households have members working in Saudi Arabia, the UAE, Qatar and Oman. Weddings are often planned around short leave, and sometimes the groom cannot travel at all. Pakistani law allows a party to be represented at the Nikah by a vakil appointed in writing, with the appointment witnessed and recorded on the Nikah Nama.',
      'The authority must be signed abroad and attested by the Pakistani embassy or consulate. We prepare it with the exact names, parentage and CNIC numbers the registrar will check, and we explain to the signatory what to bring to the mission.',
      'If the bride later applies for a family visa, the receiving country decides what it accepts. Our job is a clean and consistent Pakistani record.',
    ] },
    { eyebrow: 'Court marriage', title: 'Court Marriage in Peshawar', body: [
      'A court marriage in Peshawar is a Nikah supported by affidavits of free consent prepared by a lawyer, usually attested at the district courts, and then registered with the village or neighbourhood council. It is used by adults who want an independent written record of their consent.',
      'We approach these matters carefully and formally. We need clear instructions from both parties, and we will not proceed where there is any sign of pressure.',
    ] },
    { eyebrow: "Localities", title: "Peshawar Areas Families Write From", body: [
      "Families contact us from Hayatabad, University Town, Saddar, Gulbahar, Board Bazaar and Warsak Road, as well as from the older parts of the city. Each falls under its own neighbourhood council, which is where the Nikah Nama will be lodged.",
      "Most first contact comes from a brother or father working in the Gulf, so we keep the early stages entirely on WhatsApp.",
    ] },
    { eyebrow: 'Documents', title: 'What a Peshawar Registrar Will Ask For', body: [
      { ul: [
        'CNICs of the bride, groom and two adult witnesses; passports for foreign nationals.',
        'Proof that any earlier marriage has ended.',
        'Arbitration Council permission if the husband has a living wife, as section 6 of the 1961 Ordinance requires.',
        'Agreed Mehr and any conditions to be written into the Nikah Nama.',
        'The attested vakil authority, where one party is abroad.',
      ] },
      'Read the national guide on the [Pakistan page](/pakistan/) or see [our services](/our-services/).',
    ] },
  ],
  siblings: ['islamabad', 'rawalpindi', 'quetta'],
  faq: [
    ['Who registers a Nikah in Peshawar?', 'A licensed Nikah Registrar, who lodges the Nikah Nama with the village or neighbourhood council set up under the Khyber Pakhtunkhwa Local Government Act 2013.'],
    ['What age law applies in Peshawar?', 'The Child Marriage Restraint Act 1929 framework continues to apply in Khyber Pakhtunkhwa. We only act for adults and do not take part in any marriage the law treats as a child marriage.'],
    ['My brother is in Riyadh. Can his Nikah be held in Peshawar?', 'Yes, if he appoints a vakil by a written authority attested by the Pakistani mission in Saudi Arabia. We draft it for him.'],
    ['Can I get a NADRA marriage certificate in Khyber Pakhtunkhwa?', 'Yes. Once the council records the Nikah and enters it in NADRA’s system, the certificate can be issued through it.'],
    ['Is court marriage recognised in Peshawar?', 'A court marriage is a Nikah with affidavits of consent, registered like any other Nikah under the 1961 Ordinance.'],
    ['How do we start?', 'Send a WhatsApp message to 0333-1127835 with the city, where each of you lives and what you need. We reply with the steps and our fees in writing.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Peshawar – Khyber Pakhtunkhwa Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
