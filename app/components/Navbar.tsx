export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 border-b border-white/10">
      <div className="flex items-center gap-2 font-semibold text-2xl">
        <img src="/rez.png" alt="rez logo" className="h-7 w-7" />
        <span className="text-black">rez</span>
      </div>
      <div className="flex items-center gap-2 text-sm tracking-widest text-black uppercase ">
        <span className="w-2 h-2 rounded-full bg-black inline-block animate-pulse" />
        Private Mainnet Live
      </div>
    </nav>
  );
}
