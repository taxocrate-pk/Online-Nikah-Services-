import { CountryPage, makeMetadata, PageJsonLd, pakistanFaq } from '../layout'
export const metadata=makeMetadata('Online Nikah Services in Pakistan','Online Nikah services in Pakistan: ceremony planning, document review, witnesses, Wakeel options and local registration assistance.','/pakistan/')
const opening = {
  "title": "Online Nikah Services in Pakistan",
  "h2": "Plan Your Online Nikah in Pakistan Before You Book",
  "offer": "We provide online Nikah services in Pakistan, including ceremony planning, document review and registration assistance where applicable. If you are in different cities or countries, we help you work out how each of you can participate and which arrangements need to be confirmed before you choose a date.",
  "bodyHeading": "Planning Your Online Nikah in Pakistan",
  "paragraphs": [
    "Start by telling us where both partners live, where the Nikah arrangements are expected to be made, and which documents you need afterwards. A couple in two Pakistani cities may face different practical questions from a couple planning the Nikah from abroad. We check the proposed format, identity, free consent, witnesses and agreed Mehr before giving you a document checklist.",
    "Some couples want to join directly. Others ask whether one party should appoint a Wakeel, meaning a representative authorised to act on their behalf. We explain the difference and review the formalities that apply to your arrangement. A Wakeel does not replace either person’s consent, and not every case needs the same authority or attestation.",
    "We then separate the ceremony from registration and later paperwork. The signed Nikahnama records the marriage terms. Where registration is arranged in Pakistan, the responsible registrar and local authority handle the official record; the computerised marriage certificate is a separate document. If you need the papers for an overseas application, tell us at the start so we can flag translation, attestation or recognition questions without promising overseas acceptance."
  ]
}
export default function Page(){return <><CountryPage isPakistan data={{name:'Pakistan', opening, showPageGuide:true}}/><PageJsonLd breadcrumb={[["Home","/"],["Pakistan","/pakistan/"]]} service="Online Nikah Services in Pakistan" faq={pakistanFaq}/></>}
