import { Layout, PageJsonLd } from '../layout'
export const metadata={title:'Helpful Nikah Guides',description:'Clear, practical reading about online Nikah, court marriage, NADRA marriage certificates, documents and registration in Pakistan.',alternates:{canonical:'/blogs/'}}
const posts=[
['/online-nikah-services-and-validity-of-online-nikah/','Validity of online Nikah in Pakistan','What the law requires for an online Nikah to have a proper legal record, and where the gaps usually are.'],
['/court-marriage-civil-marriage-in-pakistan-about-court-marriage/','Court marriage and civil marriage in Pakistan','What court marriage means, why there is no separate civil ceremony for Muslims, and the laws for each community.'],
['/court-marriage-in-karachi-islamabad-rawalpindi-pakistan/','Court marriage in Karachi, Islamabad and Rawalpindi','One national process, three local frameworks: age laws and registering councils compared.'],
['/nadra-marriage-certificate-in-pakistan/','NADRA marriage certificate in Pakistan','How the computerised MRC follows Nikah registration, and how to avoid the errors that hold it up.'],
['/online-nikah-documentation-by-expert-lawyers/','Online Nikah documentation','Identity papers, vakil authority, affidavits and the Nikah Nama review: what each document is for.'],
['/nikah-khawan-service-overview-a-comprehensive-guide/','Nikah khawan service overview','Who reads the Nikah, who registers it, and how to make sure both roles are covered.'],
['/online-nikah-in-islam/','Online Nikah in Islam','The conditions of a Nikah and how views differ on remote arrangements, with the registration that follows.'],
['/is-online-nikah-free/','Is online Nikah free?','Which parts of an online Nikah can be free and which involve fees.'],
['/online-nikah-service-in-pakistan-urdu/','پاکستان میں آن لائن نکاح سروس (اردو)','آن لائن نکاح کا قانونی طریقہ، رجسٹریشن اور ضروری کاغذات اردو میں۔'],
]
export default function Page(){return <Layout><main className="article-list"><p className="eyebrow">THE JOURNAL</p><h1>Useful reading for a considered start.</h1><div className="article-grid">{posts.map(([href,title,desc],i)=><article className="article-card" key={href} {...(href.includes('urdu')?{lang:'ur',dir:'rtl'}:{})}><p className="eyebrow">Guide {String(i+1).padStart(2,'0')}</p><h2><a href={href}>{title}</a></h2><p>{desc}</p><a className="text-link" href={href}>Read the guide <span>↗</span></a></article>)}</div></main><PageJsonLd breadcrumb={[["Home","/"],["Blog","/blogs/"]]}/></Layout>}
