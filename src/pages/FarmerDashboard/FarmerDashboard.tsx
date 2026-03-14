import { motion } from 'framer-motion';
import { 
  Sprout, 
  CloudRain, 
  Thermometer, 
  TrendingUp, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/AlertsContext';
import { useWeather } from '../../hooks/useWeather';

const data = [
  { name: 'Jan', price: 400 },
  { name: 'Feb', price: 300 },
  { name: 'Mar', price: 600 },
  { name: 'Apr', price: 800 },
  { name: 'May', price: 500 },
  { name: 'Jun', price: 900 },
];

export default function FarmerDashboard() {
  const { user } = useAuth();
  const { notifications } = useNotifications();
  const { data: weather, isLoading: weatherLoading } = useWeather(); 
  
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'Farmer';

  const criticalInsights = notifications.filter(n => n.type === 'weather' || n.type === 'system').slice(0, 3);
      
  const stats = [
    { 
      label: "Crop Health", 
      value: "84%", 
      change: "+2.5%", 
      trend: "up", 
      icon: Sprout, 
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    { 
      label: "Soil Moisture", 
      value: weather ? `${weather.main.humidity}%` : "42%", 
      change: "-1.2%", 
      trend: "down", 
      icon: CloudRain, 
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    { 
      label: "Avg Temp", 
      value: weather ? `${Math.round(weather.main.temp)}°C` : "28°C", 
      change: "+0.4%", 
      trend: "up", 
      icon: Thermometer, 
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
    { 
      label: "Market Price", 
      value: "₹45/kg", 
      change: "+12%", 
      trend: "up", 
      icon: TrendingUp, 
      color: "text-primary-600",
      bg: "bg-primary-50"
    },
  ];

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-sage-900">Good Morning, {firstName} 🌾</h1>
          <p className="text-sage-500 mt-1">Here's what's happening with your farm today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-sage-200 rounded-xl text-sm font-medium hover:bg-sage-50 transition-colors">
            Download Report
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
            Add New Crop
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-sage-500 truncate">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-sage-900">{stat.value}</span>
                  <span className={`text-xs font-bold flex items-center ${stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <Card className="lg:col-span-2" padding="none">
          <div className="p-6 border-b border-sage-50 flex items-center justify-between">
            <h3 className="font-bold text-sage-900">Market Price Trends (Wheat)</h3>
            <select className="bg-sage-50 border-none text-xs font-bold rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-primary-200 outline-none">
              <option value="30">Last 30 Days</option>
              <option value="180">Last 6 Months</option>
              <option value="365">Last Year</option>
            </select>
          </div>
          <div style={{ width: "100%", height: 300 }} className="p-6 pt-2">
            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="flex flex-col gap-6">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-sage-900">Critical Insights</h3>
              <span className="text-[10px] font-black bg-primary-50 text-primary-600 px-2 py-0.5 rounded-lg uppercase tracking-wider">
                {criticalInsights.length} Active
              </span>
            </div>
            <div className="space-y-4">
              {criticalInsights.length === 0 ? (
                <div className="py-8 text-center bg-sage-50/50 rounded-2xl border border-dashed border-sage-200">
                  <p className="text-xs text-sage-400 font-medium tracking-tight">Everything looks good today!</p>
                </div>
              ) : (
                criticalInsights.map((insight) => (
                  <div key={insight.id} className="flex gap-4 p-3 rounded-2xl bg-white border border-sage-50 shadow-sm hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      insight.type === 'weather' ? 'bg-orange-50 text-orange-600' : 'bg-primary-50 text-primary-600'
                    }`}>
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-sage-900 leading-tight">{insight.title}</p>
                      <p className="text-[10px] text-sage-500 mt-0.5 line-clamp-1">{insight.message}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
          
          <Card>
            <p className="text-sm font-bold text-sage-900 mb-4">Recommended Actions</p>
            <ul className="space-y-3">
              {[
                "Check irrigation in Block B",
                "Update fertilizer schedule",
                "Review market prices for Soy"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-sage-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400"></div>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}