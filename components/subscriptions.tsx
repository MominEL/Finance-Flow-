"use client"

import { useEffect, useState } from "react"
import { AlertCircle, Calendar, Plus } from "lucide-react"
import { getStoredData } from "@/lib/storage"
import { Button } from "@/components/ui/button"

export function Subscriptions() {
  const [data, setData] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setData(getStoredData())
  }, [])

  if (!mounted || !data) return null

  const totalMonthly = data.subscriptions.reduce((sum: number, sub: any) => sum + sub.cost, 0)
  const unusedCount = data.subscriptions.filter((sub: any) => sub.status === "unused").length

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Subscriptions</h1>
          <p className="text-gray-600">Manage your recurring payments</p>
        </div>
        <Button className="bg-gradient-primary text-white hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          Add Subscription
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <p className="text-sm text-gray-600 mb-2">Total Monthly Cost</p>
          <p className="text-3xl font-bold text-gray-900">£{totalMonthly.toFixed(2)}</p>
          <p className="text-sm text-gray-500 mt-1">Across {data.subscriptions.length} subscriptions</p>
        </div>

        {unusedCount > 0 && (
          <div
            className="bg-red-50 rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <p className="text-sm text-red-600 font-medium">Unused Subscriptions</p>
            </div>
            <p className="text-3xl font-bold text-red-700">{unusedCount}</p>
            <p className="text-sm text-red-600 mt-1">
              Consider canceling to save £
              {data.subscriptions
                .filter((s: any) => s.status === "unused")
                .reduce((sum: number, s: any) => sum + s.cost, 0)
                .toFixed(2)}
              /month
            </p>
          </div>
        )}
      </div>

      {/* Subscriptions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.subscriptions.map((subscription: any, index: number) => (
          <div
            key={index}
            className={`bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up ${
              subscription.status === "unused" ? "ring-2 ring-red-200" : ""
            }`}
            style={{ animationDelay: `${0.3 + index * 0.05}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{subscription.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{subscription.name}</h3>
                  <p className="text-sm text-gray-500">{subscription.category}</p>
                </div>
              </div>
              {subscription.status === "unused" && (
                <span className="px-2 py-1 text-xs font-medium text-red-600 bg-red-100 rounded-full animate-pulse-subtle">
                  Unused
                </span>
              )}
              {subscription.renewingSoon && (
                <span className="px-2 py-1 text-xs font-medium text-orange-600 bg-orange-100 rounded-full">
                  Renewing Soon
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Monthly Cost</span>
                <span className="text-lg font-bold text-gray-900">£{subscription.cost.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Next Billing
                </span>
                <span className="text-gray-900">{subscription.renewalDate}</span>
              </div>

              {subscription.status === "unused" && (
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-xs text-red-600">Not used in last 60 days</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
