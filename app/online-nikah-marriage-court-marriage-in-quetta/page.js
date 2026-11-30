import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'quetta',
  description: 'Online Nikah and court marriage in Quetta: Balochistan local council registration under the 1961 Ordinance, the Child Marriage Restraint Act 1929 framework, remote coordination and documents for families abroad.',
  imageAlt: 'A remote Nikah coordinated over a laptop video call, useful for families in Quetta and abroad',
  image: '/support-video-call.webp',
  lead: 'Quetta families are often spread across Balochistan, Karachi and the Gulf. We coordinate remotely, explain how registration works in the province and help prepare a Nikah Nama that will stand up later.',
  intro: ['Distance Is the Main Challenge in Balochistan; Paperwork Is the Answer.', 'Balochistan is Pakistan’s largest province by area, and relatives may be hundreds of kilometres apart. The legal steps are the same as elsewhere — a licensed registrar, a properly completed Nikah Nama and an entry with the local council — but planning them remotely needs more care.'],
  sections: [
    { eyebrow: 'Framework', title: 'Which Laws Govern a Quetta Nikah?', body: [
      'The Muslim Family Laws Ordinance 1961 applies in Balochistan. It requires every Muslim marriage to be registered by a Nikah Registrar licensed by the local council, and it governs a second marriage and the procedure for divorce. Balochistan’s local government law sets up the councils: Union Councils in rural areas, and urban councils within the Quetta Metropolitan Corporation area.',
      'On the minimum age, Balochistan has not, to our knowledge, replaced the Child Marriage Restraint Act 1929 with its own Act, so the 1929 Act framework continues to apply. Because provincial proposals have been discussed and the position could change, we do not state a figure here. We act only for adults, check identity documents at the first stage and refuse any matter the law treats as a child marriage.',
      'The federal statutes can be read on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Remote planning', title: 'Arranging Everything Without Repeated Travel', body: [
      'Many Quetta couples come to us because travelling for each step is not practical. Most of the preparation can be done on WhatsApp: checking CNICs, agreeing the Mehr and the conditions to be written into the Nikah Nama, drafting a vakil authority and confirming the witnesses.',
      'What cannot be done remotely is the Nikah itself and the registrar’s entry. Those take place before the registrar, with the parties or their vakil and the witnesses present. We plan the day so that each person knows what to bring and what to sign, and we ask that the council entry is completed afterwards.',
    ] },
    { eyebrow: "Across the city", title: "Quetta Areas We Work With", body: [
      "We assist families from Jinnah Town, Satellite Town, Samungli Road, Cantt, Brewery Road and Zarghoon Road. Whichever area you are in, the Nikah is lodged with the council for the ceremony address, so we confirm that early.",
      "Because relatives are often spread between Quetta, Karachi and the Gulf, most planning is done remotely before anyone travels.",
    ] },
    { eyebrow: 'Overseas', title: 'Families in the Gulf and the United Kingdom', body: [
      'Quetta has families with members in the UAE, Saudi Arabia, Oman and Britain. Where a spouse cannot travel, the law allows representation by a vakil appointed in writing; the Nikah Nama records the vakil and the witnesses to the appointment. The authority must be signed abroad and then attested by a Pakistani mission or apostilled, depending on the country.',
      'Later, an overseas authority may ask for a NADRA Marriage Registration Certificate. It is issued after the council enters the marriage in NADRA’s system. Recognition abroad is for the foreign authority to decide; we make sure the Pakistani record is complete.',
    ] },
    { eyebrow: 'Court marriage', title: 'Court Marriage in Quetta', body: [
      'As elsewhere in Pakistan, “court marriage” in Quetta describes a Nikah arranged by a lawyer with affidavits of free consent, then registered with the local council. The affidavits are usually attested at the district courts in the city. It is not a separate form of marriage and no judge performs it.',
      'We need clear, independent instructions from both adults. We will not continue if either person appears to be under pressure.',
    ] },
    { eyebrow: "No travel for meetings", title: "Quetta Clients Are Served Remotely", body: [
      "We do not ask Quetta clients to travel to meet us. Copies of papers come to us on WhatsApp, we prepare the drafts, and the Nikah is registered through a licensed Nikah Registrar with the competent local council.",
      "Given the distances in Balochistan, this is often the most practical part of our service.",
    ] },
    { eyebrow: 'Checklist', title: 'Documents to Prepare in Quetta', body: [
      { ul: [
        'CNICs for both parties and the two witnesses; NICOP or passport for anyone abroad.',
        'Proof that any previous marriage has ended.',
        'Arbitration Council permission if the husband is already married.',
        'The vakil authority, signed and attested, where needed.',
      ] },
      'For the overall process, read the [Pakistan page](/pakistan/); for our scope of work, see [our services](/our-services/).',
    ] },
  ],
  siblings: ['peshawar', 'karachi', 'multan'],
  faq: [
    ['Which council registers a Nikah in Quetta?', 'The Union Council or urban council for the area, set up under Balochistan’s local government law. The licensed Nikah Registrar lodges the Nikah Nama there.'],
    ['What is the age law in Balochistan?', 'The Child Marriage Restraint Act 1929 framework continues to apply. We act only for adults and refuse any matter the law treats as a child marriage.'],
    ['Can most of the preparation be done remotely?', 'Yes. Documents, drafts and planning can be handled on WhatsApp. The Nikah and the registrar’s entry happen in person.'],
    ['Can a spouse in Oman be represented at a Quetta Nikah?', 'Yes, through a vakil appointed by a written authority attested by the Pakistani mission in Oman.'],
    ['Will we receive a NADRA certificate?', 'It can be issued once the council has entered the marriage in NADRA’s system.'],
    ['How are fees agreed?', 'We confirm our fees in writing on WhatsApp 0333-1127835 before starting. Official charges are separate.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Quetta – Balochistan Registration Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
