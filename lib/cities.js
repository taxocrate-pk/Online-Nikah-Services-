// Pakistan city pages. Slugs follow the original WordPress pattern.
export const cityPrefix = '/online-nikah-marriage-court-marriage-in-'

export const cities = [
  { key: 'karachi', name: 'Karachi', province: 'Sindh', blurb: 'Sindh law, Union Committees and Karachi consultation offices.' },
  { key: 'lahore', name: 'Lahore', province: 'Punjab', blurb: 'Punjab registration, Lahore courts and overseas families.' },
  { key: 'islamabad', name: 'Islamabad', province: 'Islamabad Capital Territory', blurb: 'ICT Union Councils and the 2025 minimum age law.' },
  { key: 'rawalpindi', name: 'Rawalpindi', province: 'Punjab', blurb: 'Twin-city matters and Pothohar families abroad.' },
  { key: 'peshawar', name: 'Peshawar', province: 'Khyber Pakhtunkhwa', blurb: 'Village and neighbourhood councils in Khyber Pakhtunkhwa.' },
  { key: 'quetta', name: 'Quetta', province: 'Balochistan', blurb: 'Balochistan local councils and remote coordination.' },
  { key: 'faisalabad', name: 'Faisalabad', province: 'Punjab', blurb: 'Union Council records for a large Punjab district.' },
  { key: 'multan', name: 'Multan', province: 'Punjab', blurb: 'South Punjab families, documents and registration.' },
  { key: 'hyderabad', name: 'Hyderabad', province: 'Sindh', blurb: 'Interior Sindh registration and Sindh age law.' },
  { key: 'sialkot', name: 'Sialkot', province: 'Punjab', blurb: 'European diaspora families and attested documents.' },
  { key: 'gujranwala', name: 'Gujranwala', province: 'Punjab', blurb: 'Proxy Nikah papers for families working abroad.' },
]

export const cityPath = (key) => `${cityPrefix}${key}/`
export const cityByKey = Object.fromEntries(cities.map((c) => [c.key, c]))
