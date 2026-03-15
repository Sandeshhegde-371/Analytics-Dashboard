import React, { useState, useEffect } from 'react';
import { BarChart3, Sun, Moon, PieChart } from 'lucide-react';

const App: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div className={`flex min-h-screen bg-background text-foreground transition-colors duration-300 ${theme === 'light' ? 'light' : ''}`}>
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 border-r border-border flex flex-col items-center lg:items-start py-8 px-4 hidden sm:flex no-print">
        <div className="flex items-center gap-3 mb-10 px-2 group cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-blue-600/20">
            <PieChart className="text-white w-6 h-6" />
          </div>
          <div className="hidden lg:flex flex-col">
            <span className="text-xl font-bold tracking-tight">AutoInsight</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-blue-500 font-bold">Viewer Pro</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2 w-full">
          <NavItem icon={<BarChart3 />} label="Dashboard" active />
          
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-3 p-3 w-full text-slate-500 hover:text-foreground hover:bg-accent rounded-xl transition-all"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            <span className="font-medium hidden lg:block">
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-6 lg:px-10 bg-background/50 backdrop-blur-md sticky top-0 z-10 no-print">
          <div className="sm:hidden flex items-center gap-2">
              <PieChart className="text-blue-500 w-6 h-6" />
              <span className="font-bold">AutoInsight</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Workspace / Analytics Viewer</span>
          </div>
          <div className="flex items-center gap-4" id="header-actions">
            {/* The Export button will be rendered here by the Dashboard page using a Portal or simply by placing it there */}
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-border flex items-center justify-center overflow-hidden">
               <img src="https://ui-avatars.com/api/?name=User&background=3b82f6&color=fff" alt="User" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar" id="printable-dashboard">
          {children}
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button className={`
    flex items-center gap-3 p-3 w-full rounded-xl transition-all
    ${active ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'text-slate-500 hover:text-foreground hover:bg-accent'}
  `}>
    {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-5 h-5' })}
    <span className="font-medium hidden lg:block">{label}</span>
  </button>
);

export default App;
