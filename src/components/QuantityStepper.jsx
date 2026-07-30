export default function QuantityStepper({ qty, onInc, onDec, dark = true }) {
  const base = dark ? 'bg-ink text-white' : 'bg-white text-ink border border-border';
  return (
    <div className={`flex items-center justify-between rounded-full px-1.5 py-1 ${base}`}>
      <button
        onClick={onDec}
        aria-label="Decrease quantity"
        className="w-7 h-7 rounded-full bg-white/15 hover:bg-accent hover:scale-110 transition flex items-center justify-center text-base"
      >
        −
      </button>
      <span className="text-sm font-bold px-2">{qty}</span>
      <button
        onClick={onInc}
        aria-label="Increase quantity"
        className="w-7 h-7 rounded-full bg-white/15 hover:bg-accent hover:scale-110 transition flex items-center justify-center text-base"
      >
        +
      </button>
    </div>
  );
}
