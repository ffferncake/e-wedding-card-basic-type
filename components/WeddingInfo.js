import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

const events = [['16:00','Welcome Drinks','Garden foyer'],['17:00','Ceremony','The lawn'],['18:30','Dinner & Party','Grand glasshouse']]
export default function WeddingInfo() {
  return <section className="relative bg-wine px-[34px] py-[100px] text-center text-ivory"><Reveal>
    <SectionLabel light>SAVE THE DATE</SectionLabel>
    <h2 className="my-7 font-display text-[52px] font-normal italic leading-none">Saturday</h2>
    <div className="flex items-center justify-center gap-[34px]"><span className="text-[10px] tracking-[2px]">DEC</span><strong className="font-display text-7xl font-normal">26</strong><span className="text-[10px] tracking-[2px]">2026</span></div>
    <div className="my-[30px] h-px bg-white/25" />
    <div>{events.map(([time,title,place]) => <div key={time} className="grid grid-cols-[60px_1fr] grid-rows-2 border-b border-white/15 px-1 py-4 text-left"><em className="row-span-2 font-display text-xl">{time}</em><b className="font-sans text-[13px] font-normal">{title}</b><small className="mt-1 text-[10px] text-[#bfaeba]">{place}</small></div>)}</div>
    <div className="mt-[50px] text-[8px] tracking-[2px]">DRESS CODE <span className="mt-[10px] block font-display text-lg italic tracking-normal">Garden formal · Earth tones</span></div>
  </Reveal></section>
}
