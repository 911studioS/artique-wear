'use client'

import Link from 'next/link'
import { ArrowRight, Instagram, MessageCircle, ShoppingBag } from 'lucide-react'
import { useI18n, LanguageSwitcher } from './i18n'

export type HomeProduct = {
  id: string | number
  name: string
  price: number
  badge: string | null
  colors: string[] | null
  image_urls: string[] | null
}

export type HomeSettings = {
  brand_name: string
  phone: string
  instagram: string
  locations: string
  announcement_text: string
  announcement_enabled: boolean
}

export function HomeView({ products, settings }: { products: HomeProduct[]; settings: HomeSettings }) {
  const { t } = useI18n()
  const s = settings

  return (
    <main>
      {s.announcement_enabled && (
        <div className="topbar">
          <div className="marquee">
            <span>{s.announcement_text} • </span>
            <span>{s.announcement_text} • </span>
          </div>
        </div>
      )}

      <header className="header">
        <div className="container nav">
          <Link href="/" className="logo">{s.brand_name}</Link>
          <nav className="navlinks">
            <a href="#shop">{t('nav.shop')}</a>
            <a href="#custom">{t('nav.custom')}</a>
            <a href="#delivery">{t('nav.delivery')}</a>
          </nav>
          <div className="nav-right">
            <LanguageSwitcher />
            <Link className="iconbtn" href="/cart" aria-label={t('nav.cart')}><ShoppingBag size={18} /></Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-inner">
          <span className="kicker">{s.locations.toUpperCase()} · {t('hero.country')}</span>
          <h1>{t('hero.title1')}<br />{t('hero.title2')}</h1>
          <p>{t('hero.body')}</p>
          <a className="cta" href="#shop">{t('hero.cta')} <ArrowRight size={15} className="flip" /></a>
        </div>
      </section>

      <section className="section" id="shop">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="muted">{t('shop.number')}</p>
              <h2>{t('shop.heading')}</h2>
            </div>
            <span className="muted">{t('shop.note')}</span>
          </div>
          {products.length ? (
            <div className="grid">
              {products.map((p) => (
                <Link href={`/products/${p.id}`} className="card" key={p.id}>
                  <div
                    className="product-image"
                    style={p.image_urls?.[0] ? { backgroundImage: `url(${p.image_urls[0]})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
                  >
                    <span className="pill" style={{ position: 'absolute', top: 12, insetInlineStart: 12, zIndex: 2 }}>{p.badge || t('badge.new')}</span>
                  </div>
                  <div className="product-copy">
                    <div className="product-name">{p.name}</div>
                    <div className="product-meta">
                      <span className="muted">{(p.colors || []).join(' / ')}</span>
                      <span className="price">{p.price.toLocaleString('fr-DZ')} DA</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty">{t('shop.empty')}</div>
          )}
        </div>
      </section>

      <section className="section dark-section" id="custom">
        <div className="container split-custom">
          <div>
            <p className="eyebrow-light">{t('custom.number')}</p>
            <h2 className="custom-title">{t('custom.title1')}<br />{t('custom.title2')}</h2>
          </div>
          <div>
            <p className="custom-body">{t('custom.body')}</p>
            <a className="cta cta-light" href="#shop">{t('custom.cta')} <ArrowRight size={15} className="flip" /></a>
          </div>
        </div>
      </section>

      <section className="section" id="delivery">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="muted">{t('delivery.number')}</p>
              <h2>{t('delivery.heading')}</h2>
            </div>
          </div>
          <div className="split">
            <div className="panel" style={{ padding: 25 }}>
              <h3 style={{ marginTop: 0 }}>{t('delivery.home_title')}</h3>
              <p className="muted" style={{ lineHeight: 1.7 }}>{t('delivery.home_body')}</p>
            </div>
            <div className="panel" style={{ padding: 25 }}>
              <h3 style={{ marginTop: 0 }}>{t('delivery.stop_title')}</h3>
              <p className="muted" style={{ lineHeight: 1.7 }}>{t('delivery.stop_body')}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="logo">{s.brand_name}</div>
            <p className="muted">{t('footer.tagline')} · {s.locations}</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <a className="iconbtn" href={`https://instagram.com/${s.instagram}`} aria-label={t('footer.instagram')}><Instagram size={17} /></a>
            <a className="iconbtn" href="https://wa.me/213798460604" aria-label={t('footer.whatsapp')}><MessageCircle size={17} /></a>
          </div>
        </div>
      </footer>
    </main>
  )
}
