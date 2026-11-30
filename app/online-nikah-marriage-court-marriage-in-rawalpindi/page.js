import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'rawalpindi',
  description: 'Online Nikah and court marriage in Rawalpindi: Punjab Union Council registration, the 2026 Punjab minimum age of 18, twin-city questions with Islamabad and proxy Nikah for Pothohar families in Britain.',
  imageAlt: 'Hands signing a Nikah Nama with a fountain pen, as at a registered Rawalpindi Nikah',
  image: '/support-signing.webp',
  lead: 'Rawalpindi shares a boundary with Islamabad but not its laws. We help families on either side of that line, and the many Pothohari families in Britain, arrange a properly registered Nikah.',
  intro: ['One Road Separates Two Legal Systems.', 'A Nikah in Saddar, Satellite Town or Bahria Town Phase 7 falls under Punjab. A Nikah a few kilometres away in an Islamabad sector falls under the Capital Territory. Both now set 18 as the minimum age, but the registering councils, and therefore your future paperwork, are different.'],
  sections: [
    { eyebrow: "Local areas", title: "Rawalpindi Localities We Assist", body: [
      "We are often contacted by families in Satellite Town, Saddar, Bahria Town, Chaklala, Westridge, Gulraiz and Peshawar Road. Many of them have relatives in Bradford or Birmingham who want the Nikah registered here while they remain in the UK.",
      "Because some Bahria Town phases straddle the twin-city line, we confirm which council will hold the record before anything is signed.",
    ] },
    { eyebrow: 'Twin cities', title: 'Rawalpindi or Islamabad: Where Will the Record Sit?', body: [
      'Families in the twin cities often move between them without thinking about the boundary. For marriage, the boundary matters. A Rawalpindi Nikah is registered with a Union Council constituted under Punjab’s local government law. An Islamabad Nikah is registered with an ICT Union Council. Each keeps its own register and enters its own marriages in NADRA’s system.',
      'When couples later need a Marriage Registration Certificate, a divorce notice or a family court petition, the starting point is the council that holds the Nikah Nama. Some housing schemes straddle the line or sit in Rawalpindi district despite an Islamabad postal address. We check the actual council before the ceremony.',
      'If you are on the Islamabad side, see our [Islamabad page](/online-nikah-marriage-court-marriage-in-islamabad/).',
    ] },
    { eyebrow: 'Punjab law', title: 'Age and Registration Rules in Rawalpindi', body: [
      'Punjab’s 2026 child marriage legislation fixes 18 as the minimum age of marriage for men and women. Solemnising or registering an underage marriage is a criminal offence. We confirm age from the CNIC or passport at the outset, and we do not act in any underage matter.',
      'Registration itself is governed by section 5 of the Muslim Family Laws Ordinance 1961: a licensed Nikah Registrar records the marriage on the prescribed form and lodges it with the Union Council. Section 6 requires a husband with an existing wife to obtain prior written permission from the Arbitration Council before a further marriage. Both provisions are on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Britain and beyond', title: 'Pothohari Families in the United Kingdom', body: [
      'Rawalpindi and the wider Pothohar region have long-standing links with Britain, particularly with towns such as Bradford, Birmingham and Luton, as well as with the Gulf. A typical enquiry is from a British citizen who wants the Nikah registered in Rawalpindi while one spouse remains in the UK.',
      'The legal route for an absent spouse is to appoint a vakil by a written authority. In the UK this usually means signing before a solicitor or notary, obtaining an apostille, and then using the document in Rawalpindi. The Nikah Nama records the vakil and the witnesses to the appointment.',
      'Please note that a Nikah registered in Pakistan and a marriage recognised under UK law are separate questions. We make the Pakistani record complete and accurate; recognition in Britain is decided by the UK authorities.',
    ] },
    { eyebrow: "Remote", title: "No Need to Visit Us in Rawalpindi", body: [
      "Rawalpindi clients are served online from start to finish. We review your papers over WhatsApp, coordinate a licensed Nikah Registrar for the ceremony, and see the Nikah Nama registered with the correct Punjab Union Council.",
      "If you live in the UK, you can do almost all of the preparation from there.",
    ] },
    { eyebrow: 'Court marriage', title: 'Court Marriage at the Rawalpindi Courts', body: [
      'Court marriage in Rawalpindi means a Nikah arranged by a lawyer with affidavits in which both adults state that they marry freely, typically attested at the district courts, followed by registration at the Union Council. No judge conducts the Nikah.',
      'Islamabad and Rawalpindi matters are coordinated through Kashif Mumtaz, Advocate High Court. We keep each step documented and decline any request where either person’s consent is in doubt.',
    ] },
    { eyebrow: 'Getting ready', title: 'Documents for a Rawalpindi Nikah', body: [
      { ol: [
        'CNIC or NICOP of each party; a British passport is acceptable for a foreign national.',
        'Two adult witnesses with CNICs.',
        'Any previous divorce or death certificate.',
        'Arbitration Council permission where relevant.',
        'The apostilled or attested vakil authority, where one spouse is abroad.',
      ] },
      'More on the national process is on the [Pakistan page](/pakistan/), and the full scope of our help is under [our services](/our-services/).',
    ] },
  ],
  siblings: ['islamabad', 'peshawar', 'gujranwala'],
  faq: [
    ['Is a Rawalpindi Nikah governed by Islamabad law?', 'No. Rawalpindi is in Punjab, so Punjab’s local government and age laws apply. Islamabad has its own federal framework.'],
    ['What is the minimum age of marriage in Rawalpindi?', 'Eighteen for both parties under Punjab’s 2026 law.'],
    ['I am a British citizen. Can my Nikah be registered in Rawalpindi?', 'Yes. A foreign national can marry in Pakistan with a passport as identity. If you cannot attend, a vakil authority signed and apostilled in the UK is the usual route.'],
    ['Does a Pakistani Nikah count as a UK marriage?', 'That is a matter of UK law, decided by UK authorities. We prepare the Pakistani documents accurately but do not advise on UK recognition.'],
    ['Where is the NADRA certificate issued?', 'Through the Union Council that recorded the Nikah, once it has entered the marriage in NADRA’s system.'],
    ['Who coordinates Rawalpindi matters?', 'Kashif Mumtaz, Advocate High Court. Message us on WhatsApp 0333-1127830.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Rawalpindi – Punjab Registration Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
