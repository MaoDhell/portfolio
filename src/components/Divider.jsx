const HEX = 'polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0 50%)'

const Marks = () => (
  <span className="flex gap-2">
    {Array.from({ length: 4 }, (_, i) => (
      <i key={i} className="block h-3 w-[5px] -skew-x-[28deg] bg-current" />
    ))}
  </span>
)

const Divider = ({ seen }) => (
  <div
    className="mx-auto mb-16 flex w-[min(92%,1300px)] items-center gap-4 py-3 text-[var(--color-red)]"
    style={{ animation: seen ? 'frame-boot-ltr 1.4s steps(30,end) both' : 'none' }}
  >
    <span className="h-px flex-1 bg-current opacity-70 shadow-[0_0_6px_currentColor]" />
    <Marks />
    <span className="drop-shadow-[0_0_6px_currentColor]">
      <span style={{ clipPath: HEX }} className="grid h-5 w-5 place-items-center bg-current">
        <span className="h-2 w-2 rounded-full bg-[var(--color-black)]" />
      </span>
    </span>
    <Marks />
    <span className="h-px flex-1 bg-current opacity-70 shadow-[0_0_6px_currentColor]" />
  </div>
)

export default Divider