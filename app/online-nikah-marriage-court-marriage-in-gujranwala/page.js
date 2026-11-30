import { CityPage, cityMetadata } from '../../components/CityPage'

const c = {
  key: 'gujranwala',
  description: 'Online Nikah and court marriage in Gujranwala: Punjab Union Council registration, Punjab’s 2026 age law, remarriage after divorce, the Arbitration Council and vakil authorities for spouses working abroad.',
  imageAlt: 'A Pakistani couple signing a Nikah Nama, as at a registered Nikah in Gujranwala',
  lead: 'Gujranwala enquiries often involve a second chapter: a remarriage after divorce, or a spouse who works in Greece, Italy or the Gulf. We explain the legal requirements and prepare the papers properly.',
  intro: ['Remarriage and Absent Spouses Raise the Most Questions in Gujranwala.', 'A first Nikah between two unmarried adults is straightforward on paper. Things become more involved when one party was married before, or when the husband already has a wife. Pakistani family law sets out specific steps for each situation, and registrars in Gujranwala will ask for proof.'],
  sections: [
    { eyebrow: "Online", title: "Gujranwala Clients Are Served Remotely", body: [
      "We work with Gujranwala families online. Divorce papers, Arbitration Council documents and identity cards are reviewed on WhatsApp; the Nikah is arranged through a licensed Nikah Registrar; and registration is completed with the competent Union Council.",
      "There is no need to visit an office of ours, and we do not claim one in the city.",
    ] },
    { eyebrow: 'Remarriage', title: 'Marrying Again After Divorce or Khula', body: [
      'Under section 7 of the Muslim Family Laws Ordinance 1961, a husband who pronounces talaq must give written notice to the Chairman of the Union Council and a copy to the wife. The divorce becomes effective after the period set by the Ordinance unless revoked, and the Union Council can then issue a certificate showing that the divorce is effective. Where a marriage was dissolved by a family court, the decree and its follow-up through the council serve the same purpose.',
      'A registrar in Gujranwala will want to see that evidence before registering a new Nikah for a previously married woman or man. If the paperwork from the first marriage is incomplete — notice never sent, certificate never issued — it is better to sort that out first. We review those papers at the start.',
    ] },
    { eyebrow: 'Existing wife', title: 'The Arbitration Council and Section 6', body: [
      'Section 6 of the 1961 Ordinance requires a man who has a living wife to apply to the Arbitration Council, through the Union Council, for written permission before contracting another marriage. The application must state reasons and whether the existing wife consents. Marrying without that permission has legal consequences under the Ordinance.',
      'We explain the requirement plainly and only assist where the law is followed. The text of the Ordinance is on [Pakistan Code](https://pakistancode.gov.pk/).',
    ] },
    { eyebrow: 'Working abroad', title: 'Spouses in Greece, Italy, Spain and the Gulf', body: [
      'Gujranwala has many families with men working in southern Europe and the Gulf, and leave is often short or uncertain. If the groom cannot attend, he can appoint a vakil by a written authority signed before witnesses and authenticated through the Pakistani consulate or by apostille. The Nikah Nama records the vakil and the witnesses to that appointment.',
      'We draft the authority with the exact identity details from his CNIC and passport and tell him what to take to the consulate. The same care applies if the bride is the one abroad.',
    ] },
    { eyebrow: "Neighbourhoods", title: "Gujranwala Areas We Hear From", body: [
      "We are regularly contacted by families in Satellite Town, Model Town, DC Colony, Peoples Colony, Citi Housing and Wapda Town, and from Kamoke and Wazirabad. Many have a husband or son working in Greece or Italy.",
      "We check the Union Council for the ceremony address in each case, since it will hold the record for any future divorce notice or certificate.",
    ] },
    { eyebrow: 'Registration and age', title: 'Union Council, NADRA and the Punjab Age Rule', body: [
      'The licensed Nikah Registrar lodges the Nikah Nama with the Union Council in Gujranwala, Kamoke, Wazirabad or wherever the Nikah takes place. The council records it and can enter it in NADRA’s system, after which a computerised Marriage Registration Certificate can be issued.',
      'Punjab’s 2026 legislation sets 18 as the minimum age for both parties. We verify age at the outset and do not act in underage matters.',
      'A court marriage in Gujranwala — a Nikah supported by affidavits of free consent, typically attested at the district courts — is registered in exactly the same way.',
    ] },
    { eyebrow: 'Documents', title: 'Papers for a Gujranwala Nikah', body: [
      { ol: [
        'CNICs of both parties and two adult witnesses.',
        'For a previously married party: divorce effectiveness certificate, khula or dissolution decree, or death certificate.',
        'For a husband with an existing wife: Arbitration Council permission.',
        'The authenticated vakil authority, where one party is abroad.',
      ] },
      'The national process is on the [Pakistan page](/pakistan/), and everything we handle is listed under [our services](/our-services/).',
    ] },
  ],
  siblings: ['sialkot', 'lahore', 'faisalabad'],
  faq: [
    ['Can a divorced woman remarry in Gujranwala?', 'Yes, once the earlier marriage has legally ended. The registrar will usually ask for the Union Council certificate or the court decree.'],
    ['What if the divorce notice was never sent to the Union Council?', 'The notice requirement under section 7 should be dealt with first. Send us the papers and we will explain the options.'],
    ['Does a second marriage need permission?', 'Yes. A man with a living wife needs written permission from the Arbitration Council under section 6 of the 1961 Ordinance.'],
    ['Can my husband in Greece be represented at the Nikah?', 'Yes, through a vakil authority signed in Greece and authenticated by the consulate or apostille.'],
    ['What is the minimum age in Gujranwala?', 'Eighteen for both parties under Punjab’s 2026 law.'],
    ['How do we begin?', 'Send a WhatsApp message to 0333-1127835 with a short outline. We reply with the steps and our fees in writing.'],
  ],
}

export const metadata = cityMetadata({ key: c.key, title: 'Online Nikah and Court Marriage in Gujranwala – Remarriage and Proxy Guide', description: c.description })
export default function Page() { return <CityPage c={c} /> }
