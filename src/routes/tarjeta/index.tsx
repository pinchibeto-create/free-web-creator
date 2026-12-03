import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, Globe2, Instagram, MapPin } from 'lucide-react'
import logo from '@/assets/branding/logo_final_oro_v5.png'

const home = 'https://odontologianisadobaani.com/'
const instagram = 'https://www.instagram.com/nisadobaani/'
const locations = [
  { name: 'Polanco Studio', address: 'Emerson 111 · Polanco V Sección', url: 'https://maps.app.goo.gl/U7SbErGsMU7E9QsPA?g_st=iw' },
  { name: 'Del Valle Studio', address: 'Av. Insurgentes Sur 1188 · Del Valle', url: 'https://maps.app.goo.gl/c3mQaaiNhKvDhLEF7?g_st=iw' },
  { name: 'Roma Sur Gallery', address: 'Tlaxcala 84 · Roma Sur', url: 'https://www.google.com/maps/search/?api=1&query=Tlaxcala+84%2C+Roma+Sur%2C+Cuauht%C3%A9moc%2C+06760+Ciudad+de+M%C3%A9xico%2C+CDMX' },
]

export const Route = createFileRoute('/tarjeta/')({
  head: () => ({
    meta: [
      { title: 'Tarjeta digital | Nisado Baani Luxury Dental' },
      { name: 'description', content: 'Conecta con Nisado Baani Luxury Dental. Conoce nuestra página, Instagram y nuestras tres sedes en Ciudad de México.' },
      { name: 'robots', content: 'noindex, follow' },
      { property: 'og:title', content: 'Nisado Baani | Tarjeta digital' },
      { property: 'og:description', content: 'Odontología estética. Tres espacios, una misma esencia. Conoce nuestras sedes y conecta con nosotros.' },
      { property: 'og:url', content: home + 'tarjeta' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: home + 'og-nisado-baani.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Nisado Baani | Tarjeta digital' },
      { name: 'twitter:description', content: 'Conoce nuestras tres sedes en Ciudad de México.' },
    ],
    links: [{ rel: 'canonical', href: home + 'tarjeta' }],
  }),
  component: DigitalCard,
})

function DigitalCard() {
  return (
    <main className="nb-digital-card" aria-label="Tarjeta digital de Nisado Baani">
      <style>{cardStyles}</style>
      <article className="nb-card-shell">
        <header className="nb-brand">
          <div className="nb-brand-inner">
            <p className="nb-kicker nb-brand-kicker">Ciudad de México</p>
            <img className="nb-logo" src={logo} alt="Nisado Baani – Luxury Dental" fetchPriority="high" />
            <div className="nb-gold-rule" aria-hidden="true" />
            <h1>El arte de<br /> tu sonrisa.</h1>
            <p className="nb-brand-note">Odontología estética · Atención personalizada</p>
          </div>
          <span className="nb-brand-index" aria-hidden="true">N B / 01</span>
        </header>
        <div className="nb-content">
          <section aria-labelledby="nb-connect-title">
            <p className="nb-kicker nb-section-kicker">Conecta con nosotros</p>
            <h2 id="nb-connect-title">Bienvenido a Nisado Baani</h2>
            <div className="nb-actions">
              <a className="nb-link nb-primary" href={home}>
                <Globe2 aria-hidden="true" size={21} strokeWidth={1.5} />
                <span className="nb-link-copy"><strong>Visitar página web</strong><span>Conoce nuestra esencia</span></span>
                <ArrowUpRight aria-hidden="true" size={19} strokeWidth={1.5} className="nb-arrow" />
              </a>
              <a className="nb-link nb-social" href={instagram} target="_blank" rel="noopener noreferrer">
                <Instagram aria-hidden="true" size={21} strokeWidth={1.5} />
                <span className="nb-link-copy"><strong>Instagram</strong><span>@nisadobaani</span></span>
                <ArrowUpRight aria-hidden="true" size={19} strokeWidth={1.5} className="nb-arrow" />
              </a>
            </div>
          </section>
          <section className="nb-locations" aria-labelledby="nb-locations-title">
            <div className="nb-locations-heading">
              <div><p className="nb-kicker nb-section-kicker">Nuestros espacios</p><h2 id="nb-locations-title">Encuentra tu sede</h2></div>
              <span className="nb-count" aria-hidden="true">03</span>
            </div>
            <div className="nb-location-list">
              {locations.map((location) => (
                <a key={location.name} className="nb-link nb-location" href={location.url} target="_blank" rel="noopener noreferrer" aria-label={location.name + ', ' + location.address + ', abrir Google Maps'}>
                  <MapPin aria-hidden="true" size={20} strokeWidth={1.5} />
                  <span className="nb-link-copy"><strong>{location.name}</strong><span>{location.address}</span><span className="nb-map-label">Ver en Google Maps</span></span>
                  <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} className="nb-arrow" />
                </a>
              ))}
            </div>
          </section>
          <footer className="nb-footer"><span aria-hidden="true">✦</span> Tres espacios, una misma esencia.</footer>
        </div>
      </article>
    </main>
  )
}

