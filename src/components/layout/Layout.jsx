import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, HelpCircle, Calculator, CheckSquare, Crown, Brain } from "lucide-react";
import { createPageUrl } from "../utils/createPageUrl";

export default function Layout({ children }) {
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const navItems = [
    { path: "Inicio", icon: Home, label: "Início" },
    { path: "Quiz", icon: HelpCircle, label: "Quiz" },
    { path: "Calculadora", icon: Calculator, label: "Calc" },
    { path: "Checklist", icon: CheckSquare, label: "Check" },
    { path: "Pro", icon: Crown, label: "PRO" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300 pb-20">
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border-b border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black">MYDIVEST</h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">Invista com a mente certa</p>
            </div>
          </div>
          {localStorage.getItem('proMember') === 'true' && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-premium">
              <Crown className="w-4 h-4 text-gray-800" />
              <span className="text-xs font-bold text-gray-800">PRO</span>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-2">
          <div className="flex justify-around items-center">
            {navItems.map((item) => {
              const isActive = location.pathname === createPageUrl(item.path);
              const Icon = item.icon;
              return (
                <Link key={item.path} to={createPageUrl(item.path)} className={`flex flex-col items-center gap-1 py-3 px-4 rounded-xl transition-all duration-200 ${isActive ? "text-[#0D47A1] dark:text-[#00BFA6]" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`}>
                  <Icon className={`w-5 h-5 ${isActive ? "scale-110" : ""} transition-transform`} />
                  <span className="text-xs font-semibold">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
