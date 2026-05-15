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
  Filter, Plus, MoreHorizontal, MessageSquare, Check, X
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
        <input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 bg-[#F7F5F0] border-none rounded-md text-sm w-64 focus:ring-1 focus:ring-[#4A7C59] outline-none" />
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

export function Procurement() {
  const [activeTab, setActiveTab] = useState('requirements');
  const [showModal, setShowModal] = useState(false);

  const requirements = [
    { id: 'REQ-1042', product: 'Hass Avocado', qty: '4,500', rate: '85', date: 'Oct 26, 2023', status: 'Broadcast' },
    { id: 'REQ-1043', product: 'Fuerte Avocado', qty: '2,000', rate: '65', date: 'Oct 28, 2023', status: 'Responses Received' },
    { id: 'REQ-1044', product: 'Hass Avocado (Grade A)', qty: '10,000', rate: '90', date: 'Nov 02, 2023', status: 'Draft' },
    { id: 'REQ-1041', product: 'Avocado Oil Grade', qty: '8,000', rate: '40', date: 'Oct 24, 2023', status: 'Confirmed' },
    { id: 'REQ-1040', product: 'Hass Avocado', qty: '3,500', rate: '85', date: 'Oct 22, 2023', status: 'Confirmed' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Confirmed': return 'bg-[#2D7A4F]/10 text-[#2D7A4F]';
      case 'Responses Received': return 'bg-[#D97706]/10 text-[#D97706]';
      case 'Broadcast': return 'bg-[#2563EB]/10 text-[#2563EB]';
      case 'Draft': return 'bg-gray-100 text-gray-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-background">
      <Sidebar active="procurement" />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <TopNav title="Procurement & Farmer Management" />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#1A1A1A]">Procurement</h1>
            <Button onClick={() => setShowModal(true)} className="bg-[#4A7C59] hover:bg-[#3d664a] text-white">
              <Plus className="w-4 h-4 mr-2" /> Create Requirement
            </Button>
          </div>

          <div className="flex space-x-1 border-b border-[#E5E0D8] mb-6">
            {['requirements', 'broadcast', 'responses', 'orders'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-[#4A7C59] text-[#4A7C59]' : 'border-transparent text-[#6B7280] hover:text-[#1A1A1A]'}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'requirements' && (
            <Card className="shadow-sm border-[#E5E0D8]">
              <div className="p-4 border-b border-[#E5E0D8] flex items-center justify-between bg-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                    <Input placeholder="Search requirements..." className="pl-9 h-9 text-sm w-64 border-[#E5E0D8]" />
                  </div>
                  <Button variant="outline" size="sm" className="h-9 border-[#E5E0D8] text-[#6B7280]">
                    <Filter className="w-4 h-4 mr-2" /> Filter
                  </Button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F7F5F0] text-[#6B7280] font-medium border-b border-[#E5E0D8]">
                    <tr>
                      <th className="px-6 py-3">Req ID</th>
                      <th className="px-6 py-3">Product Type</th>
                      <th className="px-6 py-3">Quantity (kg)</th>
                      <th className="px-6 py-3">Expected Rate (KES/kg)</th>
                      <th className="px-6 py-3">Target Date</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8]">
                    {requirements.map((req) => (
                      <tr key={req.id} className="hover:bg-gray-50/50 bg-white">
                        <td className="px-6 py-4 font-medium text-[#1A1A1A]">{req.id}</td>
                        <td className="px-6 py-4 text-[#1A1A1A]">{req.product}</td>
                        <td className="px-6 py-4 text-[#1A1A1A]">{req.qty}</td>
                        <td className="px-6 py-4 text-[#1A1A1A]">{req.rate}</td>
                        <td className="px-6 py-4 text-[#6B7280]">{req.date}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(req.status)}`}>
                            {req.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280]">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {activeTab !== 'requirements' && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Tractor className="w-16 h-16 text-[#E5E0D8] mb-4" />
              <h3 className="text-lg font-medium text-[#1A1A1A]">Select a requirement</h3>
              <p className="text-[#6B7280] mt-1 max-w-sm">Detailed views for broadcasts and responses are linked to specific requirement batches.</p>
              <Button variant="outline" className="mt-4 border-[#E5E0D8]" onClick={() => setActiveTab('requirements')}>
                Go back to Requirements
              </Button>
            </div>
          )}
        </main>

        {/* Modal Overlay */}
        {showModal && (
          <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg shadow-xl border-none">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle>Create Requirement</CardTitle>
                  <CardDescription>Broadcast a new procurement need to farmers.</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setShowModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#1A1A1A]">Product Type</label>
                    <select className="w-full h-10 px-3 rounded-md border border-[#E5E0D8] text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#4A7C59]">
                      <option>Hass Avocado</option>
                      <option>Fuerte Avocado</option>
                      <option>Oil Grade</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#1A1A1A]">Quantity (kg)</label>
                    <Input type="number" placeholder="e.g. 5000" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#1A1A1A]">Target Rate (KES/kg)</label>
                    <Input type="number" placeholder="e.g. 85" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#1A1A1A]">Expected Delivery</label>
                    <Input type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1A1A1A]">Farmer Groups to Broadcast</label>
                  <select className="w-full h-10 px-3 rounded-md border border-[#E5E0D8] text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#4A7C59]">
                    <option>Murang'a Co-op (142 farmers)</option>
                    <option>Kisii Premium Growers (85 farmers)</option>
                    <option>Nakuru Highlands (210 farmers)</option>
                  </select>
                </div>
                <div className="pt-4 flex justify-end gap-3 border-t border-[#E5E0D8] mt-6">
                  <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
                  <Button className="bg-[#4A7C59] text-white hover:bg-[#3d664a]">Create & Broadcast</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
