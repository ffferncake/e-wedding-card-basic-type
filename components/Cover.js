export default function Cover({ photo }) {
  return <section className="relative h-svh min-h-[680px] overflow-hidden bg-[#111] text-white md:rounded-t">
    <img className="h-full w-full object-cover" src={photo} alt="Fern and Eunsang" />
    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />
    <div className="absolute inset-x-0 top-0 z-10 flex justify-between p-7 font-sans text-[9px] tracking-[2.2px]"><span>THE WEDDING OF</span><span>26 · 12 · 2026</span></div>
    <div className="absolute inset-x-0 bottom-[13%] z-10 text-center">
      <p className="font-display text-[17px]">We are getting married</p>
      <h1 className="my-4 font-display text-[clamp(45px,12.8vw,59px)] leading-[.95]">Fern <i className="font-script text-[39px] font-normal">&</i> Eunsang</h1>
      <div className="font-sans text-[9px] tracking-[2.7px]">MELLOW GARDEN · BANGKOK</div>
    </div>
    <a className="absolute inset-x-0 bottom-6 z-10 text-center font-sans text-[8px] tracking-[3px] text-white no-underline" href="#invitation">SCROLL <b className="mt-1 block text-xl">↓</b></a>
  </section>
}
