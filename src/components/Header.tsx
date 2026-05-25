import { useState } from "react";
import { User } from "../types";
import { 
  Compass, 
  Menu, 
  X, 
  User as UserIcon, 
  LogOut, 
  LayoutDashboard, 
  HelpCircle, 
  ShieldAlert,
  Sun,
  Moon,
  MessageSquare,
  ClipboardList,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentPath: string;
  setPath: (pwd: string) => void;
  user: User | null;
  onLogout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Header({ currentPath, setPath, user, onLogout, theme, toggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "home", icon: Compass },
    { label: "About", path: "about", icon: Info },
    { label: "Careers", path: "careers", icon: ClipboardList },
    { label: "Assessment", path: "assessment", icon: ClipboardList },
    { label: "AI Counselor", path: "chat", icon: MessageSquare },
    { label: "Contact", path: "contact", icon: HelpCircle }
  ];

  const handleNavClick = (path: string) => {
    setPath(path);
    setIsOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-500 ${
      theme === "dark" 
        ? "bg-black/75 border-slate-900 text-slate-100" 
        : "bg-white/80 border-slate-200/80 text-slate-850 shadow-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo with Premium Styling */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer group" 
            onClick={() => handleNavClick("home")}
          >
            <div className="p-2 mr-2 bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 rounded-xl text-white shadow-lg shadow-orange-500/10 group-hover:scale-105 transition-transform duration-300">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-black dark:text-white uppercase font-display leading-tight">
                FutureMap <span className="text-red-500">AI</span>
              </span>
              <span className="text-[9px] font-bold font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase leading-none">
                standard pathway ed
              </span>
            </div>
          </div>

          {/* Desktop Navigation with high-end designer aesthetics */}
          <nav className="hidden md:flex items-center space-x-1 p-1 bg-slate-100/80 dark:bg-slate-900/60 rounded-xl border border-slate-200/30 dark:border-slate-800/30">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  id={`nav-${item.path}`}
                  onClick={() => handleNavClick(item.path)}
                  className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                    isActive 
                      ? "text-black dark:text-white font-extrabold bg-white dark:bg-slate-800/90 shadow-sm border border-slate-200/40 dark:border-slate-700/40" 
                      : "text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white hover:bg-white/40 dark:hover:bg-slate-800/40"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-red-500" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Area CTA Controls */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Theme Toggle - customized to match creative layout */}
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
                theme === "dark" 
                  ? "bg-slate-900 border-slate-800 text-yellow-500 hover:bg-slate-800" 
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
              title="Toggle theme mode"
            >
              {theme === "dark" ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {user ? (
              <div className="flex items-center space-x-3">
                {user.role === "admin" && (
                  <button
                    id="nav-admin"
                    onClick={() => handleNavClick("admin")}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-widest bg-red-50/80 text-red-600 dark:bg-red-950/20 dark:text-red-400 border border-red-150 dark:border-red-900/30 hover:bg-red-100 dark:hover:bg-red-950/40 transition-all cursor-pointer ${
                      currentPath === "admin" ? "ring-2 ring-red-500" : ""
                    }`}
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                    Admin Catalog
                  </button>
                )}

                <button
                  id="nav-dashboard"
                  onClick={() => handleNavClick("dashboard")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border shadow-sm transition-all duration-300 hover:scale-102 active:scale-98 cursor-pointer ${
                    currentPath === "dashboard"
                      ? "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-black/10"
                      : "bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-100 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-orange-500" />
                  Dashboard
                </button>

                <div className="flex items-center gap-2 border-l pl-3 border-slate-200 dark:border-slate-850">
                  <div className="hidden lg:flex flex-col items-end leading-none">
                    <span className="text-xs font-extrabold text-black dark:text-white uppercase tracking-wider">{user.name}</span>
                    <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-slate-500">
                      {user.education ? `${user.education} • ${user.stream || "General"}` : "Student Path"}
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-500 to-orange-500 p-[1.5px] shadow-sm">
                    <div className="w-full h-full rounded-[10px] bg-white dark:bg-slate-900 flex items-center justify-center text-black dark:text-white font-extrabold text-xs">
                      {user.name.slice(0, 2).toUpperCase()}
                    </div>
                  </div>
                </div>

                <button
                  id="btn-logout"
                  onClick={onLogout}
                  className="p-2 rounded-xl border border-red-200 dark:border-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-300 cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  id="nav-login"
                  onClick={() => handleNavClick("login")}
                  className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-all cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  id="nav-signup"
                  onClick={() => handleNavClick("signup")}
                  className="px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 rounded-xl hover:opacity-95 hover:shadow-lg hover:shadow-orange-500/10 transition-all active:scale-97 cursor-pointer"
                >
                  Explore Free
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle with Theme indicators */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all ${
                theme === "dark" 
                  ? "bg-slate-800 border-slate-700 text-yellow-400" 
                  : "bg-slate-50 border-slate-200 text-slate-500"
              }`}
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 active:scale-95 transition-transform"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown with Framer Motion integration */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-slate-200/80 dark:border-slate-900 bg-white dark:bg-black py-4 px-4 space-y-2 font-medium"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-left text-sm uppercase tracking-wider font-extrabold transition-all ${
                    isActive 
                      ? "bg-slate-100 text-black dark:bg-slate-900 dark:text-white border border-slate-200/50 dark:border-slate-800/50" 
                      : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/40"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-red-500" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
            
            <div className="border-t border-slate-200/80 dark:border-slate-900 pt-4">
              {user ? (
                <div className="space-y-2">
                  {user.role === "admin" && (
                    <button
                      onClick={() => handleNavClick("admin")}
                      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 bg-red-50 dark:bg-red-950/20 text-sm uppercase tracking-wider font-bold border border-red-100 dark:border-transparent"
                    >
                      <ShieldAlert className="w-4 h-4 text-red-500" />
                      Admin Console
                    </button>
                  )}
                  <button
                    onClick={() => handleNavClick("dashboard")}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-black bg-slate-50 dark:bg-slate-900 dark:text-white text-sm uppercase tracking-wider font-bold border"
                  >
                    <LayoutDashboard className="w-4 h-4 text-orange-500" />
                    My Dashboard
                  </button>
                  <button
                    onClick={onLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 text-sm uppercase tracking-wider font-bold"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 p-2">
                  <button
                    onClick={() => handleNavClick("login")}
                    className="py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleNavClick("signup")}
                    className="py-3 text-center text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-red-600 to-orange-600 rounded-xl shadow-lg"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

