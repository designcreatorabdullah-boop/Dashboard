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

const data = [
  { label: 'Mon', value: 4500 },
  { label: 'Tue', value: 6200 },
  { label: 'Wed', value: 5800 },
  { label: 'Thu', value: 7100 },
  { label: 'Fri', value: 8400 },
  { label: 'Sat', value: 6900 },
  { label: 'Today', value: 12450 },
];

const W = 560, H = 220, PL = 52, PR = 16, PT = 16, PB = 36;
const chartW = W - PL - PR;
const chartH = H - PT - PB;
const maxVal = 15000;
const yTicks = [0, 3000, 6000, 9000, 12000, 15000];

function xPos(i: number) { return PL + (i / (data.length - 1)) * chartW; }
function yPos(v: number) { return PT + chartH - (v / maxVal) * chartH; }

function smoothPath(pts: [number, number][], close = false) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  if (close) {
    d += ` L ${pts[pts.length - 1][0]} ${PT + chartH} L ${pts[0][0]} ${PT + chartH} Z`;
  }
  return d;
}

function ThroughputChart() {
  const [hovered, setHovered] = React.useState<number | null>(null);
  const pts: [number, number][] = data.map((d, i) => [xPos(i), yPos(d.value)]);
  const linePath = smoothPath(pts);
  const areaPath = smoothPath(pts, true);

  return (
    <div className="mt-2 w-full overflow-hidden">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} className="overflow-visible">
        <defs>
          <linearGradient id="throughput-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A7C59" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4A7C59" stopOpacity="0" />
          </linearGradient>
          <filter id="dot-shadow">
            <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#4A7C59" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Grid lines + Y-axis labels */}
        {yTicks.map(tick => {
          const y = yPos(tick);
          return (
            <g key={tick}>
              <line x1={PL} y1={y} x2={W - PR} y2={y}
                stroke="#E5E0D8" strokeWidth="1" strokeDasharray={tick === 0 ? '0' : '4 3'} />
              <text x={PL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#9CA3AF">
                {tick === 0 ? '0' : `${tick / 1000}k`}
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaPath} fill="url(#throughput-grad)" />

        {/* Line */}
        <path d={linePath} fill="none" stroke="#4A7C59" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" />

        {/* Dots + hover targets */}
        {data.map((d, i) => {
          const x = xPos(i);
          const y = yPos(d.value);
          const isHov = hovered === i;
          return (
            <g key={i}>
              {/* Invisible large hit area */}
              <rect
                x={x - 20} y={PT} width={40} height={chartH + PB}
                fill="transparent"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'default' }}
              />
              {/* Vertical hover line */}
              {isHov && (
                <line x1={x} y1={PT} x2={x} y2={PT + chartH}
                  stroke="#4A7C59" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
              )}
              {/* Dot */}
              <circle cx={x} cy={y} r={isHov ? 6 : 4}
                fill={isHov ? '#4A7C59' : '#fff'}
                stroke="#4A7C59" strokeWidth="2.5"
                filter={isHov ? 'url(#dot-shadow)' : undefined}
                style={{ transition: 'r 0.15s, fill 0.15s' }}
              />
              {/* Tooltip */}
              {isHov && (
                <g>
                  <rect x={x - 36} y={y - 34} width={72} height={22} rx={4}
                    fill="#1A1A1A" opacity="0.9" />
                  <text x={x} y={y - 18} textAnchor="middle" fontSize="11"
                    fill="#fff" fontWeight="600">
                    {d.value.toLocaleString()} kg
                  </text>
                </g>
              )}
              {/* X-axis label */}
              <text x={x} y={H - 6} textAnchor="middle" fontSize="10"
                fill={i === data.length - 1 ? '#4A7C59' : '#9CA3AF'}
                fontWeight={i === data.length - 1 ? '600' : '400'}>
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-1 px-1">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 bg-[#4A7C59] rounded" />
          <span className="text-xs text-[#6B7280]">Production (kg)</span>
        </div>
        <div className="ml-auto text-xs text-[#4A7C59] font-semibold">
          Peak: 12,450 kg today
        </div>
      </div>
    </div>
  );
}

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
                  <ThroughputChart />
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
