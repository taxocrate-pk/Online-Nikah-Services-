import { notFound } from 'next/navigation'
import { countryPages } from '../../lib/countryPages'
import { CountryGuide, countryMetadata } from '../../components/CountryGuide'

export function generateStaticParams() { return Object.keys(countryPages).map(country => ({ country })) }
export async function generateMetadata({ params }) { const { country } = await params; const p = countryPages[country]; if (!p) return {}; return countryMetadata(p) }
export default async function Page({ params }) { const { country } = await params; const p = countryPages[country]; if (!p) notFound(); return <CountryGuide p={p} /> }
