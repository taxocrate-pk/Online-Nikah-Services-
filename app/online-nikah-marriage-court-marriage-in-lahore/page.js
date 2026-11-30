import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'lahore',
  description: 'Online Nikah and court marriage in Lahore: Punjab Union Council registration, the 2026 Punjab minimum age of 18, proxy Nikah for families abroad and the documents a Lahore registrar expects.',
  imageAlt: 'A bride and groom in traditional dress at a Nikah ceremony in Lahore',
  image: '/hero-dulha-dulhan.webp',
  lead: 'For couples in Lahore and for Lahori families living in Britain, Canada or the Gulf. We set out the Punjab rules, draft the papers and keep the ceremony and the registration in step.',
  intro: ['In Lahore, the Union Council Record Is What Everything Else Depends On.', 'A Lahore Nikah is solemnised under Islamic rites and registered under the Muslim Family Laws Ordinance 1961. Punjab’s 2026 legislation now fixes 18 as the minimum age. Overseas offices, NADRA and the courts will all trace back to one entry at one Union Council, so getting that entry right matters more than the venue or the guest list.'],
  sections: [
    { eyebrow: "How we work", title: "Handled Online for Lahore Clients", body: [
      "You do not need to cross Lahore traffic to see us. We work with Lahore clients remotely: you send copies of your documents on WhatsApp, we check them and draft what is needed, and the Nikah is solemnised and registered through a licensed Nikah Registrar with the right Union Council.",
      "That makes no difference to the legal record. What matters is the registrar’s licence and the council entry, not where the first consultation happened.",
    ] },
    { eyebrow: 'Punjab law', title: 'The Legal Framework for a Lahore Marriage', body: [
      'Three pieces of law shape a Muslim marriage in Lahore. The Muslim Family Laws Ordinance 1961 requires registration by a licensed Nikah Registrar and sets the rules on a second marriage and on divorce notices. Punjab’s local government law creates the Union Councils that license registrars and keep the register. And Punjab’s 2026 child marriage legislation sets 18 as the minimum age for both the bride and the groom.',
      'That last change is recent. Older guides written for Punjab may still quote the lower age that applied under the 1929 Act; they are out of date. A registrar in Lahore should now refuse to register a Nikah where either party is under 18, and we will not act in such a matter.',
      'You can read the federal and provincial statutes on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: "Neighbourhoods", title: "Lahore Areas Our Clients Come From", body: [
      "Enquiries reach us from right across the city: DHA, Gulberg, Johar Town, Model Town, Bahria Town, Iqbal Town, Wapda Town and Garden Town among them. A Nikah read in Bahria Town and one read in Model Town will be lodged with different Union Councils, which is why we ask for the exact ceremony address early.",
      "We do not keep offices in these neighbourhoods; the first conversation takes place on WhatsApp, wherever you are.",
    ] },
    { eyebrow: 'Which office', title: 'Finding the Right Union Council in Lahore', body: [
      'Lahore district has a large number of Union Councils, from the old Walled City to Raiwind and the DHA phases. The registrar who solemnises or registers the Nikah lodges it with the council that licensed them, and the council secretary is the person who later enters the marriage in NADRA’s system for the computerised certificate.',
      'Problems tend to arise when a Nikah is read in one area by a registrar from another and nobody checks where the form ended up. Before the date, we confirm which council will hold the record and make sure the registrar is licensed there. Afterwards, we ask for the council entry so the NADRA Marriage Registration Certificate can follow.',
    ] },
    { eyebrow: 'Abroad', title: 'Lahori Families in the UK, Canada and the Gulf', body: [
      'A large share of our Lahore enquiries come from abroad: a groom in Manchester, a bride’s brother in Toronto, parents in Johar Town who want the Nikah read at home. Where one spouse cannot travel, the usual legal route is a vakil appointed by a written authority, signed in front of witnesses. The Nikah Nama records the vakil and the witnesses to the appointment.',
      'A power of attorney signed in Britain or Canada usually needs notarisation and an apostille or consular attestation before it is used in Lahore. We draft it in English with the particulars the registrar will look for, so the person abroad signs it once.',
      'If you need the documents for a spouse visa later, tell us at the start. The overseas authority decides what it accepts; we make sure the Pakistani side is complete and consistent.',
    ] },
    { eyebrow: 'Court marriage', title: 'Court Marriage in Lahore: What Actually Happens', body: [
      'In Lahore, “court marriage” is a familiar phrase for a Nikah arranged with a lawyer, often near the district courts, where both parties sign affidavits confirming that they marry of their own free will. The Nikah is then solemnised and registered at the Union Council in the normal way. No judge performs the marriage.',
      'Adults have the legal right to marry with their free consent. Our role is to make sure the consent is documented, both parties are eligible, and the registration is genuine. Lahore matters are coordinated through Junaid Kahloon, Advocate High Court.',
    ] },
    { eyebrow: 'Checklist', title: 'What to Prepare', body: [
      { ol: [
        'CNICs of the bride, groom and two adult witnesses; NICOP or passport for anyone overseas.',
        'Evidence that any earlier marriage has ended (divorce effectiveness certificate, court decree or death certificate).',
        'Arbitration Council permission if the groom has a living wife.',
        'Agreed Mehr, and any conditions the bride wants written into the Nikah Nama, including the delegated right of divorce.',
        'The attested vakil authority, if one party is abroad.',
      ] },
      'For the national process see [Nikah in Pakistan](/pakistan/); for everything we handle, see [our services](/our-services/).',
    ] },
  ],
  siblings: ['gujranwala', 'faisalabad', 'sialkot'],
  faq: [
    ['What is the minimum marriage age in Lahore now?', 'Eighteen for both parties under Punjab’s 2026 law. We do not act in any marriage where either person is under 18.'],
    ['Does a Lahore Nikah have to be registered?', 'Yes. Section 5 of the Muslim Family Laws Ordinance 1961 requires registration by a licensed Nikah Registrar, who lodges the Nikah Nama with the Union Council.'],
    ['Can I marry in Lahore while living in the UK?', 'Yes, through a vakil appointed in writing, if you cannot attend. The authority signed in the UK normally needs notarising and an apostille or attestation. We draft it and explain the signing.'],
    ['Is court marriage in Lahore performed by a judge?', 'No. It is a Nikah with affidavits of free consent prepared by a lawyer, followed by Union Council registration.'],
    ['How do we get a NADRA marriage certificate in Lahore?', 'Once the Union Council records the Nikah, its secretary can enter it in NADRA’s system, and the certificate is issued through the council.'],
    ['Who handles Lahore matters?', 'Lahore matters are coordinated through Junaid Kahloon, Advocate High Court. Contact is on WhatsApp 0333-1127830.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Lahore – Punjab Union Council Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
