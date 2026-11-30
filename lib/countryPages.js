// Country pages. Each page has its own structure, headings, order and FAQs (SEO DNA 3.0).
// UK and Canada ranked in the top 10 before the November 2026 update: `legacy: true` keeps
// their title, H1, description and opening (~270 words) unchanged; everything below is new.

const MRC = '/nadra-marriage-certificate-in-pakistan/'
const VALIDITY = '/online-nikah-services-and-validity-of-online-nikah/'
const DOCS = '/online-nikah-documentation-by-expert-lawyers/'
const ISLAM = '/online-nikah-in-islam/'

export const countryPages = {
  'united-kingdom': {
    slug: 'united-kingdom', name: 'United Kingdom', legacy: true,
    lead: 'Clear, careful guidance for couples in the UK exploring an online Nikah with Pakistan-based arrangements.',
    description: 'Clear, careful guidance for couples in the UK exploring an online Nikah with Pakistan-based arrangements.',
    angle: 'Understand what a Nikah is — and what it is not — in your circumstances.',
    image: '/hero-uk.webp', imageAlt: 'A modest Muslim couple preparing for a Nikah in United Kingdom',
    serviceName: 'Online Nikah guidance for British-Pakistani couples',
    wa: 'Hello, I live in the UK and would like to ask about an online Nikah in Pakistan.',
    sections: [
      { eyebrow: 'Spouse visa evidence', title: 'How Is a Pakistani Nikah Used for a UK Spouse Visa?', body: [
        'For most British-Pakistani couples the Nikah is not the end of the paperwork. It is the first piece of evidence in a partner application to the Home Office. GOV.UK asks partner applicants to show [a marriage that is recognised in the UK](https://www.gov.uk/uk-family-visa/partner-spouse), and the UK generally accepts a marriage that was valid under the law of the country where it took place, so a Nikah solemnised in Pakistan and registered under section 5 of the Muslim Family Laws Ordinance 1961 is the starting point.',
        `Applicants usually rely on two Pakistani papers: the Nikah Nama itself, which is mostly in Urdu and needs a certified English translation, and the computerised [Marriage Registration Certificate](${MRC}) (MRC) that NADRA produces in English once the Union Council has entered the marriage. The Home Office looks at the whole relationship, and [Appendix FM of the Immigration Rules](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-fm-family-members) requires the couple to have met in person.`,
        'We make sure names, dates and CNIC or NICOP numbers match across the Pakistani papers. The visa decision belongs to UK Visas and Immigration, whose evidence list changes; check it when you apply.',
      ] },
      { eyebrow: 'Proxy Nikah', layout: 'wide', title: 'Can We Marry by Proxy if One of Us Is in Britain?', body: [
        'Under Pakistani law a Nikah can be contracted through an authorised representative (vakil), and the Nikah Nama has columns for one. Whether a British authority will treat a proxy marriage as valid for its own purposes is a separate question, so check current UK practice on proxy and remote marriages before you rely on one.',
        'In practice, the absent spouse signs a special power of attorney in Britain naming a trusted relative in Pakistan; it is notarised and authenticated, and the relative accepts the Nikah before the Nikah Registrar and two witnesses. Consent remains the spouse’s own; the attorney only conveys it.',
        `Where the marriage must support a visa, many couples prefer to attend in person. We explain both options and how [online Nikah validity](${VALIDITY}) is judged in Pakistan; take UK immigration advice before choosing.`,
      ] },
      { eyebrow: 'Authentication', title: 'Apostille, FCDO and MOFA: Which Stamp Goes Where?', body: [
        'Documents travel in two directions. Pakistani papers used in the UK, such as the MRC, are authenticated by Pakistan’s Ministry of Foreign Affairs (MOFA). Pakistan joined the Hague Apostille Convention with effect from March 2023, so MOFA can issue an apostille that the UK, a long-standing member, recognises.',
        'British papers used in Pakistan, such as a power of attorney or a UK final order or decree absolute, are usually notarised and then apostilled by the [FCDO Legalisation Office](https://www.gov.uk/get-document-legalised). Some Pakistani offices still want a Pakistan High Commission or consulate attestation too, so we check with the registrar before you post anything.',
      ] },
      { eyebrow: 'Checklist', layout: 'wide', title: 'Documents a UK-Based Couple Usually Gathers', body: [
        { table: { head: ['Document', 'Why it matters'], rows: [
          ['CNIC, NICOP or Pakistani passport', 'Identity entries on the Nikah Nama and NADRA record'],
          ['British passport', 'Identity for a spouse with no NADRA card'],
          ['Final order, decree absolute or death certificate', 'Freedom to marry again'],
          ['Special power of attorney, notarised and apostilled', 'Only if one spouse will not attend'],
          ['Details of two adult witnesses', 'They sign the Nikah Nama'],
        ] } },
        'Union Councils differ slightly, and the UK immigration list is separate, so treat this as a starting point.',
      ] },
      { eyebrow: 'NADRA records', title: 'NICOP, Dual Nationality and Your NADRA Record', body: [
        'Many British Pakistanis also hold a National Identity Card for Overseas Pakistanis (NICOP). Pakistan allows dual nationality with the UK, and a valid NICOP makes the NADRA side simpler because the marriage links to an existing family record. A spouse with only a British passport can still be registered, though extra papers may be asked for.',
        'Afterwards, update your marital status with NADRA so that NICOP renewals and a child’s registration reflect the same marriage.',
      ] },
      { eyebrow: 'Working remotely', layout: 'steps', title: 'How We Handle a UK Matter Remotely', lead: 'Pakistan is four or five hours ahead of the UK, so we fit calls around your working day.', steps: [
        ['Evening call', 'A short history: where each of you lives, nationality, earlier marriages and why you need the papers.'],
        ['Document check', 'You send clear scans on WhatsApp. We compare spellings with passports and CNIC or NICOP records before drafting.'],
        ['Proxy or attendance', 'If one of you stays in Britain, we draft the power of attorney and explain how to notarise and apostille it.'],
        ['Registration', 'A licensed Nikah Registrar solemnises the Nikah, the Union Council enters it, and we help with the NADRA and MOFA steps you need.'],
      ] },
    ],
    faqTitle: 'UK Residents Ask Us',
    faq: [
      ['Is the NADRA Marriage Registration Certificate enough for a UK spouse visa?', 'It is usually a key document, with the translated Nikah Nama, but the Home Office assesses the whole application and whether the relationship is genuine. Follow the current GOV.UK evidence list; no one can promise a visa outcome.'],
      ['My fiancé is British and cannot travel. Can his brother accept the Nikah for him?', 'Pakistani law allows a vakil to accept on his behalf if he signs a special power of attorney, notarised and apostilled in the UK first. Remember that UK authorities make their own assessment of proxy marriages for immigration purposes.'],
      ['Do I need FCDO legalisation or a Pakistan High Commission stamp?', 'For a UK document used in Pakistan, an FCDO apostille is usually the main step now that Pakistan is in the Apostille Convention. A few offices still ask for High Commission attestation, so we check first.'],
      ['I was divorced in a UK court. What will the Union Council want to see?', 'Bring the final order or decree absolute, apostilled. If the earlier marriage was registered in Pakistan, its ending may need to be on record there too.'],
      ['Can a British citizen without a NICOP be registered?', 'In many cases the marriage can be registered using a passport, though a foreign national may be asked for additional papers. We confirm what the specific council requires.'],
      ['We had a Nikah at a UK mosque. Is that a registered marriage?', 'A Nikah performed only at a mosque in England or Wales is generally not a legally registered marriage there without a civil registration. Ask us how a registered Nikah in Pakistan or a UK civil marriage fits your situation.'],
      ['How do we start from Britain?', 'Message 0333-1127835 on WhatsApp with where each of you lives, your nationalities and the date you have in mind. We send back a document list and our fees in writing.'],
    ],
    cta: ['Planning a Nikah From the UK?', 'Tell us where each of you lives and what the papers are for. We set out the Pakistani steps and our fees in writing.'],
  },

  canada: {
    slug: 'canada', name: 'Canada', legacy: true,
    lead: 'A practical guide for residents of Canada considering an online Nikah, document review and next steps.',
    description: 'A practical guide for residents of Canada considering an online Nikah, document review and next steps.',
    angle: 'Plan your Nikah with care, clarity and realistic expectations.',
    image: '/hero-canada.webp', imageAlt: 'A modest Muslim couple preparing for a Nikah in Canada',
    serviceName: 'Online Nikah guidance for Canadian-Pakistani couples',
    wa: 'Hello, I live in Canada and would like to ask about a Nikah in Pakistan.',
    sections: [
      { eyebrow: 'Read this first', layout: 'wide', title: 'Does IRCC Accept a Proxy or Online Nikah for Spousal Sponsorship?', body: [
        'Generally, no. [Section 5(c) of Canada’s Immigration and Refugee Protection Regulations](https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-5.html) does not treat someone as a spouse where one or both parties were not physically present at the marriage ceremony, with a narrow exception for members of the Canadian Armed Forces. A proxy, telephone or video Nikah can be valid in Pakistan and still fail as spousal evidence in Canada.',
        'This is the single most important point for Canadian-Pakistani couples, and it shapes how we plan a ceremony for you. If the Nikah is meant to support a sponsorship application, both of you should normally be present before the Nikah Registrar in Pakistan. Other relationship categories are a question for a regulated Canadian consultant or lawyer, not for us.',
        'Check the current [spousal sponsorship guidance on canada.ca](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/family-sponsorship/spouse-partner-children.html) before you book flights.',
      ] },
      { eyebrow: 'Evidence', title: 'Building a Record IRCC Can Actually Use', body: [
        'IRCC looks at whether a marriage is genuine and was not entered into mainly for immigration. The marriage certificate is necessary but rarely enough on its own; officers commonly want to understand how the relationship developed, how the families were involved, and what happened on the day.',
        `On the Pakistani side we concentrate on a clean paper trail: a correctly completed Nikah Nama registered at the Union Council under section 5 of the Muslim Family Laws Ordinance 1961, the NADRA computerised [Marriage Registration Certificate](${MRC}), and consistent spellings across passports, CNIC or NICOP and any Canadian records. We also tell you which Pakistani documents to request while you are still in the country.`,
      ] },
      { eyebrow: 'Provincial basics', title: 'Is a Pakistani Marriage Recognised in My Province?', body: [
        'In general, Canadian provinces recognise a marriage that was validly celebrated abroad, as long as both people had the capacity to marry. You do not usually re-register a foreign marriage with Ontario, British Columbia, Alberta or any other province. Instead you keep the Pakistani certificate and produce it when a provincial or federal office asks for it.',
        'Who regulates what is split in Canada. The formalities of a ceremony held in Canada are provincial, while capacity to marry and divorce are largely federal. That matters if either of you was married before: a Canadian divorce must be final before a new Nikah, and the Union Council will want to see the certificate of divorce.',
        'Provincial practice does vary, so ask the relevant provincial office if a particular benefit, name change or record depends on the marriage.',
      ] },
      { eyebrow: 'Before you fly', layout: 'wide', title: 'Documents to Prepare Before Travelling to Pakistan', body: [
        { ul: [
          'Pakistani passport, CNIC or NICOP for the Pakistani-origin spouse, and the Canadian passport or PR card for the Canadian resident',
          'The certificate of divorce or a death certificate if either of you was married before',
          'Names and CNIC copies of the witnesses who will sign the Nikah Nama',
          'Both fathers’ names exactly as they appear in NADRA records',
          'The agreed Haq Mehr and any conditions you want written into the Nikah Nama',
        ] },
        'Union Councils vary a little in what they ask for. We confirm the list for your council in advance, so you are not chasing paperwork in your last week in Pakistan.',
      ] },
      { eyebrow: 'Translation and apostille', title: 'Translations and the Apostille Route to Canada', body: [
        'The Nikah Nama is largely in Urdu, so IRCC expects an English or French translation. Where the translator is not certified, IRCC also asks for an affidavit from the person who translated it. The NADRA certificate is already issued in English.',
        'Canada joined the Hague Apostille Convention in January 2024, and Pakistan in March 2023. Pakistani public documents can therefore usually be apostilled by Pakistan’s Ministry of Foreign Affairs instead of going through embassy legalisation, and a document signed in Canada for use in Pakistan can be apostilled by the competent Canadian authority. Ask the office receiving it which form it accepts before paying for any stamp.',
      ] },
      { eyebrow: 'Working with us', layout: 'wide', title: 'How a Canada-Based Couple Works With Us', body: [
        'Pakistan is many hours ahead of every Canadian time zone, so we work mostly through WhatsApp messages you can answer after work, with calls booked at the start or end of your day.',
        `Because IRCC expects you both to attend, our remote work for Canadian clients is mainly preparation: checking documents before you fly, confirming the Union Council and Nikah Registrar, drafting the Nikah Nama particulars, and lining up the NADRA and MOFA steps so they can be finished while you are in Pakistan or, with an authorised family member, after you return. See how our [Nikah documentation lawyers](${DOCS}) prepare each file.`,
      ] },
    ],
    faqTitle: 'Questions From Canada',
    faq: [
      ['Can I sponsor my wife if our Nikah was done over a video call?', 'IRCC generally does not accept a marriage where one or both spouses were not physically present as the basis for spousal sponsorship. Speak to a regulated Canadian immigration professional about your options before relying on a remote Nikah.'],
      ['Do we need to register our Pakistani marriage in Ontario?', 'Provinces generally do not register marriages solemnised abroad. Keep the Nikah Nama and the NADRA certificate with translations, and check with the province if a particular service asks for more.'],
      ['Is an apostille enough, or do we still need consulate attestation?', 'Since both countries joined the Apostille Convention, an apostille is usually the expected route. A few offices still follow older practice, so confirm with whoever will receive the document.'],
      ['Can a relative collect the certificate after we fly back to Canada?', 'Often, if you leave a suitable authority letter or power of attorney and copies of your identity documents. Some councils insist on personal attendance for certain steps, so we check in advance.'],
      ['My Canadian divorce is final. What should I bring?', 'Bring the certificate of divorce issued by the Canadian court, ideally apostilled. The registrar uses it to confirm you are free to marry, and IRCC may ask for it later as well.'],
      ['Who should translate the Nikah Nama for IRCC?', 'Use a certified translator where you can. If the translator is not certified, IRCC asks for the translator’s sworn affidavit with the translation. We make sure the Urdu entries are legible and complete, so the translator works from a clean original.'],
      ['How do we get started from Canada?', 'Send a WhatsApp message to 0333-1127835 with your province, nationalities, travel dates and whether either of you was married before. You will get a checklist and our fees.'],
    ],
    cta: ['Travelling to Pakistan for Your Nikah?', 'Share your travel dates and province. We will help you arrive with the right papers and leave with a registered marriage record.'],
  },

  'united-states': {
    slug: 'united-states', name: 'United States',
    title: 'Online Nikah From the USA: USCIS Evidence and Apostille',
    h1: 'Online Nikah for Pakistanis Living in the United States',
    eyebrow: 'UNITED STATES · USCIS · APOSTILLE',
    description: 'Online Nikah for Pakistanis in the USA: how US immigration law treats a proxy Nikah, the Pakistani marriage documents USCIS petitions rely on, and the apostille route for a power of attorney.',
    lead: 'For Pakistani-Americans and green-card holders planning a Nikah in Pakistan: what USCIS looks for, why a proxy marriage is treated differently in US immigration law, and how the apostille route now works between the two countries.',
    intro: ['In short', 'An Online Nikah From the USA Is Two Questions, Not One.', 'Online Nikah from the United States means arranging a Nikah in Pakistan while one or both of you are in America, with documents and, where suitable, a representative handled remotely. Pakistan decides whether the marriage is valid and registered. US authorities then decide, under their own rules, what that marriage counts for in immigration. We work on the first question and help you prepare for the second.'],
    image: '/hero-usa.webp', imageAlt: 'A Pakistani-American couple preparing for their Nikah',
    serviceName: 'Online Nikah guidance for Pakistanis in the United States',
    wa: 'Hello, I live in the United States and would like to ask about a Nikah in Pakistan.',
    sections: [
      { eyebrow: 'Proxy rule', title: 'Will USCIS Recognise a Proxy Nikah?', body: [
        'Only in limited cases. US immigration law does not treat a marriage as creating a “spouse” where the parties were not physically in each other’s presence at the ceremony, unless the marriage was later consummated. A proxy Nikah can therefore be valid in Pakistan yet need extra evidence, or a different plan, for a USCIS petition.',
        'The rule sits in section 101(a)(35) of the Immigration and Nationality Act and covers telephone, video and representative marriages alike. Couples who marry this way and then live together may be able to show consummation, but that is a question for a US immigration attorney rather than a Pakistani registrar.',
        { table: { head: ['How the Nikah is held', 'In Pakistan', 'US immigration angle'], rows: [
          ['Both spouses present in Pakistan', 'Valid once solemnised and registered', 'The usual basis for an I-130 petition'],
          ['One spouse represented by a vakil under a power of attorney', 'Can be valid and registered', 'Treated as a proxy marriage; consummation evidence becomes important'],
          ['Video call alone, no representative', 'Not enough on its own in our practice', 'Not a safe basis for a petition'],
        ] } },
      ] },
      { eyebrow: 'Evidence', layout: 'wide', title: 'What Evidence Do US Petitioners Need From Pakistan?', body: [
        'A US citizen or permanent resident files [Form I-130](https://www.uscis.gov/i-130) with USCIS. Later the case usually moves to the National Visa Center and then the US Embassy in Islamabad. Both stages ask for a civil marriage document, so the Pakistani record has to be complete, consistent and issued by the right authority.',
        `The US Department of State publishes a [“reciprocity” page for Pakistan](https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html) listing which Pakistani marriage documents are accepted and which office issues them. Read it alongside the USCIS form instructions; those two sources set the standard, not a website like ours. The documents that usually come from Pakistan are the Nikah Nama, its English translation and the computerised [Marriage Registration Certificate](${MRC}) from NADRA.`,
        { ul: [
          'A divorce decree or death certificate for every earlier marriage of either spouse',
          'Passports and identity documents matching the names on the Nikah Nama',
          'Evidence of the relationship itself, which is the petitioner’s responsibility',
        ] },
      ] },
      { eyebrow: 'Power of attorney', layout: 'steps', title: 'Signing a Power of Attorney in America for Use in Pakistan', lead: 'Pakistan has accepted apostilles since March 2023, and the United States is a member of the same convention, so embassy legalisation is usually no longer needed.', steps: [
        ['Draft', 'We draft a special power of attorney naming your representative and the exact acts allowed: accepting the Nikah, signing the register, collecting certificates.'],
        ['Notarise', 'You sign before a notary public in your state, using your passport as identification.'],
        ['Apostille', 'Your state’s Secretary of State apostilles the notarised document; federal documents go to the US Department of State.'],
        ['Send and verify', 'Courier the original to Pakistan. We check names and CNIC or NICOP numbers before the ceremony.'],
      ] },
      { eyebrow: 'Time zones', title: 'Working Across US Time Zones', body: [
        'Pakistan is nine or ten hours ahead of the East Coast and twelve or thirteen ahead of California, depending on daylight saving. We work through WhatsApp messages you can answer after work and short calls at either end of the day.',
        'A typical American matter begins with a review of both families’ documents, followed by a decision on whether one or both of you will travel. Given the immigration point above, we usually suggest travel where it is possible.',
        `The Nikah is solemnised before a licensed Nikah Registrar and two witnesses, registered at the Union Council under the Muslim Family Laws Ordinance 1961, and followed by the NADRA certificate and a MOFA apostille. Read more about [how online Nikah validity works](${VALIDITY}).`,
      ] },
      { eyebrow: 'Capacity', layout: 'wide', title: 'Earlier Marriages and Capacity to Marry', body: [
        'A US divorce decree should be final and apostilled before a new Nikah is registered in Pakistan. If an earlier marriage took place in Pakistan and ended by talaq, the notice to the Union Council chairman under section 7 of the Muslim Family Laws Ordinance should also be on record.',
        'Where a husband already has a wife, Pakistani law requires prior permission from the Arbitration Council under section 6, and the United States does not recognise polygamous marriages for immigration. We will not arrange a marriage that conceals an existing one.',
      ] },
    ],
    faqTitle: 'What Americans of Pakistani Origin Ask',
    faq: [
      ['Can I file an I-130 with only the Nikah Nama?', 'USCIS and the embassy usually expect the civil registration document as well, plus an English translation of anything in Urdu. Check the current USCIS instructions and the State Department’s Pakistan reciprocity page for the exact list.'],
      ['Is a proxy Nikah valid in Pakistan?', 'Yes, if it is properly contracted through an authorised representative, witnessed and registered. Its recognition for US immigration is a separate test, tied to physical presence or later consummation.'],
      ['I live in Texas. Who issues the apostille?', 'For a document notarised in Texas, the Texas Secretary of State issues the apostille. Every state has its own office, and federal documents go to the US Department of State.'],
      ['Do I need attestation from the Pakistan Embassy in Washington?', 'Usually not, because an apostille now replaces embassy legalisation between the two countries. A few Pakistani offices may still ask for consular attestation, so we check with the registrar before you send anything.'],
      ['Can my husband sponsor me if he holds a green card rather than citizenship?', 'Permanent residents can petition for a spouse, although the category differs from that of citizens. USCIS decides eligibility; our role is limited to the Pakistani marriage documents.'],
      ['Can you arrange a Nikah where neither of us travels to Pakistan?', 'Representation for both spouses is possible under Pakistani law, but it is unlikely to help a US immigration case. We talk through the consequences honestly before accepting such a matter.'],
      ['What is the first step from the US?', 'Write to us on WhatsApp at 0333-1127835 with your state, immigration status and both families’ cities in Pakistan. We answer with a document list and a written fee quote.'],
    ],
    cta: ['Arranging a Nikah From the United States?', 'Tell us your state, your status and where the families are in Pakistan. We map out the Pakistani documents and the apostille steps before anything is signed.'],
  },

  'united-arab-emirates': {
    slug: 'united-arab-emirates', name: 'United Arab Emirates',
    title: 'Online Nikah for Pakistanis in the UAE: Attestation and Family Visa',
    h1: 'Online Nikah for Pakistanis Working in the UAE',
    eyebrow: 'UNITED ARAB EMIRATES · DUBAI · ABU DHABI',
    description: 'Online Nikah for Pakistanis in Dubai, Abu Dhabi and Sharjah: the MOFA to UAE Embassy attestation chain, a power of attorney at the Pakistan mission, and the papers behind a spouse visa.',
    lead: 'Married in Pakistan while you work in Dubai, Abu Dhabi or Sharjah? Most UAE residents need the Nikah for one reason: sponsoring a spouse. Here is how the attestation chain, the power of attorney and the family visa paperwork fit together.',
    intro: ['The essentials', 'In the UAE, Your Marriage Certificate Must Pass Through Several Stamps.', 'An online Nikah for a UAE resident is a Nikah solemnised and registered in Pakistan while the UAE-based spouse takes part through a representative. The UAE is not on the [Apostille Convention status table](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41), so a Pakistani marriage certificate used there normally needs attestation in a fixed order, and that chain is where most delays begin.'],
    image: '/hero-uae.webp', imageAlt: 'A Pakistani couple in the UAE preparing documents for their Nikah',
    serviceName: 'Online Nikah guidance for Pakistanis in the United Arab Emirates',
    wa: 'Hello, I live in the UAE and would like to ask about an online Nikah in Pakistan.',
    sections: [
      { eyebrow: 'Attestation', layout: 'steps', title: 'The Attestation Chain for a Pakistani Marriage Certificate', lead: 'Order matters: a stamp missed in the middle cannot be added later out of sequence. Procedures are updated, so confirm the current steps with the UAE authorities.', steps: [
        ['NADRA certificate', 'The Union Council registers the Nikah and NADRA issues the computerised Marriage Registration Certificate in English.'],
        ['MOFA Pakistan', 'Pakistan’s Ministry of Foreign Affairs attests the certificate after verifying it with NADRA.'],
        ['UAE Embassy', 'The UAE Embassy in Islamabad or the Consulate General in Karachi attests the MOFA stamp.'],
        ['UAE Ministry', 'In the UAE, the Ministry of Foreign Affairs completes the chain; an Arabic legal translation is often requested too.'],
      ] },
      { eyebrow: 'Family visa', title: 'What Does a UAE Resident Need to Sponsor a Spouse?', body: [
        'In broad terms, a resident sponsoring a wife or husband needs valid UAE residence, income and housing that meet the current criteria, and an attested marriage certificate. The thresholds and supporting papers are set by the federal and emirate authorities and change from time to time, so check them on the official [UAE residence visa pages](https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas) and with ICP or, in Dubai, GDRFA before applying.',
        'Our part is the marriage certificate itself. A residence file is only as strong as the document behind it. A Nikah Nama with a misspelt name, or a certificate that does not match the passport, is a common reason for being sent back to Pakistan for corrections. We check those details before registration, not after.',
      ] },
      { eyebrow: 'Power of attorney', title: 'Signing a Power of Attorney at the Pakistan Mission', body: [
        'If you cannot fly home, you can appoint your father, a brother or another trusted relative to accept the Nikah on your behalf. Because the UAE is outside the Apostille Convention, a power of attorney signed there for use in Pakistan is usually attested by the Embassy of Pakistan in Abu Dhabi or the Consulate General in Dubai.',
        `We draft the authority so it covers exactly what the representative must do, using the names on your passport and CNIC or NICOP. The bride’s consent is still recorded in the Nikah Nama in her own right: a representative can convey consent, never replace it. Read more on [how a Nikah through a representative works in Islam](${ISLAM}).`,
      ] },
      { eyebrow: 'Documents', layout: 'wide', title: 'Papers Usually Gathered by UAE-Based Clients', body: [
        { table: { head: ['Item', 'Notes for UAE residents'], rows: [
          ['Passport and Emirates ID', 'Copies show where you live and help with the later visa file'],
          ['CNIC or NICOP', 'NADRA records must match the Nikah Nama spelling; renew an expired NICOP early'],
          ['Attested power of attorney', 'Only if you will be represented; attested at the Pakistan mission in the UAE'],
          ['Divorce or death certificate', 'For any earlier marriage of either spouse'],
          ['Witness details', 'Names and CNIC copies of the witnesses who will sign in Pakistan'],
          ['Mehr terms', 'Agreed in advance and written clearly in the Nikah Nama'],
        ] } },
      ] },
      { eyebrow: 'Our process', layout: 'wide', title: 'How Our Remote Process Works From the Emirates', body: [
        'Pakistan is one hour ahead of the UAE, so we can talk during your lunch break or after work with little planning.',
        `Most UAE files follow the same rhythm. You send scans over WhatsApp. We review them and draft the power of attorney if one is needed. You sign it at the mission. The Nikah is solemnised in Pakistan before a licensed Nikah Registrar and witnesses, and the Union Council registers it under section 5 of the Muslim Family Laws Ordinance 1961. We then help the family obtain the [NADRA marriage certificate](${MRC}) and the MOFA attestation, ready for the UAE Embassy stage.`,
      ] },
      { eyebrow: 'Alternative', title: 'Could We Marry in the UAE Instead?', body: [
        'Muslim residents can marry in the UAE through the courts and authorised marriage officials, and some couples prefer that. The result is a UAE marriage contract, which then needs its own attestation for use in Pakistan and raises registration questions there.',
        'Which route is simpler depends on where the families live, where the bride is, and what the certificate is for. We advise on the Pakistani side only, and we will tell you plainly if the UAE route seems to suit you better.',
      ] },
    ],
    faqTitle: 'Questions From Dubai, Abu Dhabi and Sharjah',
    faq: [
      ['Does the UAE accept an apostille on a Pakistani marriage certificate?', 'The UAE is not a party to the Apostille Convention, so it generally expects attestation by MOFA Pakistan, the UAE Embassy or Consulate in Pakistan, and then the UAE Ministry of Foreign Affairs. Confirm the current procedure before you start.'],
      ['Can I sponsor my wife with the Nikah Nama alone?', 'Usually not. Immigration offices normally want the attested marriage certificate, often with an Arabic translation, alongside your residence and income documents. Check the current list with ICP or GDRFA.'],
      ['Where do I attest a power of attorney in Dubai?', 'Pakistan’s Consulate General in Dubai and the Embassy in Abu Dhabi attest documents for Pakistani nationals. Check their appointment systems and requirements before you go.'],
      ['My NICOP has expired. Is that a problem?', 'It can be. NADRA records sit behind the marriage certificate, so an expired card may hold up registration. Renew it online through NADRA before the Nikah date if you can.'],
      ['Can my wife come on a visit visa while the residence file is prepared?', 'That is a UAE immigration decision and depends on the visa categories in force. We do not advise on UAE visas; ask ICP, GDRFA or an authorised service centre.'],
      ['Is the Nikah valid if I am in Sharjah during the ceremony?', 'In Pakistan, a Nikah contracted through a properly authorised representative, with witnesses and registration, is valid. How the UAE treats it for its own purposes depends on the attested documents you present.'],
      ['How do I begin from the UAE?', 'WhatsApp us on 0333-1127835 with your emirate, your residence status and your family’s city in Pakistan. We respond with the documents needed and our fees in writing.'],
    ],
    cta: ['Working in the UAE and Planning Your Nikah?', 'Send your emirate and your family’s city in Pakistan. We will plan the power of attorney, the registration and the attestation order with you.'],
  },

  'saudi-arabia': {
    slug: 'saudi-arabia', name: 'Saudi Arabia',
    title: 'Online Nikah for Pakistanis in Saudi Arabia: Proxy and Apostille',
    h1: 'Online Nikah for Pakistanis Living in Saudi Arabia',
    eyebrow: 'SAUDI ARABIA · RIYADH · JEDDAH · DAMMAM',
    description: 'Online Nikah for Pakistanis in Riyadh, Jeddah and Dammam: proxy Nikah through a power of attorney, apostille or attestation for Saudi offices, and the iqama and family visa context.',
    lead: 'For Pakistani workers and professionals in Riyadh, Jeddah, Dammam and beyond: how a Nikah registered in Pakistan becomes a usable document in the Kingdom, when an apostille is enough, and what to sort out before a family visa application.',
    intro: ['Overview', 'Married at Home, Sponsoring in the Kingdom.', 'Online Nikah for a Saudi resident usually means a Nikah held in Pakistan with the Saudi-based groom represented by a relative under a power of attorney, often because leave cannot be arranged in time. Saudi Arabia joined the Apostille Convention in December 2022 and Pakistan in March 2023, which has simplified authentication, although some offices still follow older attestation habits.'],
    image: '/hero-saudi.webp', imageAlt: 'A Pakistani family in Saudi Arabia preparing for a Nikah',
    serviceName: 'Online Nikah guidance for Pakistanis in Saudi Arabia',
    wa: 'Hello, I live in Saudi Arabia and would like to ask about a proxy Nikah in Pakistan.',
    sections: [
      { eyebrow: 'Authentication', title: 'Apostille or Embassy Attestation for Saudi Arabia?', body: [
        'Both Pakistan and Saudi Arabia are now [parties to the Hague Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41), so a Pakistani public document apostilled by Pakistan’s Ministry of Foreign Affairs should, in principle, be accepted in the Kingdom without embassy legalisation. In practice, ask the receiving Saudi office which form it wants before you pay for stamps.',
        'Clients who married years ago may hold certificates attested under the older route through the Saudi Embassy in Islamabad or a consulate, and those stay as they are. For a new Nikah we plan the NADRA Marriage Registration Certificate first and the apostille second, with an Arabic translation if the Saudi platform or office asks for one.',
      ] },
      { eyebrow: 'Iqama and family', layout: 'wide', title: 'Kafala, the Iqama and Bringing Your Family', body: [
        'Foreign workers in Saudi Arabia have long lived under a sponsorship system, often called kafala, in which residence is linked to an employer. Reforms that took effect in 2021 eased some restrictions, such as changing jobs and exit and re-entry for many private-sector workers, but family arrangements still run through the resident’s own iqama and the official Saudi platforms.',
        'Whether you can bring a spouse on a family visit or residence visa can depend on your iqama status, profession and other criteria the Saudi authorities set. These change, and a Pakistani lawyer cannot confirm them for you. Check the [Ministry of Foreign Affairs visa platform](https://visa.mofa.gov.sa/) and Absher, or ask your employer’s government relations office.',
        'What we can do is make sure that, when you reach that stage, the marriage certificate matches your passport and iqama exactly, down to the spelling of your father’s name.',
      ] },
      { eyebrow: 'Proxy Nikah', layout: 'steps', title: 'A Proxy Nikah Arranged From Riyadh or Jeddah', steps: [
        ['Choose the representative', 'Usually the groom’s father or brother in Pakistan, who will accept the Nikah in front of the registrar.'],
        ['Sign the authority', 'We draft a special power of attorney; you have it attested at the Embassy of Pakistan in Riyadh or the Consulate General in Jeddah, or apostilled through the Saudi route.'],
        ['Hold the Nikah', 'The bride consents herself, the representative accepts, two witnesses sign and the Nikah Registrar completes the Nikah Nama.'],
        ['Register and authenticate', 'The Union Council enters the marriage, NADRA issues the certificate and MOFA applies the apostille.'],
      ] },
      { eyebrow: 'First steps', title: 'What Should a Saudi Resident Send Us First?', body: [
        'Start with clear scans of your passport, iqama, CNIC or NICOP and the bride’s CNIC, plus the city and Union Council area where the Nikah will take place. These let us check names and plan registration before anyone signs a power of attorney.',
        { ul: [
          'Any earlier divorce or death certificate, for either spouse',
          'Witness names and CNIC copies',
          'The agreed Mehr and any special conditions for the Nikah Nama',
          'The ceremony address in Pakistan, which decides the Union Council',
        ] },
        `Our [documentation lawyers](${DOCS}) review each of these before drafting.`,
      ] },
      { eyebrow: 'Saudi nationals', title: 'If One Spouse Is a Saudi Citizen', body: [
        'Marriage between a Saudi national and a foreign national normally needs prior official approval in Saudi Arabia, and a marriage arranged without it can cause serious problems for both people. That is a Saudi legal process. Our service is for Pakistani couples, or a Pakistani marrying another foreign national, under Pakistani law; if a Saudi citizen is involved, take Saudi legal advice first.',
      ] },
      { eyebrow: 'Our process', layout: 'wide', title: 'Our Remote Process for Clients in the Kingdom', body: [
        'Saudi Arabia is two hours behind Pakistan, and many clients prefer to call on Friday, at the start of the Saudi weekend.',
        `Everything runs on WhatsApp: you send documents, we draft and return the power of attorney, and we update you at each stage as the Nikah is solemnised and registered under the Muslim Family Laws Ordinance 1961. Read more about [NADRA marriage certificates](${MRC}) and how the computerised certificate differs from the Nikah Nama.`,
      ] },
    ],
    faqTitle: 'Saudi Residents’ Questions',
    faq: [
      ['Is an apostille enough for my Saudi family visa file?', 'Since both countries joined the Apostille Convention, an apostille from MOFA Pakistan should generally be accepted. Some offices or platforms still ask for older-style attestation or a translation, so confirm with the receiving authority first.'],
      ['Can my father accept the Nikah for me while I am in Dammam?', 'Yes. Pakistani law allows a Nikah through a representative if you appoint him under a properly attested or apostilled power of attorney and the bride gives her own consent.'],
      ['Do the 2021 labour reforms mean my employer is no longer involved in a family visa?', 'The reforms changed job mobility and exit rules for many workers, but family visa eligibility still follows criteria set by the Saudi authorities. Check them on the official platforms or with your employer.'],
      ['My iqama spells my name differently from my CNIC. Does it matter?', 'It can. Mismatched spellings often cause queries later. Tell us early and we will record names consistently with your passport, which usually links the other documents.'],
      ['Can the bride be in Saudi Arabia and the groom in Pakistan?', 'Yes. The same arrangement works the other way round: she authorises a representative in Pakistan through an attested or apostilled authority, and her consent is recorded.'],
      ['Do you arrange marriages with Saudi nationals?', 'No. Those require Saudi government approval and Saudi legal advice. We handle Nikahs registered under Pakistani law.'],
      ['How do I get going from Saudi Arabia?', 'Message 0333-1127835 on WhatsApp with your city, iqama status and the bride’s city in Pakistan. We reply with a checklist and set out our fees in writing.'],
    ],
    cta: ['Arranging a Proxy Nikah From the Kingdom?', 'Tell us your city in Saudi Arabia and where the bride’s family lives. We draft the authority and keep the registration and apostille on track.'],
  },

  qatar: {
    slug: 'qatar', name: 'Qatar',
    title: 'Online Nikah for Pakistanis in Qatar: Attestation and Family Residence',
    h1: 'Online Nikah for Pakistani Residents of Qatar',
    eyebrow: 'QATAR · DOHA',
    description: 'Online Nikah for Pakistanis in Doha: a proxy Nikah through a power of attorney attested at the Pakistan Embassy, the Qatar attestation chain and the marriage papers behind a family residence permit.',
    lead: 'For Pakistanis working in Doha, Al Wakrah and Al Rayyan: how to arrange a Nikah in Pakistan without flying home, have the certificate authenticated for Qatar, and avoid the document mistakes that hold up a family residence file.',
    intro: ['At a glance', 'Qatar Still Uses the Attestation Chain.', 'Online Nikah for a Qatar resident is a Nikah solemnised and registered in Pakistan, with the Qatar-based spouse represented under a power of attorney. Qatar is not a party to the [Apostille Convention](https://www.hcch.net/en/instruments/conventions/status-table/?cid=41), so a Pakistani marriage certificate normally needs attestation in Pakistan and then authentication in Doha before Qatari offices will rely on it.'],
    image: '/hero-qatar.webp', imageAlt: 'A Pakistani couple in Qatar preparing for their Nikah',
    serviceName: 'Online Nikah guidance for Pakistanis in Qatar',
    wa: 'Hello, I live in Qatar and would like to ask about an online Nikah in Pakistan.',
    sections: [
      { eyebrow: 'Who does what', layout: 'wide', title: 'Which Office Handles Each Step?', body: [
        { table: { head: ['Stage', 'Office', 'What it does'], rows: [
          ['Registration', 'Union Council in Pakistan', 'Enters the Nikah under section 5 of the Muslim Family Laws Ordinance 1961'],
          ['Civil record', 'NADRA', 'Issues the computerised Marriage Registration Certificate in English'],
          ['Attestation in Pakistan', 'Ministry of Foreign Affairs, Pakistan', 'Verifies and attests the NADRA certificate'],
          ['Consular step', 'Embassy of the State of Qatar, Islamabad', 'Attests the MOFA stamp for use in Qatar'],
          ['Authentication in Qatar', 'Ministry of Foreign Affairs, Qatar', 'Completes the chain so Qatari offices accept the certificate'],
        ] } },
        'A translation into Arabic by a certified translator may also be requested. Procedures are revised, so confirm the current sequence with the Qatari authorities before you begin.',
      ] },
      { eyebrow: 'Family residence', title: 'How Does Family Residence Sponsorship Work in Qatar?', body: [
        'A resident who wants a spouse to live in Qatar applies for a family residence permit, which is generally tied to the sponsor’s own residence, job or income and suitable housing. The Ministry of Interior sets the criteria and updates them, so check the current rules on the [Ministry of Interior portal](https://portal.moi.gov.qa/) or the Metrash app before applying.',
        'The attested marriage certificate is the document the whole file leans on. If the bride’s name on the certificate does not match her passport, or the MOFA stamp is missing, the application tends to stall. We aim to get those details right at the Pakistani end, where they are easiest to correct.',
      ] },
      { eyebrow: 'Context', title: 'A Note on Qatar’s Labour Reforms', body: [
        'Qatar’s labour reforms of 2018 to 2020 removed the exit permit requirement for most workers and allowed many to change jobs without their employer’s permission, moving away from parts of the traditional kafala system. Those changes concern employment, not marriage. Family residence still depends on your own status as a resident, so the reforms do not remove the need for an attested marriage certificate.',
      ] },
      { eyebrow: 'Power of attorney', title: 'Signing a Power of Attorney in Doha', body: [
        'The Embassy of Pakistan in Doha attests documents signed by Pakistani nationals for use in Pakistan, including a special power of attorney for a Nikah. Because Qatar is outside the Apostille Convention, this consular attestation is the usual route.',
        'Book the attestation appointment before your representative’s date is fixed. We draft the document in the exact names on your passport and NICOP or CNIC, list the acts the representative may perform, and check the scanned, attested copy before the original is couriered home.',
      ] },
      { eyebrow: 'Checklist', layout: 'wide', title: 'Checklist for a Qatar-Based Groom or Bride', body: [
        { ol: [
          'Passport and Qatar ID copies',
          'CNIC or NICOP, valid on the date of the Nikah',
          'The attested special power of attorney, if you will be represented',
          'Both families’ details as recorded with NADRA',
          'Proof that any earlier marriage has ended',
          'Witnesses’ names and CNIC copies, and the agreed Mehr',
        ] },
        'Your Union Council may add to this list. We confirm it before the ceremony date is set.',
      ] },
      { eyebrow: 'Working with us', layout: 'wide', title: 'Working With Us From Qatar', body: [
        'Pakistan is two hours ahead of Qatar, which makes evening calls easy.',
        `The work is done on WhatsApp. We review your documents, explain whether representation or travel suits your plans, draft the authority, and coordinate with the Nikah Registrar and your family in Pakistan. After registration we help with the NADRA certificate and the MOFA attestation, so the family can take it on to the Qatar Embassy stage. For the Islamic basis of a Nikah through a representative, see [online Nikah in Islam](${ISLAM}); for the registration side, see [NADRA marriage certificates](${MRC}).`,
      ] },
    ],
    faqTitle: 'Questions From Doha',
    faq: [
      ['Can I use an apostille instead of Qatar Embassy attestation?', 'Generally not, because Qatar is not a party to the Apostille Convention. Expect the MOFA Pakistan, Qatar Embassy and Qatar Ministry of Foreign Affairs sequence unless the Qatari authority tells you otherwise.'],
      ['Can my brother sign for me at the Nikah while I stay in Doha?', 'Yes, if you appoint him under a special power of attorney attested by the Pakistan Embassy in Doha. The bride must give her own consent, and two witnesses must sign.'],
      ['Do the labour reforms let my wife join me without an attested certificate?', 'No. The reforms dealt with exit permits and job changes. A family residence application still relies on the attested marriage certificate and on the sponsor meeting the Ministry of Interior’s criteria.'],
      ['Who translates the certificate into Arabic?', 'Qatari offices often ask for a translation by a certified legal translator in Qatar. Ask the office receiving your file which translators it accepts.'],
      ['My wife is in Qatar and I am in Pakistan. Does that change anything?', 'The structure is the same in reverse: she authorises a representative through an attested authority, her consent is recorded, and registration happens where the Nikah is held.'],
      ['Can mistakes on the Nikah Nama be fixed later?', 'Sometimes, but corrections after registration take extra steps at the Union Council and NADRA and can mean repeating the attestations. Checking spellings before the ceremony avoids most of that.'],
      ['How do I begin from Qatar?', 'Contact us on WhatsApp (0333-1127835) with your area in Qatar, your residence status and the city in Pakistan where the Nikah will be held. You will receive a checklist and a written note of our fees.'],
    ],
    cta: ['Living in Qatar and Planning a Nikah at Home?', 'Send your area in Qatar and the city where the Nikah will be held. We will prepare the authority and guide the certificate through each attestation stage.'],
  },
}
