import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function Location() {
  return <section className="relative bg-wine px-[34px] py-[100px] text-center text-ivory"><Reveal>
    <SectionLabel light>THE LOCATION</SectionLabel><h2 className="my-[22px] font-display text-[52px] font-normal leading-[1.02]">Mellow<br/>Garden</h2><p className="font-display text-[13px] leading-[1.8] text-[#c9b8c3]">51 Soi Ratchaphruek 6, Bang Waek<br/>Phasi Charoen, Bangkok</p>
    <div className="mx-[-34px] my-10 h-[310px] overflow-hidden bg-[#eadfce]"><iframe className="h-full w-full border-0 grayscale-[.15]" src="https://www.google.com/maps?q=13.8277133,100.6301381&z=16&output=embed" title="Mellow Garden on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
    <a className="inline-flex border border-[#a98ca1] px-5 py-[15px] text-[8px] tracking-[2px] text-white no-underline" target="_blank" rel="noreferrer" href="https://maps.app.goo.gl/Wa9rQrTX3okBD3nHA">OPEN IN GOOGLE MAPS ↗</a>
  </Reveal></section>
}
