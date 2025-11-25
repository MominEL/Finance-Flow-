// Sample data for the finance app
export function getStoredData() {
  return {
    transactions: [
      { date: "2025-11-24", description: "Tesco Groceries", category: "Groceries", amount: -45.32, icon: "🛒" },
      { date: "2025-11-23", description: "Uber Ride", category: "Transport", amount: -12.5, icon: "🚕" },
      {
        date: "2025-11-23",
        description: "Netflix Subscription",
        category: "Subscriptions",
        amount: -15.99,
        icon: "📺",
      },
      { date: "2025-11-22", description: "Salary Deposit", category: "Income", amount: 4500.0, icon: "💰" },
      { date: "2025-11-22", description: "Restaurant Dinner", category: "Dining", amount: -65.0, icon: "🍽️" },
      { date: "2025-11-21", description: "Electric Bill", category: "Utilities", amount: -85.0, icon: "⚡" },
      { date: "2025-11-20", description: "Cinema Tickets", category: "Entertainment", amount: -28.0, icon: "🎬" },
      { date: "2025-11-19", description: "Sainsburys", category: "Groceries", amount: -52.18, icon: "🛒" },
      { date: "2025-11-18", description: "Coffee Shop", category: "Dining", amount: -4.5, icon: "☕" },
      { date: "2025-11-17", description: "Bus Pass", category: "Transport", amount: -60.0, icon: "🚌" },
      { date: "2025-11-16", description: "Spotify Premium", category: "Subscriptions", amount: -9.99, icon: "🎵" },
      { date: "2025-11-15", description: "Gym Membership", category: "Subscriptions", amount: -45.0, icon: "💪" },
      { date: "2025-11-14", description: "Amazon Purchase", category: "Shopping", amount: -34.99, icon: "📦" },
      { date: "2025-11-13", description: "Water Bill", category: "Utilities", amount: -32.0, icon: "💧" },
      { date: "2025-11-12", description: "Lunch Out", category: "Dining", amount: -15.5, icon: "🍔" },
      { date: "2025-11-11", description: "Petrol Station", category: "Transport", amount: -48.0, icon: "⛽" },
      { date: "2025-11-10", description: "Adobe CC", category: "Subscriptions", amount: -52.99, icon: "🎨" },
      { date: "2025-11-09", description: "Asda Groceries", category: "Groceries", amount: -67.43, icon: "🛒" },
      { date: "2025-11-08", description: "Mobile Bill", category: "Subscriptions", amount: -25.0, icon: "📱" },
      { date: "2025-11-07", description: "Concert Tickets", category: "Entertainment", amount: -75.0, icon: "🎸" },
    ],

    subscriptions: [
      {
        name: "Netflix",
        cost: 15.99,
        renewalDate: "Dec 1",
        category: "Entertainment",
        icon: "📺",
        status: "active",
        renewingSoon: true,
      },
      { name: "Spotify", cost: 9.99, renewalDate: "Dec 5", category: "Entertainment", icon: "🎵", status: "active" },
      { name: "Gym Membership", cost: 45.0, renewalDate: "Dec 15", category: "Health", icon: "💪", status: "active" },
      { name: "Amazon Prime", cost: 8.99, renewalDate: "Dec 20", category: "Shopping", icon: "📦", status: "active" },
      { name: "Adobe CC", cost: 52.99, renewalDate: "Dec 10", category: "Software", icon: "🎨", status: "active" },
      { name: "Mobile Plan", cost: 25.0, renewalDate: "Dec 8", category: "Utilities", icon: "📱", status: "active" },
      {
        name: "Fitness App Pro",
        cost: 12.99,
        renewalDate: "Dec 3",
        category: "Health",
        icon: "🏃",
        status: "unused",
        renewingSoon: true,
      },
    ],

    categorySpending: [
      { name: "Groceries", value: 165.0 },
      { name: "Transport", value: 120.5 },
      { name: "Dining", value: 85.0 },
      { name: "Subscriptions", value: 170.95 },
      { name: "Entertainment", value: 103.0 },
      { name: "Utilities", value: 117.0 },
    ],

    monthlyTrend: [
      { month: "Aug", amount: 2050 },
      { month: "Sep", amount: 1920 },
      { month: "Oct", amount: 1880 },
      { month: "Nov", amount: 1850 },
    ],

    budgetCategories: [
      { name: "Groceries", limit: 400, spent: 165, icon: "🛒" },
      { name: "Transport", limit: 150, spent: 120.5, icon: "🚕" },
      { name: "Dining", limit: 200, spent: 85, icon: "🍽️" },
      { name: "Entertainment", limit: 100, spent: 103, icon: "🎬" },
      { name: "Utilities", limit: 200, spent: 117, icon: "⚡" },
    ],
  }
}
