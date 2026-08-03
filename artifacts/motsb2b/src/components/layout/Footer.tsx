import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#050B16] border-t border-[#142E47]/50 pt-16 pb-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2 space-y-4">
          <div className="h-10 flex items-center">
            <img
              src="/logo.png"
              alt="MOTSB2B"
              className="h-10 w-auto object-contain"
              style={{ maxHeight: "40px" }}
            />
          </div>
          <p className="text-sm text-white/55 font-medium tracking-wide">POWERED BY MOTM TECHNOLOGIES</p>
          <p className="text-white/70 max-w-sm mt-4 text-balance">
            B2B Lead Generation, ABM, Appointment Setting and Sales Outsourcing for Indian Companies.
          </p>
        </div>
        
        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase text-white/90 mb-4">Navigation</h4>
          <ul className="space-y-3">
            <li><Link href="/services" className="text-white/60 hover:text-white transition-colors text-sm">Services</Link></li>
            <li><Link href="/industries" className="text-white/60 hover:text-white transition-colors text-sm">Industries</Link></li>
            <li><Link href="/work" className="text-white/60 hover:text-white transition-colors text-sm">Work</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase text-white/90 mb-4">Company</h4>
          <ul className="space-y-3">
            <li><Link href="/about" className="text-white/60 hover:text-white transition-colors text-sm">About</Link></li>
            <li><Link href="/insights" className="text-white/60 hover:text-white transition-colors text-sm">Insights</Link></li>
            <li><Link href="/contact" className="text-white/60 hover:text-white transition-colors text-sm">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-[#142E47]/30 text-xs text-white/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p>© 2025 MOTSB2B. Powered by <a href="https://motm.tech" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline underline-offset-2">MOTM Technologies</a>.</p>
        <p className="max-w-xl text-left md:text-right">
          MOTSB2B is a commercial acquisition brand. For corporate information, leadership profiles, and the broader MOTM Technologies service portfolio, visit <a href="https://motm.tech" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline underline-offset-2">motm.tech</a>.
        </p>
      </div>
    </footer>
  );
}
