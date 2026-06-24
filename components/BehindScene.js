import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function BehindScene({ photo }) {
  return <section className="relative bg-[#d7d0c8] pb-[90px]">
    <div className="h-[620px]"><img className="h-full w-full object-cover object-[42%_center] grayscale-[.15]" src={photo} alt="Behind the scene" /></div>
    <Reveal className="relative mx-auto -mt-[100px] w-[88%] bg-ivory px-[34px] py-[46px]"><SectionLabel>BEHIND THE SCENE</SectionLabel><h2 className="my-[22px] font-display text-[52px] font-normal leading-[1.02]">It was always<br/>you.</h2><p className="font-display text-[15px] leading-[1.8] text-[#685f59]">From an accidental first coffee to countless road trips and late-night talks, our story has never been about grand gestures. It is built from a thousand small choices—to listen, to stay, and to keep choosing each other.</p><span className="text-[8px] tracking-[2px]">2019 — FOREVER</span></Reveal>
  </section>
}
