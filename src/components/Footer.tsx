import { Compass, Linkedin, Twitter, Github, Globe } from "lucide-react";

export default function Footer({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <footer className={`border-t py-16 px-4 transition-all duration-500 ${
      theme === "dark" 
        ? "bg-black border-slate-900 text-slate-400" 
        : "bg-slate-50 border-slate-200 text-slate-600"
    }`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 px-6">
        
        {/* Brand Information Column */}
        <div className="space-y-5">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 rounded-xl text-white mr-3 shadow-md">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <span className="text-lg font-extrabold text-black dark:text-white uppercase font-display tracking-tight">
              FutureMap <span className="text-red-500">AI</span>
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Uncompromised academic blueprinting. Empowering students after 10th and 12th classes to make data-driven, intelligent decisions about streams, college degrees, and career roadmaps.
          </p>
          <div className="flex space-x-3 text-slate-400 dark:text-slate-500 pt-1">
            <Twitter className="w-4 h-4 cursor-pointer hover:text-red-500 transition-all duration-200" />
            <Linkedin className="w-4 h-4 cursor-pointer hover:text-orange-500 transition-all duration-200" />
            <Github className="w-4 h-4 cursor-pointer hover:text-yellow-550 transition-all duration-200" />
            <Globe className="w-4 h-4 cursor-pointer hover:text-green-500 transition-all duration-200" />
          </div>
        </div>

        {/* Column 2: Streams */}
        <div>
          <h4 className="text-xs font-black text-black dark:text-white uppercase tracking-widest mb-5 font-mono">
            Structured Stream Maps
          </h4>
          <ul className="space-y-3 text-xs">
            <li>
              <span className="hover:text-red-500 dark:hover:text-red-400 cursor-pointer transition-colors duration-200 flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                Science & Tech Foundations
              </span>
            </li>
            <li>
              <span className="hover:text-orange-500 dark:hover:text-orange-400 cursor-pointer transition-colors duration-200 flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                Commerce & Global Finance
              </span>
            </li>
            <li>
              <span className="hover:text-yellow-600 dark:hover:text-yellow-400 cursor-pointer transition-colors duration-200 flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-550" />
                Humane Sciences & Global Art
              </span>
            </li>
            <li>
              <span className="hover:text-green-500 dark:hover:text-green-400 cursor-pointer transition-colors duration-200 flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Automation & State Polytechnic
              </span>
            </li>
          </ul>
        </div>

        {/* Column 3: Features */}
        <div>
          <h4 className="text-xs font-black text-black dark:text-white uppercase tracking-widest mb-5 font-mono">
            Platform Capabilities
          </h4>
          <ul className="space-y-3 text-xs">
            <li><span className="hover:text-black dark:hover:text-white cursor-pointer transition-colors font-medium">Smart Assessment Engine</span></li>
            <li><span className="hover:text-black dark:hover:text-white cursor-pointer transition-colors font-medium">Dr. Sarah Counselor Bot</span></li>
            <li><span className="hover:text-black dark:hover:text-white cursor-pointer transition-colors font-medium">Side-by-Side Comparison Matrix</span></li>
            <li><span className="hover:text-black dark:hover:text-white cursor-pointer transition-colors font-medium">Printable PDF Verification Sheets</span></li>
          </ul>
        </div>

        {/* Column 4: Hotline & Support */}
        <div className="space-y-4">
          <h4 className="text-xs font-black text-black dark:text-white uppercase tracking-widest mb-1 font-mono">
            Direct Helpline Desk
          </h4>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Reach our academic coordination desk directly for clinical profile questions.
          </p>
          <div className="space-y-1 text-xs">
            <p className="font-extrabold text-black dark:text-white flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              support@futuremap.ai
            </p>
            <p className="text-slate-400 font-mono text-[11px]">
              Toll-free priority: +1 (800) FUTURE-AI
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200/50 dark:border-slate-900 text-center text-xs text-slate-400 dark:text-slate-500 font-mono font-bold uppercase tracking-wider">
        <p>© 2026 FutureMap AI Corporation. Developed by professional agency. All rights reserved.</p>
      </div>

      {/* High Density System Status Bar with Red, Green, Orange, Yellow elements */}
      <div className={`mt-8 -mb-12 -mx-4 border-t h-12 px-6 flex items-center justify-between text-[10px] font-mono font-extrabold transition-all duration-300 ${
        theme === "dark"
          ? "bg-[#050505] border-slate-900 text-slate-400"
          : "bg-white border-slate-200 text-slate-500"
      }`}>
        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
            <span className="text-green-600 dark:text-green-400 uppercase tracking-wider">SYSTEM REGISTRY: ONLINE</span>
          </span>
          <span className="opacity-40">|</span>
          <span className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
            MDL: GEMINI-3.5-FLASH
          </span>
          <span className="opacity-40">|</span>
          <span className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-505" style={{ backgroundColor: "#f97316" }} />
            LATENCY: 42ms
          </span>
        </div>
        <div className="flex items-center gap-4 whitespace-nowrap">
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500">SECURE TRANSACTION BLOCK</span>
          <span className="bg-red-500/10 text-red-600 dark:text-red-400 px-2 py-0.5 rounded border border-red-500/20 uppercase tracking-widest text-[9px] font-mono">
            SSL SHA-256
          </span>
        </div>
      </div>
    </footer>
  );
}
