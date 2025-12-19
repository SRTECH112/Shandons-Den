"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Users, 
  ShieldAlert, 
  TrendingUp, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  Search,
  MoreVertical,
  Flag
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

const MOCK_USERS = [
  { id: 1, name: "Bella Rouge", handle: "@bellarouge", role: "Creator", status: "Active", revenue: "$12,450", risk: "Low" },
  { id: 2, name: "Lux Vixen", handle: "@luxvixen", role: "Creator", status: "Pending", revenue: "$0", risk: "Medium" },
  { id: 3, name: "John Doe", handle: "@johndoe", role: "User", status: "Active", revenue: "-", risk: "Low" },
  { id: 4, name: "Spam Bot", handle: "@spambot99", role: "User", status: "Banned", revenue: "-", risk: "High" },
  { id: 5, name: "Scarlett Rose", handle: "@scarlettrose", role: "Creator", status: "Active", revenue: "$8,920", risk: "Low" },
]

const MOCK_REPORTS = [
  { id: 1, type: "Content", reporter: "@user123", reported: "@creatorX", reason: "Copyright Violation", status: "Pending" },
  { id: 2, type: "User", reporter: "@user456", reported: "@spambot99", reason: "Spam / Scam", status: "Resolved" },
]

const ANALYTICS_DATA = [
  { name: 'Mon', revenue: 4000, traffic: 2400 },
  { name: 'Tue', revenue: 3000, traffic: 1398 },
  { name: 'Wed', revenue: 2000, traffic: 9800 },
  { name: 'Thu', revenue: 2780, traffic: 3908 },
  { name: 'Fri', revenue: 1890, traffic: 4800 },
  { name: 'Sat', revenue: 2390, traffic: 3800 },
  { name: 'Sun', revenue: 3490, traffic: 4300 },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-red-500">Admin Command Center</h1>
          <p className="text-muted-foreground">Platform oversight and moderation tools.</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={activeTab === "overview" ? "default" : "outline"} 
            onClick={() => setActiveTab("overview")}
            className={activeTab === "overview" ? "bg-red-600 hover:bg-red-700" : "border-white/10"}
          >
            Overview
          </Button>
          <Button 
            variant={activeTab === "users" ? "default" : "outline"} 
            onClick={() => setActiveTab("users")}
            className={activeTab === "users" ? "bg-red-600 hover:bg-red-700" : "border-white/10"}
          >
            Users & Creators
          </Button>
          <Button 
            variant={activeTab === "moderation" ? "default" : "outline"} 
            onClick={() => setActiveTab("moderation")}
            className={activeTab === "moderation" ? "bg-red-600 hover:bg-red-700" : "border-white/10"}
          >
            Moderation
          </Button>
        </div>
      </div>

      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Total Revenue", value: "$124,592", change: "+12%", icon: DollarSign },
              { title: "Active Users", value: "45,231", change: "+5%", icon: Users },
              { title: "Content Flagged", value: "23", change: "-2%", icon: Flag, color: "text-amber-500" },
              { title: "Risk Level", value: "Low", change: "Stable", icon: ShieldAlert, color: "text-green-500" },
            ].map((stat, i) => (
              <Card key={i} className="glass-card border-none">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.color || "text-primary"}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
              </CardHeader>
              <CardContent className="h-75">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ANALYTICS_DATA}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#990000" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#990000" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                    <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #333' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#990000" fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

             <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle>Traffic Analysis</CardTitle>
              </CardHeader>
              <CardContent className="h-75">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ANALYTICS_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #333' }} />
                    <Bar dataKey="traffic" fill="#4c1d95" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <Card className="glass-card border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage user roles, statuses, and permissions.</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search users..." className="pl-8 bg-black/50 border-white/10" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_USERS.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={`https://i.pravatar.cc/150?u=${user.id}`} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold">{user.name}</p>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                          user.role === 'Creator' ? 'bg-primary/20 text-primary border-primary/20' : 'bg-secondary/20 text-secondary border-secondary/20'
                        }`}>
                          {user.role}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{user.handle}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-medium">Revenue</p>
                      <p className="text-sm text-muted-foreground">{user.revenue}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">Risk Score</p>
                      <p className={`text-sm font-bold ${
                        user.risk === 'High' ? 'text-red-500' : user.risk === 'Medium' ? 'text-amber-500' : 'text-green-500'
                      }`}>{user.risk}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" className="hover:text-primary">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "moderation" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-500" /> Pending Approvals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                         <AvatarImage src="https://i.pravatar.cc/150?u=lux" />
                         <AvatarFallback>LV</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold">Lux Vixen</p>
                        <p className="text-xs text-muted-foreground">Applied 2 hours ago</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-amber-500 px-2 py-1 rounded bg-amber-500/10">ID Verification Pending</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button size="sm" variant="outline" className="border-green-500/50 text-green-500 hover:bg-green-500/10">
                      <CheckCircle className="w-4 h-4 mr-2" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10">
                      <XCircle className="w-4 h-4 mr-2" /> Reject
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="w-5 h-5 text-amber-500" /> Recent Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {MOCK_REPORTS.map((report) => (
                  <div key={report.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm">{report.type} Report</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                          report.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-green-500/10 text-green-500 border-green-500/20'
                        }`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        <span className="text-foreground">{report.reporter}</span> reported <span className="text-foreground">{report.reported}</span>
                      </p>
                      <p className="text-xs text-red-400 mt-1">Reason: {report.reason}</p>
                    </div>
                    <Button size="sm" variant="ghost">Review</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
