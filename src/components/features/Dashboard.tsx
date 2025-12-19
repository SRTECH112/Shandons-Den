"use client"

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, AreaChart, Area } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, DollarSign, Users, Activity, Eye } from "lucide-react"

const DATA = [
  { date: "Mon", revenue: 1200, views: 5000 },
  { date: "Tue", revenue: 2100, views: 7500 },
  { date: "Wed", revenue: 1800, views: 6000 },
  { date: "Thu", revenue: 2400, views: 9000 },
  { date: "Fri", revenue: 3200, views: 12000 },
  { date: "Sat", revenue: 3800, views: 15000 },
  { date: "Sun", revenue: 4500, views: 18000 },
]

export function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Revenue Chart */}
      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-primary" /> Revenue Overview
          </CardTitle>
          <CardDescription>Daily earnings for the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#990000" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#990000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `$${value}`} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#990000" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Engagement Chart */}
      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Eye className="w-5 h-5 text-accent" /> Engagement
          </CardTitle>
          <CardDescription>Profile views and content interactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-75 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #333', borderRadius: '8px' }}
                   itemStyle={{ color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="views" 
                  stroke="#ffd700" 
                  strokeWidth={2} 
                  dot={{ fill: '#ffd700', r: 4 }} 
                  activeDot={{ r: 8 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {[
        { title: "Total Revenue", value: "$14,230.50", change: "+12.5%", icon: DollarSign, color: "text-primary" },
        { title: "Active Subscribers", value: "1,240", change: "+4.2%", icon: Users, color: "text-blue-500" },
        { title: "Profile Views", value: "45.2K", change: "+28.1%", icon: Eye, color: "text-accent" },
        { title: "Engagement Rate", value: "8.4%", change: "-1.2%", icon: Activity, color: "text-green-500" },
      ].map((stat, i) => (
        <Card key={i} className="glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold glow-text-white">{stat.value}</div>
            <p className={`text-xs ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'} flex items-center mt-1`}>
              {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <Activity className="w-3 h-3 mr-1 rotate-180" />}
              {stat.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
