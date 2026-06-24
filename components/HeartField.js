export default function HeartField() {
  return <div className="hearts pointer-events-none fixed inset-0 z-20 mx-auto max-w-[520px] overflow-hidden" aria-hidden="true">
    {[1,2,3,4,5,6,7].map(n => <span key={n}>♡</span>)}
  </div>
}
