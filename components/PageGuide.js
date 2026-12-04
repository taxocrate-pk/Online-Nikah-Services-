import Image from 'next/image'

const guides = [
  ['/online-nikah-documentation-by-expert-lawyers/', 'Online Nikah Documentation', '/support-signing.webp'],
  ['/nadra-marriage-certificate-in-pakistan/', 'Marriage Registration Certificate', '/support-rings.webp'],
]

export function PageGuide({ entries }) {
  return <aside className="page-guide" aria-label="Page navigation and related guides">
    <nav aria-label="On this page">
      <p className="page-guide-label">On This Page</p>
      <ul>{entries.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
    </nav>
    <div className="page-guide-related" aria-label="Related guides">
      <p className="page-guide-label">Related Guides</p>
      <ul>{guides.map(([href, title, image]) => <li key={href}><a href={href}><Image src={image} width={56} height={40} alt="" />{title}</a></li>)}</ul>
    </div>
  </aside>
}

export function PageGuideLayout({ guide, children }) {
  return guide ? <div className="page-guide-layout">{guide}<div className="page-guide-content">{children}</div></div> : children
}
