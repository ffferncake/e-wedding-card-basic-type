import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

const classes = ['row-span-2','', '', 'col-span-2','','']
export default function Gallery({ photos }) {
  return <section className="relative bg-ivory px-[34px] py-[100px]"><Reveal>
    <div className="flex items-end justify-between"><div><SectionLabel>OUR MOMENTS</SectionLabel><h2 className="mb-0 mt-[22px] font-display text-[52px] font-normal leading-[1.02]">A little look<br/>at us</h2></div><p className="font-display text-[13px] leading-[1.6] text-[#706760]">Some moments are too lovely<br/>to live only in memory.</p></div>
    <div className="mt-10 grid auto-rows-[190px] grid-cols-2 grid-rows-[190px_150px_190px] gap-[9px]">{photos.map((src,i) => <figure key={src} className={`relative m-0 overflow-hidden ${classes[i]}`}><img className={`h-full w-full object-cover ${i===0?'object-[29%_30%] grayscale':i===1?'object-[68%_24%]':i===2?'object-[35%_60%]':i===3?'object-[center_45%] sepia-[.18]':''}`} src={src} alt={`Fern and Eunsang — moment ${i+1}`} />{i===0 && <figcaption className="absolute bottom-3 left-3 font-display text-sm text-white">Always, in all ways.</figcaption>}</figure>)}</div>
  </Reveal></section>
}
