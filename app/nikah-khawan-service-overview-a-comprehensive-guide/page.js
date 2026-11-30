import { GuidePage, Section, guideMetadata } from '../../components/GuidePage'
import { Body } from '../../components/Rich'

const path = '/nikah-khawan-service-overview-a-comprehensive-guide/'
const title = 'Nikah Khawan Service in Pakistan – Role, Registrar and Registration'
const description = 'The difference between a Nikah khawan and a licensed Nikah Registrar in Pakistan, what each does on the day, why registration under the Muslim Family Laws Ordinance 1961 matters, and how to arrange both for an in-person or online Nikah.'

export const metadata = guideMetadata({ title, description, path })

const faq = [
  ['What is a Nikah khawan?', 'The person who reads the Nikah, conducting the offer and acceptance and the sermon according to the family’s tradition. Families often ask a respected scholar or imam to do this.'],
  ['Is a Nikah khawan the same as a Nikah Registrar?', 'Not necessarily. A Nikah Registrar is licensed by the Union Council to register marriages under the Muslim Family Laws Ordinance 1961. Sometimes one person holds both roles; often they are different people.'],
  ['What happens if the Nikah khawan is not a registrar?', 'The Nikah must still be registered by a licensed registrar, who must be present or otherwise properly involved so that the Nikah Nama is completed and lodged with the council.'],
  ['Can a Nikah khawan join online?', 'A family may wish to include a scholar by video. Whether that is appropriate in religious terms is for the family and their scholar. Legally, registration still needs a licensed registrar and a correctly completed Nikah Nama.'],
  ['Can you arrange a Nikah khawan?', 'We can coordinate a Nikah Registrar and, where the family wishes, help arrange someone to read the Nikah. Many families prefer to invite their own scholar, which is entirely their choice.'],
  ['Do you charge separately for the registrar?', 'Our fees are confirmed in writing. Registrar and council charges are official or third-party costs and are listed separately.'],
]

const s = [
  ['01', 'Two roles', 'Nikah Khawan and Nikah Registrar', [
    'Families in Pakistan use “Nikah khawan” for the person who reads the Nikah — who leads the offer and acceptance, recites the sermon and conducts the ceremony according to the family’s tradition. The term has no statutory definition.',
    'The Nikah Registrar is a statutory office. Under section 5 of the Muslim Family Laws Ordinance 1961, the Union Council grants licences to Nikah Registrars, and every Muslim marriage must be registered by one of them on the prescribed Nikah Nama. The registrar is responsible for completing the form correctly and lodging it with the council.',
    'Sometimes the same person is both a respected reader of the Nikah and a licensed registrar. Often they are different people, and that is perfectly normal, provided the registrar does their part.',
  ]],
  ['02', 'Choosing', 'Choosing Who Reads the Nikah', [
    'The choice of Nikah khawan is a personal and religious one. Some families invite the imam of their local mosque; others ask a relative or a scholar from their own school of thought. We do not express views on who should read a Nikah or how; families should follow the guidance they trust.',
    'What we do advise is that the family tells the registrar in advance who will read the Nikah, so that the registrar can plan how the Nikah Nama will be completed and signed.',
  ]],
  ['03', 'On the day', 'What Happens at a Registered Nikah', [
    { ol: [
      'Identity documents of the bride, groom (or their vakil) and witnesses are checked against the draft Nikah Nama.',
      'The Nikah is read, with offer and acceptance in the presence of witnesses.',
      'The Nikah Nama is completed: parties, vakil if any, witnesses, Mehr, delegated right of divorce and any special conditions.',
      'The parties, witnesses and registrar sign, and the registrar affixes the licence details.',
      'The registrar lodges the Nikah Nama with the Union Council, which can then enter the marriage in NADRA’s system.',
    ] },
    'The Ordinance and its rules are on [Pakistan Code](https://pakistancode.gov.pk/).',
  ]],
  ['04', 'Common gaps', 'Where Problems Usually Arise', [
    { ul: [
      'A Nikah read by someone who is not a licensed registrar, with no registrar involved at all.',
      'A registrar who completes the form but never lodges it with the council.',
      'Blank Mehr or conditions columns that later cause disputes.',
      'Wrong CNIC numbers or name spellings that prevent a NADRA certificate.',
    ] },
    'Each of these is avoidable with a little planning before the day.',
  ]],
  ['05', 'Checking a registrar', 'How to Check That a Registrar Is Licensed', [
    'Ask the registrar, before the day, which Union Council issued the licence and what the licence number is. The registrar’s stamp on the Nikah Nama should show those details. If the Nikah is to be held away from the bride’s home area, confirm that the registrar is able to register it and which council will keep the record.',
    'After the Nikah, ask for your copy of the Nikah Nama and check that the registration number is filled in. Then ask the council whether the entry has been made in NADRA’s system. These small checks are the best protection against an unregistered marriage.',
  ]],
  ['06', 'Remote', 'Nikah Khawan and Registrar for an Online Nikah', [
    'Where one party is abroad, the registrar’s role is unchanged: they record the vakil appointed by the absent party and the witnesses to the appointment, and register the Nikah in the usual way. Families who want relatives abroad to watch can add a video link. See our guides on [online Nikah documentation](/online-nikah-documentation-by-expert-lawyers/) and the [NADRA marriage certificate](/nadra-marriage-certificate-in-pakistan/), or [our services](/our-services/).',
  ]],
]

export default function Page() {
  return <GuidePage rawTitle date="2026-11-30" path={path} crumb="Nikah khawan service" eyebrow="NIKAH KHAWAN"
    h1="Nikah Khawan Service: A Practical Overview" headline="Nikah Khawan Service in Pakistan: Role, Registrar and Registration" description={description}
    image="/hero-dulha-dulhan.webp" imageAlt="A bride and groom seated together at their Nikah ceremony"
    lead="Who reads the Nikah, who registers it, and how to make sure both roles are covered so the marriage has a proper legal record."
    intro={['The Family Chooses Who Reads the Nikah; the Law Requires a Licensed Registrar.', 'A Nikah khawan leads the ceremony. A Nikah Registrar, licensed by the Union Council, records it on the Nikah Nama and lodges it. Sometimes one person does both; the important thing is that the registration actually happens.']}
    faq={faq} waMessage="Hello, I would like to arrange a Nikah Registrar or Nikah khawan.">
    {s.map(([n, e, t, b]) => <Section key={n} n={n} eyebrow={e} title={t}><Body blocks={b} /></Section>)}
  </GuidePage>
}
