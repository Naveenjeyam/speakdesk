import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  ShoppingBag,
  Star,
  DollarSign,
  Users,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// --- TypeScript Interfaces ---
interface Stat {
  label: string;
  value: string | number;
  change: number;
  icon: any;
  bgColor: string;
}

interface PriceData {
  date: string;
  amazon: number;
  flipkart: number;
  myntra: number;
}

interface Platform {
  name: string; // for PieChart label
  rating: number;
  marketShare: number;
}

interface Product {
  name: string;
  category: string;
  price: number;
  rating: string;
}

// --- Component ---
export function Dashboard() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [priceComparison, setPriceComparison] = useState<PriceData[]>([]);
  const [platformPerformance, setPlatformPerformance] = useState<Platform[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

  useEffect(() => {
    // Key Metrics
    setStats([
      {
        label: "Total Sales",
        value: `₹${(Math.random() * 1_000_000).toFixed(0)}`,
        change: Math.floor(Math.random() * 20) - 10,
        icon: DollarSign,
        bgColor: "bg-green-500",
      },
      {
        label: "Orders",
        value: (Math.random() * 5000).toFixed(0),
        change: Math.floor(Math.random() * 20) - 10,
        icon: ShoppingBag,
        bgColor: "bg-blue-500",
      },
      {
        label: "Customers",
        value: (Math.random() * 2000).toFixed(0),
        change: Math.floor(Math.random() * 20) - 10,
        icon: Users,
        bgColor: "bg-purple-500",
      },
      {
        label: "Growth",
        value: `${(Math.random() * 50).toFixed(1)}%`,
        change: Math.floor(Math.random() * 20) - 10,
        icon: TrendingUp,
        bgColor: "bg-yellow-500",
      },
    ]);

    // Price Comparison (last 7 days)
    const today = new Date();
    const priceData: PriceData[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      priceData.push({
        date: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
        amazon: 50000 + Math.floor(Math.random() * 5000),
        flipkart: 48000 + Math.floor(Math.random() * 4000),
        myntra: 49000 + Math.floor(Math.random() * 3000),
      });
    }
    setPriceComparison(priceData);

    // Platform Performance
    setPlatformPerformance([
      { name: "Amazon", rating: +(4 + Math.random()).toFixed(1), marketShare: 45 },
      { name: "Flipkart", rating: +(3.5 + Math.random()).toFixed(1), marketShare: 35 },
      { name: "Myntra", rating: +(3 + Math.random()).toFixed(1), marketShare: 20 },
    ]);

    // Trending Products
    setTrendingProducts([
      {
        name: "iPhone 15 Pro",
        category: "Electronics",
        price: 124999,
        rating: (4 + Math.random()).toFixed(1),
      },
      {
        name: "Nike Air Max",
        category: "Footwear",
        price: 8999,
        rating: (3.5 + Math.random()).toFixed(1),
      },
      {
        name: "Levi’s Denim Jacket",
        category: "Fashion",
        price: 4999,
        rating: (4 + Math.random()).toFixed(1),
      },
    ]);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Real-time insights across all e-commerce platforms
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <div className="flex items-center mt-2">
                  {stat.change > 0 ? (
                    <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                  ) : stat.change < 0 ? (
                    <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                  ) : null}
                  <span
                    className={`text-sm ${
                      stat.change > 0
                        ? "text-green-600"
                        : stat.change < 0
                        ? "text-red-600"
                        : "text-gray-500"
                    }`}
                  >
                    {Math.abs(stat.change)}% from last month
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Price Comparison Trends */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Price Trends Comparison
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={priceComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amazon" stroke="#FF9900" strokeWidth={2} />
              <Line type="monotone" dataKey="flipkart" stroke="#047BD6" strokeWidth={2} />
              <Line type="monotone" dataKey="myntra" stroke="#FF3F6C" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Performance */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Platform Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="rating" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Market Share and Trending Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Market Share */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Market Share by Platform
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformPerformance}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="marketShare"
                nameKey="name"
                label={({ name, value }) => `${name} ${value}%`}
              >
                {platformPerformance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Trending Products */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Trending Products Today
          </h3>
          <div className="space-y-4">
            {trendingProducts.map((product, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">#{index + 1}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{product.name}</h4>
                  <p className="text-sm text-gray-500">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    ₹{product.price.toLocaleString()}
                  </p>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
