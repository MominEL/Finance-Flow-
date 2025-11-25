"use client"

import type { View } from "@/app/page"
import type { LucideIcon } from "lucide-react"

interface MobileNavProps {
  views: { id: View; name: string; icon: LucideIcon }[]
  currentView: View
  onViewChange: (view: View) => void
}

export function MobileNav({ views, currentView, onViewChange }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 glass shadow-premium-lg z-50 safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2 px-2">
        {views.map((view) => {
          const Icon = view.icon
          const isActive = currentView === view.id
          return (
            <button
              key={view.id}
              onClick={() => onViewChange(view.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 btn-press ${
                isActive ? "text-cyan-600 scale-105" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon className={`w-6 h-6 transition-transform duration-300 ${isActive ? "scale-110" : ""}`} />
              <span className={`text-xs font-semibold tracking-tight ${isActive ? "" : "font-medium"}`}>
                {view.name}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
