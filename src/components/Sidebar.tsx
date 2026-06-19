import React from "react";
import { 
  Home, BookOpen, Bookmark, BarChart3, 
  MessageSquare, Library, BookMarked, Settings, Sparkles 
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onSetActiveTab: (tab: string) => void;
  currentUsername: string;
}

export default function Sidebar({ activeTab, onSetActiveTab, currentUsername }: SidebarProps) {
  
  const menuItems = [
    { id: "home", label: "Asosiy", icon: Home },
    { id: "catalog", label: "Katalog", icon: BookMarked },
    { id: "library", label: "Mening kutubxonam", icon: Library },
    { id: "stats", label: "Statistika", icon: BarChart3 },
    { id: "forum", label: "Forum / Savollar", icon: MessageSquare }
  ];

  return (
    <>
      {/* 1. Large Wide Screen Sidebar Panel Rail */}
      <aside className="hidden md:flex flex-col w-64 border-r border-stone-200/80 dark:border-stone-850 bg-white dark:bg-stone-950 px-4 py-8 justify-between h-screen shrink-0 sticky top-0">
        
        <div className="space-y-8">
          {/* Logo element with custom academic badges */}
          <div className="flex items-center space-x-3 px-2">
            <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-amber-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-black tracking-tight text-stone-900 dark:text-stone-100 uppercase">
                O'quv Zali
              </h2>
              <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest block bg-amber-500/10 px-1.5 py-0.5 rounded-md text-center">
                Lokal Kutubxona
              </span>
            </div>
          </div>

          {/* Core navigation links */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  id={`sidebar-tab-${item.id}`}
                  key={item.id}
                  onClick={() => onSetActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-xs font-black transition-all ${
                    isActive 
                      ? "bg-amber-500 text-white shadow-xs shadow-amber-500/10" 
                      : "hover:bg-stone-50 dark:hover:bg-stone-900 text-stone-600 dark:text-stone-400"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Badge Profile display in wide sidebar */}
        <div className="pt-6 border-t border-stone-100 dark:border-stone-850 flex items-center space-x-3 px-2">
          <img 
            src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${currentUsername}`} 
            alt={currentUsername} 
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full bg-amber-50" 
          />
          <div className="overflow-hidden">
            <p className="text-xs font-black text-stone-900 dark:text-stone-100 truncate">
              {currentUsername}
            </p>
            <p className="text-[10px] text-stone-500 truncate flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Faol Kitobxon</span>
            </p>
          </div>
        </div>

      </aside>

      {/* 2. Mobile Bottom sticky navigation lock */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-stone-950/90 backdrop-blur-md border-t border-stone-200/80 dark:border-stone-850 px-3 py-2 flex justify-around items-center">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              id={`mobile-tab-${item.id}`}
              key={item.id}
              onClick={() => onSetActiveTab(item.id)}
              className={`flex flex-col items-center p-1.5 transition-colors ${
                isActive ? "text-amber-500" : "text-stone-400 hover:text-stone-600"
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              <span className="text-[9px] font-bold mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
