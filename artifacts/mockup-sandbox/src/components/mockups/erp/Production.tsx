import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { 
  LayoutDashboard, Tractor, Factory, Box, ShoppingCart, 
  ShieldCheck, Truck, BadgeDollarSign, LineChart, Users,
  Settings, Database, Search, Bell, ChevronRight, Leaf,
  PlayCircle, AlertTriangle, Clock, CalendarDays, MoreHorizontal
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
        <nav className="space-y-1 px-2">
          {items.map((item) => (
            <a key={item.id} href="#" className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${active === item.id ? 'bg-[#4A7C59]/20 text-[#4A7C59]' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}>
              <item.icon className={`w-5 h-5 mr-3 ${active === item.id ? 'text-[#4A7C59]' : 'text-gray-400'}`} />
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

const TopNav = ({ title }: { title: string }) => (
  <div className="h-16 bg-white border-b border-[#E5E0D8] flex items-center justify-between px-8 shadow-sm">
    <div className="flex items-center text-sm">
      <span className="text-[#6B7280]">AvoTech ERP</span>
      <ChevronRight className="w-4 h-4 mx-2 text-[#6B7280]" />
      <span className="font-medium text-[#1A1A1A]">{title}</span>
    </div>
    <div className="flex items-center gap-6">
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
        <input type="text" placeholder="Search batches..." className="pl-9 pr-4 py-2 bg-[#F7F5F0] border-none rounded-md text-sm w-64 focus:ring-1 focus:ring-[#4A7C59] outline-none" />
      </div>
      <button className="relative text-[#6B7280] hover:text-[#1A1A1A]">
        <Bell className="w-5 h-5" />
      </button>
      <Avatar className="h-8 w-8">
        <AvatarFallback className="bg-[#4A7C59] text-white text-xs">KM</AvatarFallback>
      </Avatar>
    </div>
  </div>
);

export function Production() {
  const [activeTab, setActiveTab] = useState('queue');

  const batches = [
    { id: 'B-2901', product: 'Hass Export', farmer: 'Njoroge K.', weight: '1,200', yield: '88%', line: 'L1', operator: 'Kamau', time: '06:00', status: 'Processing' },
    { id: 'B-2902', product: 'Fuerte Local', farmer: 'Murang\'a Co-op', weight: '3,500', yield: '82%', line: 'L2', operator: 'Ochieng', time: '07:30', status: 'To Start' },
    { id: 'B-2903', product: 'Avo Oil Extract', farmer: 'Nakuru Highlands', weight: '5,000', yield: '65%', line: 'L3', operator: 'Wanjiku', time: '08:15', status: 'QC Hold' },
    { id: 'B-2899', product: 'Hass Export', farmer: 'Kisii Growers', weight: '2,100', yield: '90%', line: 'L1', operator: 'Kamau', time: '04:00', status: 'Completed' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Processing': return 'bg-[#2563EB]/10 text-[#2563EB]';
      case 'To Start': return 'bg-gray-100 text-gray-600';
      case 'QC Hold': return 'bg-[#DC2626]/10 text-[#DC2626]';
      case 'Completed': return 'bg-[#2D7A4F]/10 text-[#2D7A4F]';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-background">
      <Sidebar active="production" />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <TopNav title="Production Management" />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#1A1A1A]">Production</h1>
            <div className="flex gap-3">
              <Button variant="outline" className="border-[#E5E0D8] text-[#1A1A1A] bg-white"><CalendarDays className="w-4 h-4 mr-2" /> Schedule</Button>
              <Button className="bg-[#4A7C59] hover:bg-[#3d664a] text-white">Create Batch</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280] mb-1">Processed Today</p>
                    <h3 className="text-3xl font-bold text-[#1A1A1A]">4,250 <span className="text-sm font-normal text-[#6B7280]">kg</span></h3>
                  </div>
                </div>
                <div className="mt-4 w-full bg-[#E5E0D8] rounded-full h-1.5">
                  <div className="bg-[#4A7C59] h-1.5 rounded-full" style={{ width: '42%' }}></div>
                </div>
                <p className="text-xs text-[#6B7280] mt-2">42% of daily target (10,000 kg)</p>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280] mb-1">Average Yield</p>
                    <h3 className="text-3xl font-bold text-[#1A1A1A]">86.4<span className="text-xl">%</span></h3>
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm text-[#2D7A4F]">
                  <span className="font-medium">+1.2%</span>
                  <span className="text-[#6B7280] ml-1">vs yesterday</span>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280] mb-1">Rejection Rate</p>
                    <h3 className="text-3xl font-bold text-[#1A1A1A]">3.2<span className="text-xl">%</span></h3>
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm text-[#D97706]">
                  <span className="font-medium">-0.5%</span>
                  <span className="text-[#6B7280] ml-1">vs yesterday</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex space-x-1 border-b border-[#E5E0D8] mb-6">
            {['queue', 'active', 'completed', 'scheduling'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-[#4A7C59] text-[#4A7C59]' : 'border-transparent text-[#6B7280] hover:text-[#1A1A1A]'}`}
              >
                {tab === 'queue' ? 'Batch Queue' : tab === 'active' ? 'Active Batches' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'queue' && (
            <Card className="shadow-sm border-[#E5E0D8]">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F7F5F0] text-[#6B7280] font-medium border-b border-[#E5E0D8]">
                    <tr>
                      <th className="px-6 py-3">Batch ID</th>
                      <th className="px-6 py-3">Product</th>
                      <th className="px-6 py-3">Source</th>
                      <th className="px-6 py-3">Weight In (kg)</th>
                      <th className="px-6 py-3">Line/Operator</th>
                      <th className="px-6 py-3">Time</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8]">
                    {batches.map((batch) => (
                      <tr key={batch.id} className="hover:bg-gray-50/50 bg-white">
                        <td className="px-6 py-4 font-medium text-[#1A1A1A]">{batch.id}</td>
                        <td className="px-6 py-4 text-[#1A1A1A]">{batch.product}</td>
                        <td className="px-6 py-4 text-[#6B7280]">{batch.farmer}</td>
                        <td className="px-6 py-4 text-[#1A1A1A]">{batch.weight}</td>
                        <td className="px-6 py-4 text-[#6B7280]">{batch.line} / {batch.operator}</td>
                        <td className="px-6 py-4 text-[#6B7280]">{batch.time}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(batch.status)}`}>
                            {batch.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                           {batch.status === 'To Start' && (
                              <Button variant="ghost" size="sm" className="h-8 text-[#4A7C59] hover:bg-[#4A7C59]/10 hover:text-[#4A7C59]">
                                <PlayCircle className="w-4 h-4 mr-1" /> Start
                              </Button>
                           )}
                           {batch.status === 'Processing' && (
                              <Button variant="ghost" size="sm" className="h-8 text-[#DC2626] hover:bg-[#DC2626]/10 hover:text-[#DC2626]">
                                <AlertTriangle className="w-4 h-4 mr-1" /> Flag QC
                              </Button>
                           )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {activeTab !== 'queue' && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Factory className="w-16 h-16 text-[#E5E0D8] mb-4" />
              <h3 className="text-lg font-medium text-[#1A1A1A]">Section under construction</h3>
              <p className="text-[#6B7280] mt-1 max-w-sm">Detailed views for active batches and schedules are currently being designed.</p>
              <Button variant="outline" className="mt-4 border-[#E5E0D8]" onClick={() => setActiveTab('queue')}>
                Go back to Queue
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
