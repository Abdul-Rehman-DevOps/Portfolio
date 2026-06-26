export default function BlockchainBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(220,38,38,0.18),transparent_24%),radial-gradient(circle_at_16%_72%,rgba(127,29,29,0.16),transparent_26%),linear-gradient(180deg,#050505_0%,#090606_52%,#050505_100%)]" />
      <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-red-950/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
