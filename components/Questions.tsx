export type Question = { q: string; a: string }

export default function Questions({ items, id, children }: { items: readonly Question[]; id?: string; children?: React.ReactNode }) {
  return (
    <section id={id} className="questions" aria-labelledby="questions-title">
      <div className="questions-head">
        <h2 id="questions-title" className="d xl">
          Before you&nbsp;book
        </h2>
        {children}
      </div>
      <div className="questions-list">
        {items.map((item, index) => (
          <details key={item.q} open={index === 0}>
            <summary className="d">
              {item.q}
              <span aria-hidden>+</span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
