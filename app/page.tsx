"use client"

import { useState, useEffect } from "react"
import { Dashboard } from "@/components/dashboard"
import { Subscriptions } from "@/components/subscriptions"
import { Transactions } from "@/components/transactions"
import { Analytics } from "@/components/analytics"
import { Budget } from "@/components/budget"
import { Sidebar } from "@/components/sidebar"
import { MobileNav } from "@/components/mobile-nav"
import { LayoutDashboard, CreditCard, Receipt, PieChart, Wallet } from "lucide-react"

export type View = "dashboard" | "subscriptions" | "transactions" | "analytics" | "budget"

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("dashboard")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const views = [
    { id: "dashboard" as View, name: "Dashboard", icon: LayoutDashboard },
    { id: "subscriptions" as View, name: "Subscriptions", icon: CreditCard },
    { id: "transactions" as View, name: "Transactions", icon: Receipt },
    { id: "analytics" as View, name: "Analytics", icon: PieChart },
    { id: "budget" as View, name: "Budget", icon: Wallet },
  ]

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] via-[#eef1f5] to-[#e9ecef]">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar views={views} currentView={currentView} onViewChange={setCurrentView} />
      </div>

      {/* Main Content */}
      <div className="md:ml-64 min-h-screen">
        <main className="p-4 md:p-8 pb-24 md:pb-8">
          {currentView === "dashboard" && <Dashboard />}
          {currentView === "subscriptions" && <Subscriptions />}
          {currentView === "transactions" && <Transactions />}
          {currentView === "analytics" && <Analytics />}
          {currentView === "budget" && <Budget />}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden">
        <MobileNav views={views} currentView={currentView} onViewChange={setCurrentView} />
      </div>
    </div>
  )
}
