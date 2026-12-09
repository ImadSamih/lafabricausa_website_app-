import type { ReactNode } from 'react'
import { SiteFooter, SiteHeader } from '@/components/site-chrome'

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: ReactNode
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader back />
      <main id="main" className="container legal">
        <div className="legal-head">
          <h1>{title}</h1>
          <span className="bar" aria-hidden="true" />
          <p className="updated">Last updated: {updated}</p>
        </div>
        <article className="legal-body">{children}</article>
      </main>
      <SiteFooter />
    </>
  )
}