const cardStyles = `
.nb-digital-card {
  --nb-ivory: #F7F2EA;
  --nb-paper: #FCFAF7;
  --nb-gold: #C6A15B;
  --nb-ink: #22201E;
  --nb-muted: #625B52;
  min-height: 100vh;
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: max(24px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(24px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
  background: radial-gradient(ellipse at 50% 0%, #373028 0%, #151515 72%);
  color: var(--nb-ink);
  font-family: Manrope, system-ui, sans-serif;
  font-size: 14px;
  line-height: 1.5;
}
.nb-digital-card *, .nb-digital-card *::before, .nb-digital-card *::after { box-sizing: border-box; }
.nb-digital-card .nb-card-shell {
  width: min(100%, 980px);
  display: grid;
  grid-template-columns: minmax(0, .94fr) minmax(0, 1.06fr);
  background: var(--nb-paper);
  border: 1px solid rgba(198,161,91,.40);
  border-radius: 7px;
  overflow: hidden;
  box-shadow: 0 24px 80px rgba(0,0,0,.30);
  animation: nb-card-enter .5s cubic-bezier(.22,.61,.36,1) backwards;
}
.nb-digital-card .nb-brand {
  min-width: 0;
  min-height: 100%;
  position: relative;
  display: grid;
  place-items: center;
  padding: 44px 32px 58px;
  text-align: center;
  isolation: isolate;
  color: var(--nb-ivory);
  background: radial-gradient(ellipse at 50% 22%, #302820, #181614 64%);
}
.nb-digital-card .nb-brand::before {
  content: '';
  position: absolute;
  inset: 15px;
  border: 1px solid rgba(198,161,91,.29);
  pointer-events: none;
  z-index: -1;
}
.nb-digital-card .nb-brand-inner { max-width: 100%; width: 100%; }
.nb-digital-card .nb-kicker {
  margin: 0;
  text-transform: uppercase;
  font-family: 'Julius Sans One', Manrope, sans-serif;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: .16em;
  line-height: 1.6;
}
.nb-digital-card .nb-brand-kicker { color: #D8BC86; }
.nb-digital-card .nb-logo {
  display: block;
  width: min(88%, 280px);
  height: 106px;
  object-fit: contain;
  margin: 23px auto 20px;
  animation: nb-card-reveal .65s .06s backwards;
}
.nb-digital-card .nb-gold-rule { width: 72px; height: 1px; margin: 0 auto 24px; background: var(--nb-gold); }
.nb-digital-card h1 {
  margin: 0;
  font-family: 'Bodoni Moda', Georgia, serif;
  font-weight: 400;
  font-size: clamp(36px, 4.4vw, 60px);
  line-height: 1.08;
  letter-spacing: -.035em;
  color: var(--nb-ivory);
}
.nb-digital-card .nb-brand-note { margin: 19px 0 0; font-size: 12px; color: #D2C7B7; }
.nb-digital-card .nb-brand-index { position: absolute; bottom: 27px; font-size: 10px; letter-spacing: .27em; color: #D0B57C; }
.nb-digital-card .nb-content { min-width: 0; padding: clamp(24px, 4vw, 43px); }
.nb-digital-card .nb-section-kicker { color: #806128; font-size: 10px; letter-spacing: .15em; }
.nb-digital-card h2 {
  margin: 5px 0 15px;
  font-family: 'Bodoni Moda', Georgia, serif;
  font-weight: 400;
  font-size: clamp(24px, 2.7vw, 31px);
  letter-spacing: -.035em;
  line-height: 1.2;
  color: var(--nb-ink);
}
.nb-digital-card .nb-actions, .nb-digital-card .nb-location-list { display: grid; gap: 8px; }
.nb-digital-card .nb-link {
  min-width: 0;
  min-height: 65px;
  display: grid;
  grid-template-columns: 23px minmax(0, 1fr) 20px;
  gap: 13px;
  align-items: center;
  padding: 13px 15px;
  border: 1px solid #DFD3BE;
  border-radius: 3px;
  color: var(--nb-ink);
  background: transparent;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color .23s ease, border-color .23s ease, box-shadow .23s ease, transform .23s ease;
}
.nb-digital-card .nb-link-copy { min-width: 0; display: grid; gap: 2px; }
.nb-digital-card .nb-link-copy strong { font-size: 14px; font-weight: 600; line-height: 1.3; }
.nb-digital-card .nb-link-copy span { font-size: 11.5px; line-height: 1.45; color: var(--nb-muted); overflow-wrap: anywhere; }
.nb-digital-card .nb-primary { background: #22201E; border-color: #22201E; color: var(--nb-ivory); }
.nb-digital-card .nb-primary .nb-link-copy span { color: #D3C7B5; }
.nb-digital-card .nb-primary > svg { color: #D9B876; }
.nb-digital-card .nb-social > svg, .nb-digital-card .nb-location > svg { color: #806128; }
.nb-digital-card .nb-arrow { transition: transform .23s ease; justify-self: end; }
.nb-digital-card .nb-link:focus-visible { outline: 2px solid #806128; outline-offset: 3px; }
.nb-digital-card .nb-link:active { transform: scale(.985); }
@media (hover: hover) and (pointer: fine) {
  .nb-digital-card .nb-link:hover { border-color: #A98545; background: #F2E9DA; box-shadow: 0 4px 12px rgba(34,32,30,.07); transform: translateY(-1px); }
  .nb-digital-card .nb-primary:hover { background: #393126; border-color: #B6914A; }
  .nb-digital-card .nb-link:hover .nb-arrow { transform: translate(2px,-2px); }
}
.nb-digital-card .nb-locations { margin-top: 26px; padding-top: 19px; border-top: 1px solid #E7DDCB; }
.nb-digital-card .nb-locations-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.nb-digital-card .nb-count { font-family: 'Bodoni Moda', Georgia, serif; color: #806128; font-size: 25px; }
.nb-digital-card .nb-location { min-height: 77px; }
.nb-digital-card .nb-location .nb-map-label { color: #806128; font-size: 10.5px; font-weight: 600; letter-spacing: .01em; }
.nb-digital-card .nb-footer { display: flex; align-items: center; justify-content: center; gap: 8px; padding-top: 19px; color: var(--nb-muted); text-align: center; font-size: 11px; }
.nb-digital-card .nb-footer span { color: #806128; }
.nb-digital-card .nb-actions .nb-link, .nb-digital-card .nb-location-list .nb-link { animation: nb-card-reveal .42s cubic-bezier(.22,.61,.36,1) backwards; }
.nb-digital-card .nb-actions .nb-link:nth-child(1) { animation-delay: .08s; }
.nb-digital-card .nb-actions .nb-link:nth-child(2) { animation-delay: .12s; }
.nb-digital-card .nb-location-list .nb-link:nth-child(1) { animation-delay: .16s; }
.nb-digital-card .nb-location-list .nb-link:nth-child(2) { animation-delay: .20s; }
.nb-digital-card .nb-location-list .nb-link:nth-child(3) { animation-delay: .24s; }
@keyframes nb-card-enter { from { opacity: .5; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes nb-card-reveal { from { opacity: .55; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
@media (max-width: 720px) {
  .nb-digital-card { padding: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left)); }
  .nb-digital-card .nb-card-shell { grid-template-columns: minmax(0, 1fr); width: min(100%, 480px); }
  .nb-digital-card .nb-brand { min-height: 0; padding: 26px 20px 28px; }
  .nb-digital-card .nb-brand::before { inset: 9px; }
  .nb-digital-card .nb-logo { width: min(76%, 230px); height: 72px; margin: 10px auto 10px; }
  .nb-digital-card .nb-gold-rule { margin-bottom: 11px; width: 48px; }
  .nb-digital-card h1 { font-size: clamp(29px, 8vw, 38px); line-height: 1.07; }
  .nb-digital-card h1 br { display: none; }
  .nb-digital-card .nb-brand-note { font-size: 11px; margin-top: 10px; }
  .nb-digital-card .nb-brand-index { display: none; }
  .nb-digital-card .nb-content { padding: 22px 18px; }
  .nb-digital-card .nb-link { gap: 10px; padding: 12px; }
  .nb-digital-card .nb-locations { margin-top: 21px; padding-top: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .nb-digital-card *, .nb-digital-card *::before, .nb-digital-card *::after { animation: none !important; transition: none !important; transform: none !important; }
}
`
