import { footer } from '../../data/content'

export function Footer() {
  return (
    <footer className="relative border-t border-white-08 pb-10 pt-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="font-display text-2xl font-medium tracking-tightest">
              INVERSA<span className="text-white-40">°</span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white-40">
              {footer.blurb}
            </p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="eyebrow mb-6">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white-70 transition-colors hover:text-paper"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white-08 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="font-mono text-xs text-white-40">
            {footer.address.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <div className="font-mono text-xs text-white-40">{footer.copyright}</div>
        </div>
      </div>
    </footer>
  )
}
