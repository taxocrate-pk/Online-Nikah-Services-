// Tiny content renderer: strings become paragraphs; [text](/url) becomes a link.
export function rich(text) {
  const out = []
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0, m, i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const ext = m[2].startsWith('http')
    out.push(<a key={i++} href={m[2]} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>{m[1]}</a>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function Body({ blocks }) {
  return blocks.map((b, i) => {
    if (typeof b === 'string') return <p key={i}>{rich(b)}</p>
    if (b.h3) return <h3 key={i}>{b.h3}</h3>
    if (b.ul) return <ul key={i}>{b.ul.map((x, j) => <li key={j}>{rich(x)}</li>)}</ul>
    if (b.ol) return <ol key={i}>{b.ol.map((x, j) => <li key={j}>{rich(x)}</li>)}</ol>
    if (b.table) return <div className="table-wrap" key={i}><table className="info-table"><thead><tr>{b.table.head.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead><tbody>{b.table.rows.map((r, j) => <tr key={j}>{r.map((c, k) => k === 0 ? <th key={k} scope="row">{rich(c)}</th> : <td key={k}>{rich(c)}</td>)}</tr>)}</tbody></table></div>
    return null
  })
}
