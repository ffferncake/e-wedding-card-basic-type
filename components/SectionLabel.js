export default function SectionLabel({ children, light = false }) {
  return <span className={`font-sans text-[9px] tracking-[2.7px] ${light ? 'text-[#cdbcc7]' : ''}`}>{children}</span>
}
