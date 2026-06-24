'use client'
import { useState } from 'react'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

export default function Account() {
  const [copied,setCopied] = useState(false)
  const copy = async () => { await navigator.clipboard.writeText('123-4-56789-0'); setCopied(true); setTimeout(()=>setCopied(false),1800) }
  return <section className="relative bg-ivory px-[34px] py-[100px] text-center"><Reveal>
    <div className="m-[22px] font-display text-3xl">♡</div><SectionLabel>A NOTE ON GIFTS</SectionLabel>
    <h2 className="my-[22px] font-display text-[52px] font-normal leading-[1.02]">Your presence<br/>is our present.</h2><p className="font-display text-[13px] leading-[1.7] text-[#6e655f]">For friends who wish to send a little love from afar,<br/>we’ve included our details below.</p>
    <div className="mt-9 flex items-center gap-[14px] border border-[#d5cdc2] p-5 text-left"><span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-[#168b67] font-display text-[22px] text-white">K</span><div className="flex flex-1 flex-col gap-1"><small className="text-[7px] tracking-[1px]">KASIKORN BANK</small><b className="font-display text-[17px]">123-4-56789-0</b><span className="text-[8px] tracking-[1px]">FERN LALITA</span></div><button className="text-[8px] tracking-[1.5px]" onClick={copy}>{copied?'COPIED ✓':'COPY'}</button></div>
  </Reveal></section>
}
