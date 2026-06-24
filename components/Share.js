'use client'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function Share() {
  const share = async () => navigator.share ? navigator.share({title:'Fern & Eunsang Wedding',text:'Join us on 26 December 2026 at Mellow Garden',url:location.href}) : navigator.clipboard.writeText(location.href)
  return <section className="relative bg-ivory px-[34px] pb-[100px] pt-[120px] text-center"><Reveal>
    <SectionLabel>ONE LAST THING</SectionLabel><h2 className="my-[22px] font-display text-[52px] font-normal leading-[1.02]">We can’t wait<br/>to celebrate<br/>with you.</h2><p className="font-display text-base text-[#736962]">Keep this date close, and share the love.</p>
    <button className="mb-[70px] mt-[25px] flex w-full justify-between bg-ink px-6 py-[19px] text-[8px] tracking-[1.5px] text-white" onClick={share}>SHARE THIS INVITATION <span>↗</span></button><div className="m-[30px] font-display text-4xl">F <i className="font-script text-[25px] text-wine">♡</i> E</div><small className="text-[7px] tracking-[2px]">26 · 12 · 2026 — MELLOW GARDEN</small>
  </Reveal></section>
}
