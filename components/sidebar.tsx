"use client"

import type { View } from "@/app/page"
import { Shield, Download, Trash2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface SidebarProps {
  views: { id: View; name: string; icon: LucideIcon }[]
  currentView: View
  onViewChange: (view: View) => void
}

export function Sidebar({ views, currentView, onViewChange }: SidebarProps) {
  const handleExportData = () => {
    const data = localStorage.getItem("financeData")
    const blob = new Blob([data || "{}"], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "finance-data.json"
    a.click()
  }

  const handleDeleteData = () => {
    if (confirm("Are you sure you want to delete all data? This cannot be undone.")) {
      localStorage.clear()
      window.location.reload()
    }
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 glass shadow-premium-lg z-50">
      <div className="p-6 h-full flex flex-col">
        {/* Logo */}
        <div className="mb-8 animate-scale-in">
          <h1 className="text-2xl font-bold text-gradient tracking-tight">FinanceFlow</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Personal Finance Assistant</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {views.map((view, index) => {
            const Icon = view.icon
            const isActive = currentView === view.id
            return (
              <button
                key={view.id}
                onClick={() => onViewChange(view.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 btn-press animate-fade-in-up ${
                  isActive
                    ? "bg-gradient-primary text-white shadow-premium scale-[1.02]"
                    : "text-gray-700 hover:bg-gray-50/80 hover:scale-[1.01]"
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Icon className="w-5 h-5" />
                <span className="font-semibold tracking-tight">{view.name}</span>
              </button>
            )
          })}
        </nav>

        {/* Privacy Section */}
        <div className="mt-auto space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600 px-4 py-2.5 bg-green-50/80 backdrop-blur-sm rounded-xl border border-green-100/50">
            <Shield className="w-4 h-4 text-green-600" />
            <span className="text-green-700 font-medium">All data stored locally</span>
          </div>

          <button
            onClick={handleExportData}
            className="w-full flex items-center gap-2 text-sm text-gray-700 hover:bg-gray-50/80 px-4 py-2.5 rounded-xl transition-all btn-press font-medium"
          >
            <Download className="w-4 h-4" />
            Export Data
          </button>

          <button
            onClick={handleDeleteData}
            className="w-full flex items-center gap-2 text-sm text-red-600 hover:bg-red-50/80 px-4 py-2.5 rounded-xl transition-all btn-press font-medium"
          >
            <Trash2 className="w-4 h-4" />
            Delete All Data
          </button>
        </div>
      </div>
    </aside>
  )
}
