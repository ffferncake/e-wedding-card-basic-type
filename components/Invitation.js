import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function Invitation() {
  return <section id="invitation" className="relative bg-ivory px-[34px] py-[100px] text-center"><Reveal>
    <SectionLabel>TOGETHER WITH THEIR FAMILIES</SectionLabel>
    <div className="m-[22px] font-display text-3xl">♡</div>
    <h2 className="my-[22px] font-display text-[52px] font-normal leading-[1.02]">Our forever<br/>starts here.</h2>
    <p className="font-display text-[17px] leading-[1.8] text-[#6d655f]">We found love in the little things—the quiet mornings, the shared laughter, and every ordinary day in between. Now, we would love for you to join us as we begin our most beautiful chapter.</p>
    <div className="mt-10 font-script text-[38px] font-medium">Fern & Eunsang</div>
  </Reveal></section>
}
