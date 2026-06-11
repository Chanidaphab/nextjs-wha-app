"use client";

import React, { useState } from "react";
import { 
  RiDashboard3Line, 
  RiShieldCheckLine, 
  RiSettings3Line, 
  RiUser3Line, 
  RiSearchLine, 
  RiMenuLine, 
  RiCloseLine 
} from "@remixicon/react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: RiDashboard3Line },
  { id: "security", label: "Security Analysis", icon: RiShieldCheckLine },
  { id: "settings", label: "System Config", icon: RiSettings3Line },
  { id: "profile", label: "Operator Profile", icon: RiUser3Line },
];

export default function CommandCenterShell({ children }: { children: React.ReactNode }) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen flex bg-evreghen-background text-evreghen-on-background font-sans">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed left-0 top-0 h-full transition-all duration-300 z-50",
          "bg-black/70 backdrop-blur-md border-r border-white/10",
          isSidebarExpanded ? "w-64" : "w-16"
        )}
      >
        <div className="flex flex-col h-full p-4">
          <div className="flex items-center justify-between mb-8 h-10 overflow-hidden">
            {isSidebarExpanded && (
              <span className="text-white font-bold tracking-tight text-lg">
                EVREGHEN <span className="text-evreghen-primary">CC</span>
              </span>
            )}
            <button 
              onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
              className="p-2 rounded-md hover:bg-white/10 text-white transition-colors"
            >
              {isSidebarExpanded ? <RiCloseLine /> : <RiMenuLine />}
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200",
                  "text-white/70 hover:text-white",
                  activeTab === item.id && "bg-evreghen-primary text-white hover:bg-evreghen-primary-strong"
                )}
              >
                <item.icon className="text-xl shrink-0" />
                {isSidebarExpanded && <span className="text-xs font-semibold uppercase tracking-wider">{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div 
        className={cn(
          "flex-1 flex flex-col transition-all duration-300",
          isSidebarExpanded ? "ml-64" : "ml-16"
        )}
      >
        {/* Header */}
        <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-6 bg-black/70 backdrop-blur-md border-b border-white/10 text-white">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
              <input 
                type="text" 
                placeholder="System search..." 
                className="w-full pl-10 pr-4 py-1.5 bg-white/10 border border-white/10 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-evreghen-primary-focus transition-all placeholder:text-white/30"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
              <div className="w-2 h-2 rounded-full bg-evreghen-success animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">System Online</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-evreghen-primary flex items-center justify-center font-bold text-xs">
              JD
            </div>
          </div>
        </header>

        {/* Workspace */}
        <main className="p-8 max-w-[1400px] mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
