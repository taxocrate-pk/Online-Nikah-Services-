import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'hyderabad',
  description: 'Online Nikah and court marriage in Hyderabad, Sindh: registration under the Sindh Local Government Act 2013, the Sindh Child Marriages Restraint Act 2013, Hindu marriage registration in Sindh and papers for families abroad.',
  imageAlt: 'A modest couple at their Nikah, representing a registered marriage in Hyderabad, Sindh',
  image: '/hero-nikah.webp',
  lead: 'Hyderabad is Sindh’s second city and a centre for families from across interior Sindh. We explain the Sindh rules, help with the documents and follow the Nikah through to registration.',
  intro: ['Sindh Set the National Lead on Marriage Age — and Hyderabad Follows Sindh Law.', 'A Nikah in Latifabad, Qasimabad or the old city is governed by the Muslim Family Laws Ordinance 1961 for registration and by the Sindh Child Marriages Restraint Act 2013 for age. The local council is constituted under the Sindh Local Government Act 2013.'],
  sections: [
    { eyebrow: 'Sindh age law', title: 'Eighteen for Both Parties Since 2013', body: [
      'In 2013 Sindh became the first province to fix 18 as the minimum age of marriage for both men and women, through the Sindh Child Marriages Restraint Act 2013. The Act makes it an offence to contract, solemnise, arrange or permit a marriage where either party is under 18. Nikah Registrars in Hyderabad are expected to refuse such marriages.',
      'We confirm age from the CNIC or passport before anything else. We do not act in any matter where either person is under 18, and we do not advise on avoiding the law. The Act can be read on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Councils', title: 'Registration Through Hyderabad’s Local Councils', body: [
      'The Sindh Local Government Act 2013 organises the city into Union Committees within the urban corporation, and rural areas of the district into Union Councils. Whichever applies to your address, the licensed Nikah Registrar lodges the Nikah Nama with that council under section 5 of the 1961 Ordinance.',
      'The council keeps the register and can enter the marriage in NADRA’s system. That is the step that allows a computerised Marriage Registration Certificate to be issued. Families from Matiari, Tando Allahyar or Jamshoro sometimes hold the Nikah in Hyderabad city for convenience; the record will then sit with the Hyderabad council rather than their home district, which is worth knowing in advance.',
    ] },
    { eyebrow: "Where clients are", title: "Hyderabad Localities", body: [
      "We regularly assist families from Latifabad, Qasimabad, Saddar, Hirabad, Citizen Colony and Autobhan Road. Latifabad and Qasimabad have their own urban councils, so we confirm which one will register your Nikah.",
      "We do not hold offices in these areas, and none is needed: the work is done on WhatsApp.",
    ] },
    { eyebrow: 'Other communities', title: 'Hindu and Christian Marriages in Hyderabad', body: [
      'Hyderabad and the surrounding districts have significant Hindu and Christian communities. Their marriages are governed by different laws: Hindu marriages in Sindh are registered under the Sindh Hindu Marriage Act 2016 (as amended), and Christian marriages under the Christian Marriage Act 1872. The Muslim Family Laws Ordinance does not apply to them.',
      'If you are unsure which law applies — for example, in a marriage between people of different faiths — ask before making arrangements. We will explain the legal position as it stands and will not express religious views.',
    ] },
    { eyebrow: "Online service", title: "Hyderabad Families Are Served Online", body: [
      "We assist Hyderabad families without any office visit. Papers are reviewed on WhatsApp, the Nikah is solemnised and registered through a licensed Nikah Registrar, and the Nikah Nama is lodged with the competent Union Committee or Union Council.",
      "You attend only the steps the law requires, and we tell you which those are in advance.",
    ] },
    { eyebrow: 'Abroad', title: 'Families in the Gulf and North America', body: [
      'Hyderabad families commonly have relatives in the UAE, Saudi Arabia and the United States. If a spouse cannot attend, the law allows a vakil appointed by a written authority. The authority is signed abroad before witnesses and attested by a Pakistani mission or apostilled, then presented to the registrar, who records the vakil and the witnesses on the Nikah Nama.',
      'For a court marriage — a Nikah supported by affidavits of free consent, usually attested at the district courts and then registered — the same registration rules apply. Where families are split between the two cities, see also the [Karachi page](/online-nikah-marriage-court-marriage-in-karachi/).',
    ] },
    { eyebrow: 'Documents', title: 'Your Hyderabad Checklist', body: [
      { ul: [
        'CNICs of both parties and two adult witnesses; NICOP or passport for anyone abroad.',
        'Proof that any previous marriage has ended.',
        'Arbitration Council permission if the husband is already married.',
        'Agreed Mehr and conditions for the Nikah Nama.',
        'Attested vakil authority, if relevant.',
      ] },
      'For the national process see the [Pakistan page](/pakistan/); for our scope, see [our services](/our-services/).',
    ] },
  ],
  siblings: ['karachi', 'multan', 'quetta'],
  faq: [
    ['What is the minimum age of marriage in Hyderabad?', 'Eighteen for both parties under the Sindh Child Marriages Restraint Act 2013.'],
    ['Which council registers a Nikah in Hyderabad?', 'The Union Committee or Union Council for the area, constituted under the Sindh Local Government Act 2013.'],
    ['Does the Muslim Family Laws Ordinance apply to Hindu marriages?', 'No. Hindu marriages in Sindh are registered under the Sindh Hindu Marriage Act 2016, as amended.'],
    ['Can my husband-to-be in the US be represented?', 'Yes, through a vakil appointed by a written authority signed in the US and apostilled or attested.'],
    ['Can we get a NADRA certificate after the Nikah?', 'Yes, once the council has entered the marriage in NADRA’s system.'],
    ['How do we get in touch?', 'WhatsApp 0333-1127835. Tell us where each of you lives and what the documents are for.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Hyderabad, Sindh – Registration Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
