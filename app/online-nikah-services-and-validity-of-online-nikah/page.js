import { GuidePage, Section, guideMetadata } from '../../components/GuidePage'
import { Body } from '../../components/Rich'

const path = '/online-nikah-services-and-validity-of-online-nikah/'
const title = 'Validity of Online Nikah in Pakistan – Legal Recognition and Registration'
const description = 'How Pakistani law treats an online Nikah: what the Muslim Family Laws Ordinance 1961 requires, the vakil (proxy) route recorded on the Nikah Nama, video-only arrangements, registration with the Union Council and use of the papers abroad.'

export const metadata = guideMetadata({ title, description, path })

const faq = [
  ['Is an online Nikah legally recognised in Pakistan?', 'Pakistani law does not create a separate category called “online Nikah”. What the law requires is that a Muslim marriage is registered by a licensed Nikah Registrar on the prescribed Nikah Nama. Where that registration is properly completed, the marriage has a legal record in the ordinary way.'],
  ['What is the most widely used legal route when one party is abroad?', 'Appointing a vakil (attorney) by a written authority. The Nikah Nama has columns for the vakil and for the witnesses to the appointment, so this route fits within the existing registration form.'],
  ['Can a Nikah done only over video be registered?', 'The statute does not expressly deal with it, and registrars and councils may take different approaches. Many will only register where a vakil or the party is physically present. We explain the options before any date is set.'],
  ['Will a Pakistani online Nikah be accepted in the UK, Canada or the Gulf?', 'That depends on the law of the country concerned and is decided by its authorities. We make the Pakistani record complete; we do not promise recognition abroad.'],
  ['Do you give religious rulings on online Nikah?', 'No. We are a legal-services team. This page describes the legal position only. For a religious ruling, consult a scholar you trust.'],
  ['What makes an online Nikah unsafe legally?', 'Usually the absence of registration: a ceremony that is never entered by a licensed registrar, a Nikah Nama with wrong details, or no NADRA record. These are the gaps we focus on closing.'],
]

const s = [
  ['01', 'The question', 'What “Valid” Means in Legal Terms', [
    'People use the word “valid” in two senses. One is religious: whether the Nikah meets the conditions of the faith as their scholars understand them. The other is legal: whether the State has a record of the marriage that courts, NADRA, passport offices and foreign embassies will rely on. This guide deals only with the second sense.',
    'We are lawyers and coordinators, not a religious authority. Families who want guidance on the religious side should speak to a scholar they trust; we then arrange the paperwork around that guidance.',
  ]],
  ['02', 'The statute', 'What Pakistani Law Requires', [
    'The Muslim Family Laws Ordinance 1961 is the central statute. Section 5 requires every marriage solemnised under Muslim law to be registered by a Nikah Registrar licensed by the Union Council (or the equivalent local council in each province). Registration is made on the prescribed Nikah Nama, and the registrar lodges it with the council.',
    'The Ordinance does not mention online or video ceremonies. It concentrates on the record: who the parties are, who represented them, who witnessed, what Mehr was fixed and whether the husband has another wife. That is why, from a legal point of view, the reliable way to approach an online Nikah is to ask how each of those entries can be completed truthfully when one or both parties are not physically present.',
    'Failure to register is an offence under the Ordinance, although non-registration does not by itself make a marriage void. In practice, an unregistered Nikah causes serious problems later with NADRA certificates, passports, inheritance and visas.',
    'The text is available on [Pakistan Code](https://pakistancode.gov.pk/).',
  ]],
  ['03', 'Proxy route', 'The Vakil Route and the Nikah Nama', [
    'The printed Nikah Nama contains entries for a vakil appointed by the bride, and space to record the groom’s representative where needed, together with the witnesses to each appointment. A party who cannot attend can therefore appoint a vakil by a written authority, and the vakil attends before the registrar in their place.',
    { ul: [
      'The authority should name the vakil, identify the other party and, where agreed, set out the Mehr and conditions.',
      'If it is signed outside Pakistan, it usually needs attestation by a Pakistani mission or an apostille, depending on the country.',
      'The registrar checks the authority against the CNICs or passports before recording the Nikah.',
    ] },
    'Because this route fits the existing form, it is the arrangement registrars most readily accept. Families often add a video link so that the absent party and relatives can see and hear the ceremony.',
  ]],
  ['04', 'Video only', 'Ceremonies Conducted Entirely Over Video', [
    'Some couples ask whether both parties can simply join a video call with a registrar and witnesses, without any vakil. The statute is silent, and practice among registrars and councils is not uniform. Some will decline to register; others may ask for additional documents. We do not suggest that any one approach will be accepted everywhere.',
    'Our advice is therefore practical rather than doctrinal: plan for the route that produces a registrable Nikah Nama, and treat video as a way to include people rather than as the legal mechanism itself.',
  ]],
  ['05', 'Abroad', 'Using the Papers Outside Pakistan', [
    'After registration, the Union Council can enter the marriage in NADRA’s system and a computerised Marriage Registration Certificate can be issued. Foreign authorities usually ask for that certificate, often translated and authenticated. Whether a marriage contracted through a vakil is recognised in another country is for that country’s law. Read our guide to the [NADRA marriage certificate](/nadra-marriage-certificate-in-pakistan/) and see [our services](/our-services/) for the help we provide.',
  ]],
]

export default function Page() {
  return <GuidePage rawTitle date="2026-11-30" path={path} crumb="Validity of online Nikah" eyebrow="LEGAL POSITION"
    h1="Validity of Online Nikah in Pakistan" headline="Validity of Online Nikah in Pakistan: Legal Recognition and Registration" description={description}
    image="/support-video-call.webp" imageAlt="A Nikah ceremony coordinated over a laptop video call"
    lead="What Pakistani law requires for an online Nikah to have a proper legal record, and where the gaps usually are."
    intro={['Registration, Not the Video Call, Gives a Nikah Its Legal Record.', 'Pakistani law asks whether the marriage was registered by a licensed Nikah Registrar on the prescribed form. An online Nikah is legally sound when every entry on that form can be completed truthfully — usually through a vakil — and the form reaches the Union Council.']}
    faq={faq} waMessage="Hello, I would like to ask about the legal requirements for an online Nikah.">
    {s.map(([n, e, t, b]) => <Section key={n} n={n} eyebrow={e} title={t}><Body blocks={b} /></Section>)}
  </GuidePage>
}
