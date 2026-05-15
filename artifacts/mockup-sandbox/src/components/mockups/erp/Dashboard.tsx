import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  LayoutDashboard, Tractor, Factory, Box, ShoppingCart, 
  ShieldCheck, Truck, BadgeDollarSign, LineChart, Users,
  Settings, Database, Search, Bell, ChevronRight, Leaf,
  Activity, AlertTriangle, AlertCircle, ArrowUpRight,
  CheckCircle2, Clock
} from 'lucide-react';


const Sidebar = ({ active }: { active: string }) => {
  const items = [
    { name: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
    { name: 'Procurement', icon: Tractor, id: 'procurement' },
    { name: 'Production', icon: Factory, id: 'production' },
    { name: 'Inventory', icon: Box, id: 'inventory' },
    { name: 'Orders', icon: ShoppingCart, id: 'orders' },
    { name: 'Quality Control', icon: ShieldCheck, id: 'qc' },
    { name: 'Logistics', icon: Truck, id: 'logistics' },
    { name: 'Finance', icon: BadgeDollarSign, id: 'finance' },
    { name: 'Reports', icon: LineChart, id: 'reports' },
    { name: 'HR/Payroll', icon: Users, id: 'hr' },
    { name: 'System Admin', icon: Database, id: 'admin' },
    { name: 'Settings', icon: Settings, id: 'settings' },
  ];

  return (
    <div className="w-64 bg-[#1C2B1F] min-h-screen flex flex-col text-white">
      <div className="h-16 flex items-center px-6 border-b border-white/10">
        <div className="w-8 h-8 rounded bg-[#4A7C59] flex items-center justify-center mr-3">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg text-[#F7F5F0]">AvoTech</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-4 text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Modules</div>
        <nav className="space-y-1 px-2">
          {items.slice(0, 9).map((item) => (
            <a
              key={item.id}
              href="#"
              className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${active === item.id ? 'bg-[#4A7C59]/20 text-[#4A7C59]' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}
            >
              <item.icon className={`w-5 h-5 mr-3 ${active === item.id ? 'text-[#4A7C59]' : 'text-gray-400'}`} />
              {item.name}
            </a>
          ))}
        </nav>
        
        <div className="px-4 text-xs font-semibold text-[#6B7280] uppercase tracking-wider mt-8 mb-2">System</div>
        <nav className="space-y-1 px-2">
          {items.slice(9).map((item) => (
            <a
              key={item.id}
              href="#"
              className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${active === item.id ? 'bg-[#4A7C59]/20 text-[#4A7C59]' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}
            >
              <item.icon className={`w-5 h-5 mr-3 ${active === item.id ? 'text-[#4A7C59]' : 'text-gray-400'}`} />
              {item.name}
            </a>
          ))}
        </nav>
      </div>
      
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center">
          <Avatar className="h-9 w-9 border border-white/20">
            <AvatarFallback className="bg-[#4A7C59] text-white">KM</AvatarFallback>
          </Avatar>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">Kiptoo Mutai</p>
            <p className="text-xs text-gray-400">Operations Dir.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const TopNav = ({ title }: { title: string }) => {
  return (
    <div className="h-16 bg-white border-b border-[#E5E0D8] flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center text-sm">
        <span className="text-[#6B7280]">AvoTech ERP</span>
        <ChevronRight className="w-4 h-4 mx-2 text-[#6B7280]" />
        <span className="font-medium text-[#1A1A1A]">{title}</span>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input 
            type="text" 
            placeholder="Search POs, Batches, Farmers..." 
            className="pl-9 pr-4 py-2 bg-[#F7F5F0] border-none rounded-md text-sm w-64 focus:ring-1 focus:ring-[#4A7C59] outline-none"
          />
        </div>
        
        <button className="relative text-[#6B7280] hover:text-[#1A1A1A]">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C1440E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
        </button>
        
        <div className="text-right hidden md:block">
          <div className="text-sm font-medium text-[#1A1A1A]">06:42 AM EAT</div>
          <div className="text-xs text-[#6B7280]">Oct 24, 2023</div>
        </div>
      </div>
    </div>
  );
};

export function Dashboard() {
  const alerts = [
    { id: 1, type: 'critical', message: 'Cold Store A: Temperature spike detected (4.2°C)', time: '12 mins ago' },
    { id: 2, type: 'warning', message: 'Pending QA Approval: Batch #HB-8892', time: '1 hr ago' },
    { id: 3, type: 'warning', message: 'Low Stock: Export Packaging Boxes (Size M)', time: '2 hrs ago' },
  ];

  const timeline = [
    { id: 1, action: 'Batch #HB-8895 started', user: 'S. Njoroge', tag: 'Production', time: '06:15 AM' },
    { id: 2, action: 'PO #4492 Confirmed (1,200kg)', user: 'W. Omondi', tag: 'Procurement', time: '05:50 AM' },
    { id: 3, action: 'Truck KCA 492J Dispatched', user: 'Logistics Auto', tag: 'Logistics', time: '05:30 AM' },
    { id: 4, action: 'System Backup Completed', user: 'System', tag: 'Admin', time: '03:00 AM' },
  ];

  return (
    <div className="min-h-screen flex font-sans bg-background">
      <Sidebar active="dashboard" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav title="Executive Dashboard" />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#1A1A1A]">Morning Overview</h1>
            <div className="flex gap-3">
              <Button variant="outline" className="border-[#E5E0D8] text-[#1A1A1A] bg-white">Generate Report</Button>
              <Button className="bg-[#4A7C59] hover:bg-[#3d664a] text-white">Create Purchase Order</Button>
            </div>
          </div>
          
          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280] mb-1">Today's Production</p>
                    <h3 className="text-3xl font-bold text-[#1A1A1A]">12,450 <span className="text-sm font-normal text-[#6B7280]">kg</span></h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#4A7C59]/10 flex items-center justify-center text-[#4A7C59]">
                    <Factory className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm text-[#2D7A4F]">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  <span className="font-medium">+14%</span>
                  <span className="text-[#6B7280] ml-1">vs target</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280] mb-1">Active Purchase Orders</p>
                    <h3 className="text-3xl font-bold text-[#1A1A1A]">42</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <Tractor className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm text-[#6B7280]">
                  <span className="font-medium text-[#1A1A1A]">18</span>
                  <span className="ml-1">arriving today</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280] mb-1">Warehouse Capacity</p>
                    <h3 className="text-3xl font-bold text-[#1A1A1A]">84<span className="text-xl">%</span></h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#E07B39]/10 flex items-center justify-center text-[#E07B39]">
                    <Box className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-4 w-full bg-[#E5E0D8] rounded-full h-1.5">
                  <div className="bg-[#E07B39] h-1.5 rounded-full" style={{ width: '84%' }}></div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280] mb-1">Open QC Tasks</p>
                    <h3 className="text-3xl font-bold text-[#1A1A1A]">7</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#C1440E]/10 flex items-center justify-center text-[#C1440E]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm text-[#C1440E]">
                  <span className="font-medium">3</span>
                  <span className="text-[#6B7280] ml-1">urgent tasks</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column (Charts & Stats) */}
            <div className="col-span-2 space-y-6">
              <Card className="shadow-sm border-[#E5E0D8]">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg text-[#1A1A1A]">Production Throughput (kg)</CardTitle>
                    <select className="text-sm border-[#E5E0D8] rounded-md bg-white">
                      <option>Last 7 Days</option>
                      <option>This Month</option>
                    </select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-64 w-full mt-4 flex items-end justify-between gap-2 px-2">
                    {/* CSS-based Bar Chart */}
                    {[4500, 6200, 5800, 7100, 8400, 6900, 12450].map((val, i) => (
                      <div key={i} className="w-full flex flex-col justify-end items-center group relative">
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-[#1A1A1A] text-white text-xs py-1 px-2 rounded pointer-events-none transition-opacity">
                          {val.toLocaleString()}kg
                        </div>
                        <div 
                          className="w-full bg-[#4A7C59] rounded-t-sm hover:bg-[#3d664a] transition-colors"
                          style={{ height: `${(val / 15000) * 100}%` }}
                        ></div>
                        <div className="mt-2 text-xs text-[#6B7280]">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'][i]}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-6">
                <Card className="shadow-sm border-[#E5E0D8]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-[#6B7280]">Procurement Pipeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 mt-2">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-[#1A1A1A] font-medium">Broadcasted</span>
                          <span className="text-[#6B7280]">24,000 kg</span>
                        </div>
                        <div className="w-full bg-[#E5E0D8] rounded-full h-2">
                          <div className="bg-[#2563EB] h-2 rounded-full" style={{ width: '100%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-[#1A1A1A] font-medium">Responses</span>
                          <span className="text-[#6B7280]">18,500 kg</span>
                        </div>
                        <div className="w-full bg-[#E5E0D8] rounded-full h-2">
                          <div className="bg-[#E07B39] h-2 rounded-full" style={{ width: '77%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-[#1A1A1A] font-medium">Confirmed</span>
                          <span className="text-[#6B7280]">12,200 kg</span>
                        </div>
                        <div className="w-full bg-[#E5E0D8] rounded-full h-2">
                          <div className="bg-[#4A7C59] h-2 rounded-full" style={{ width: '51%' }}></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="shadow-sm border-[#E5E0D8] bg-[#4A7C59] text-white">
                  <CardContent className="p-6 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-5 h-5 text-white/80" />
                        <h3 className="font-semibold text-white/90">System Status</h3>
                      </div>
                      <p className="text-3xl font-bold mt-4">100%</p>
                      <p className="text-white/80 text-sm mt-1">Uptime last 30 days</p>
                    </div>
                    <div className="mt-6 flex justify-between items-center text-sm border-t border-white/20 pt-4">
                      <span>Last sync: 2 mins ago</span>
                      <Button variant="ghost" size="sm" className="h-8 text-white hover:bg-white/20 hover:text-white border-white/30">
                        Check Log
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Column (Alerts & Timeline) */}
            <div className="space-y-6">
              <Card className="shadow-sm border-[#E5E0D8]">
                <CardHeader className="pb-3 border-b border-[#E5E0D8]">
                  <CardTitle className="text-base font-semibold text-[#1A1A1A] flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2 text-[#C1440E]" />
                    Active Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-[#E5E0D8]">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="p-4 flex gap-3 hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className="mt-0.5">
                          {alert.type === 'critical' ? (
                            <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-[#D97706]" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[#1A1A1A] leading-snug">{alert.message}</p>
                          <p className="text-xs text-[#6B7280] mt-1">{alert.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-[#E5E0D8] bg-gray-50 text-center rounded-b-lg">
                    <a href="#" className="text-sm font-medium text-[#4A7C59] hover:underline">View all alerts</a>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-[#E5E0D8]">
                <CardHeader className="pb-3 border-b border-[#E5E0D8]">
                  <CardTitle className="text-base font-semibold text-[#1A1A1A] flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-[#6B7280]" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {timeline.map((item, i) => (
                      <div key={item.id} className="flex gap-4 relative">
                        {i !== timeline.length - 1 && (
                          <div className="absolute top-6 left-2.5 w-px h-full bg-[#E5E0D8]"></div>
                        )}
                        <div className="relative z-10 w-5 h-5 rounded-full bg-white border-2 border-[#4A7C59] mt-0.5 flex-shrink-0"></div>
                        <div className="flex-1 pb-1">
                          <p className="text-sm font-medium text-[#1A1A1A]">{item.action}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-[#6B7280]">{item.user}</span>
                            <span className="text-xs text-gray-300">•</span>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-[#4A7C59] bg-[#4A7C59]/10 px-1.5 py-0.5 rounded">{item.tag}</span>
                            <span className="text-xs text-gray-300">•</span>
                            <span className="text-xs text-[#6B7280]">{item.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
