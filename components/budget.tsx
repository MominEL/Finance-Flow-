"use client"

import { useEffect, useState } from "react"
import { TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"
import { getStoredData } from "@/lib/storage"

export function Budget() {
  const [data, setData] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setData(getStoredData())
  }, [])

  if (!mounted || !data) return null

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Budget Manager</h1>
        <p className="text-gray-600">Track your spending limits by category</p>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className="bg-green-50 rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-sm text-green-600 font-medium">On Track</p>
          </div>
          <p className="text-3xl font-bold text-green-700">3</p>
          <p className="text-sm text-green-600 mt-1">Categories under budget</p>
        </div>

        <div
          className="bg-amber-50 rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <p className="text-sm text-amber-600 font-medium">Warning</p>
          </div>
          <p className="text-3xl font-bold text-amber-700">1</p>
          <p className="text-sm text-amber-600 mt-1">Category approaching limit</p>
        </div>

        <div
          className="bg-red-50 rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-red-600" />
            <p className="text-sm text-red-600 font-medium">Over Budget</p>
          </div>
          <p className="text-3xl font-bold text-red-700">1</p>
          <p className="text-sm text-red-600 mt-1">Category over limit</p>
        </div>
      </div>

      {/* Budget Categories */}
      <div className="space-y-4">
        {data.budgetCategories.map((category: any, index: number) => {
          const percentage = ((category.spent / category.limit) * 100).toFixed(1)
          const percentageNum = Number.parseFloat(percentage)

          return (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
              style={{ animationDelay: `${0.4 + index * 0.05}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      percentageNum < 70
                        ? "bg-green-100"
                        : percentageNum < 90
                          ? "bg-amber-100"
                          : percentageNum < 100
                            ? "bg-orange-100"
                            : "bg-red-100"
                    }`}
                  >
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-500">
                      £{category.spent.toFixed(2)} of £{category.limit.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-2xl font-bold ${
                      percentageNum < 70
                        ? "text-green-600"
                        : percentageNum < 90
                          ? "text-amber-600"
                          : percentageNum < 100
                            ? "text-orange-600"
                            : "text-red-600"
                    }`}
                  >
                    {percentage}%
                  </p>
                  <p className="text-sm text-gray-500">
                    {category.limit - category.spent > 0 ? (
                      <>£{(category.limit - category.spent).toFixed(2)} left</>
                    ) : (
                      <>£{Math.abs(category.limit - category.spent).toFixed(2)} over</>
                    )}
                  </p>
                </div>
              </div>

              <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full animate-progress ${
                    percentageNum < 70
                      ? "bg-gradient-success"
                      : percentageNum < 90
                        ? "bg-gradient-warning"
                        : "bg-gradient-danger"
                  }`}
                  style={{ width: `${Math.min(percentageNum, 100)}%` }}
                />
              </div>

              {percentageNum >= 90 && (
                <div className={`mt-3 p-3 rounded-lg ${percentageNum < 100 ? "bg-amber-50" : "bg-red-50"}`}>
                  <p className={`text-sm ${percentageNum < 100 ? "text-amber-700" : "text-red-700"}`}>
                    {percentageNum < 100 ? (
                      <>⚠️ Approaching limit - {(100 - percentageNum).toFixed(1)}% remaining</>
                    ) : (
                      <>🚨 Budget exceeded by £{Math.abs(category.limit - category.spent).toFixed(2)}</>
                    )}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
