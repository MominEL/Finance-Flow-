"use client"

import { useEffect, useState } from "react"
import { getStoredData } from "@/lib/storage"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-4 py-3 rounded-xl shadow-premium-lg">
        {label && <p className="text-sm font-semibold text-gray-900 mb-1">{label}</p>}
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
            {entry.name}: £{typeof entry.value === "number" ? entry.value.toFixed(2) : entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) => {
  const RADIAN = Math.PI / 180
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  if (percent < 0.05) return null

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="text-xs font-bold"
      style={{ textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export function Analytics() {
  const [data, setData] = useState<any>(null)
  const [mounted, setMounted] = useState(false)
  const [animationKey, setAnimationKey] = useState(0)

  useEffect(() => {
    setMounted(true)
    setData(getStoredData())
    // Trigger animation on mount
    setTimeout(() => setAnimationKey(1), 100)
  }, [])

  if (!mounted || !data) return null

  const categoryColors: Record<string, string> = {
    Groceries: "#10b981",
    Transport: "#3b82f6",
    Dining: "#f97316",
    Entertainment: "#a855f7",
    Utilities: "#eab308",
    Subscriptions: "#ec4899",
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 tracking-tight">Analytics</h1>
        <p className="text-gray-600 font-medium">Visualize your spending patterns</p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category */}
        <div
          className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-premium card-hover animate-fade-in-up border border-gray-100/50"
          style={{ animationDelay: "0.1s" }}
        >
          <h3 className="text-lg font-bold text-gray-900 mb-6 tracking-tight">Spending by Category</h3>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart key={animationKey}>
              <defs>
                {Object.entries(categoryColors).map(([name, color], index) => (
                  <linearGradient key={name} id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={1} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.8} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={data.categorySpending}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomLabel}
                outerRadius={110}
                innerRadius={60}
                fill="#8884d8"
                dataKey="value"
                animationBegin={0}
                animationDuration={1200}
                animationEasing="ease-out"
              >
                {data.categorySpending.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={`url(#gradient-${index})`} stroke="white" strokeWidth={3} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-6 space-y-3">
            {data.categorySpending.map((category: any, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between text-sm animate-fade-in-up"
                style={{ animationDelay: `${0.2 + index * 0.05}s` }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: categoryColors[category.name] || "#94a3b8" }}
                  />
                  <span className="text-gray-700 font-medium">{category.name}</span>
                </div>
                <span className="font-bold text-gray-900">£{category.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Spending Trend */}
        <div
          className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-premium card-hover animate-fade-in-up border border-gray-100/50"
          style={{ animationDelay: "0.2s" }}
        >
          <h3 className="text-lg font-bold text-gray-900 mb-6 tracking-tight">Spending Trend</h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={data.monthlyTrend} key={animationKey}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} />
              <XAxis
                dataKey="month"
                stroke="#6b7280"
                tick={{ fill: "#6b7280", fontSize: 12, fontWeight: 600 }}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb" }}
              />
              <YAxis
                stroke="#6b7280"
                tick={{ fill: "#6b7280", fontSize: 12, fontWeight: 600 }}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb" }}
                tickFormatter={(value) => `£${value}`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#06b6d4", strokeWidth: 2 }} />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ fill: "#06b6d4", r: 6, strokeWidth: 3, stroke: "white" }}
                activeDot={{ r: 8, strokeWidth: 3 }}
                fill="url(#colorAmount)"
                animationBegin={0}
                animationDuration={1200}
                animationEasing="ease-out"
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="mt-6 p-4 bg-gradient-to-r from-cyan-50/80 to-blue-50/80 backdrop-blur-sm rounded-xl border border-cyan-100/50">
            <p className="text-sm text-gray-700 font-medium leading-relaxed">
              <span className="font-bold text-cyan-700">Trend Analysis:</span> Your spending has decreased by 8% over
              the last 3 months. Keep up the good work!
            </p>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div
        className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-premium animate-fade-in-up border border-gray-100/50"
        style={{ animationDelay: "0.3s" }}
      >
        <h3 className="text-lg font-bold text-gray-900 mb-6 tracking-tight">Category Breakdown</h3>
        <div className="space-y-5">
          {data.categorySpending.map((category: any, index: number) => {
            const total = data.categorySpending.reduce((sum: number, cat: any) => sum + cat.value, 0)
            const percentage = ((category.value / total) * 100).toFixed(1)
            return (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${0.4 + index * 0.05}s` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-gray-700">{category.name}</span>
                  <span className="text-sm font-bold text-gray-900">
                    £{category.value.toFixed(2)} ({percentage}%)
                  </span>
                </div>
                <div className="h-3 bg-gray-100/80 backdrop-blur-sm rounded-full overflow-hidden shadow-inner">
                  <div
                    className="h-full animate-progress rounded-full shadow-sm"
                    style={{
                      width: `${percentage}%`,
                      background: `linear-gradient(90deg, ${categoryColors[category.name]} 0%, ${categoryColors[category.name]}dd 100%)`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
