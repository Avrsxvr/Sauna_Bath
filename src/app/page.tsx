import SaunaScene from "@/components/SaunaScene";

export default function Home() {
  return (
    <main className="w-screen h-screen overflow-hidden flex flex-col bg-[#0c0c0e]">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-10 px-8 py-6 flex justify-between tracking-wide pointer-events-none">
        <div>
          <h1 className="text-xl font-light text-white tracking-widest uppercase">
            Sauna Config
          </h1>
          <p className="text-xs text-white/50 mt-1 uppercase tracking-widest">
            Premium Experience
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm text-white/60">
          <span className="cursor-pointer pointer-events-auto hover:text-white transition-colors uppercase tracking-widest text-xs">
            About
          </span>
          <span className="cursor-pointer pointer-events-auto hover:text-white transition-colors uppercase tracking-widest text-xs">
            Contact
          </span>
        </div>
      </header>

      {/* 3D Scene Container */}
      <div className="flex-1 w-full h-full">
        <SaunaScene />
      </div>

      {/* Bottom Footer */}
      <footer className="fixed bottom-0 w-full z-10 px-8 py-5 pointer-events-none flex justify-between items-center text-[10px] text-white/40 uppercase tracking-widest">
        <span>© {new Date().getFullYear()} Sauna Edition</span>
        <span>Drag to Rotate · Scroll to Zoom</span>
      </footer>
    </main>
  );
}
