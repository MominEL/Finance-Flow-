"use client"

import { useEffect, useState } from "react"
import { CircularProgress } from "@/components/circular-progress"
import { ArrowUpRight, ArrowDownRight, Sparkles, TrendingUp, Wallet, PiggyBank } from "lucide-react"
import { getStoredData } from "@/lib/storage"

export function Dashboard() {
  const [data, setData] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setData(getStoredData())
  }, [])

  if (!mounted || !data) return null

  const totalBalance = 12750.5
  const monthlyIncome = 4500
  const monthlyExpenses = 1850
  const savingsRate = (((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100).toFixed(1)
  const budgetUsed = ((monthlyExpenses / 2500) * 100).toFixed(0)

  const recentTransactions = data.transactions.slice(0, 5)

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Welcome back!</h1>
        <p className="text-gray-600">Here's your financial overview for November 2025</p>
      </div>

      {/* Balance Card */}
      <div
        className="bg-gradient-primary rounded-2xl p-6 md:p-8 text-white shadow-premium-lg card-hover animate-fade-in-up"
        style={{ animationDelay: "0.1s" }}
      >
        <p className="text-white/80 text-sm mb-2">Total Balance</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-count-up">
          £{totalBalance.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
        <div className="flex items-center gap-2 text-white/90">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm">+12.5% from last month</span>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className="bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-xs text-gray-500">This Month</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">£{monthlyIncome.toLocaleString()}</p>
          <p className="text-sm text-gray-600 mt-1">Income</p>
        </div>

        <div
          className="bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <ArrowDownRight className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-xs text-gray-500">This Month</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">£{monthlyExpenses.toLocaleString()}</p>
          <p className="text-sm text-gray-600 mt-1">Expenses</p>
        </div>

        <div
          className="bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xs text-gray-500">This Month</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{savingsRate}%</p>
          <p className="text-sm text-gray-600 mt-1">Savings Rate</p>
        </div>
      </div>

      {/* Budget & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Budget */}
        <div
          className="bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Monthly Budget</h3>
            <Wallet className="w-5 h-5 text-gray-400" />
          </div>

          <div className="flex items-center justify-center mb-4">
            <CircularProgress value={Number.parseInt(budgetUsed)} size={140} />
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">£{monthlyExpenses} / £2,500</p>
            <p className="text-sm text-gray-600 mt-1">{budgetUsed}% of budget used</p>
          </div>

          <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full animate-progress ${
                Number.parseInt(budgetUsed) < 70
                  ? "bg-gradient-success"
                  : Number.parseInt(budgetUsed) < 90
                    ? "bg-gradient-warning"
                    : "bg-gradient-danger"
              }`}
              style={{ width: `${budgetUsed}%` }}
            />
          </div>
        </div>

        {/* AI Insights */}
        <div
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
          </div>

          <div className="space-y-3">
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-green-600">Great job!</span> You're on track to save £200 this
                month.
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-amber-600">Heads up:</span> You spent 23% more on dining this month
                compared to last month.
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-red-600">Consider:</span> Canceling "Fitness App Pro" - unused for
                60 days (save £12.99/mo).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div
        className="bg-white rounded-xl p-6 shadow-premium card-hover animate-fade-in-up"
        style={{ animationDelay: "0.7s" }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {recentTransactions.map((transaction: any, index: number) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.category === "Groceries"
                      ? "bg-green-100"
                      : transaction.category === "Transport"
                        ? "bg-blue-100"
                        : transaction.category === "Dining"
                          ? "bg-orange-100"
                          : transaction.category === "Entertainment"
                            ? "bg-purple-100"
                            : transaction.category === "Utilities"
                              ? "bg-yellow-100"
                              : "bg-gray-100"
                  }`}
                >
                  <span className="text-lg">{transaction.icon}</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${transaction.amount < 0 ? "text-red-600" : "text-green-600"}`}>
                  {transaction.amount < 0 ? "-" : "+"}£{Math.abs(transaction.amount).toFixed(2)}
                </p>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    transaction.category === "Groceries"
                      ? "bg-green-100 text-green-700"
                      : transaction.category === "Transport"
                        ? "bg-blue-100 text-blue-700"
                        : transaction.category === "Dining"
                          ? "bg-orange-100 text-orange-700"
                          : transaction.category === "Entertainment"
                            ? "bg-purple-100 text-purple-700"
                            : transaction.category === "Utilities"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {transaction.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
