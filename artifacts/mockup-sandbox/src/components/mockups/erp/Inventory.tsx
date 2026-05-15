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
  Filter, ThermometerSnowflake, AlertTriangle, ArrowDownUp,
  Plus, MoreHorizontal, Download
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
        <input type="text" placeholder="Search inventory..." className="pl-9 pr-4 py-2 bg-[#F7F5F0] border-none rounded-md text-sm w-64 focus:ring-1 focus:ring-[#4A7C59] outline-none" />
      </div>
      <button className="relative text-[#6B7280] hover:text-[#1A1A1A]">
        <Bell className="w-5 h-5" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C1440E] text-white text-[10px] font-bold rounded-full flex items-center justify-center">1</span>
      </button>
      <Avatar className="h-8 w-8">
        <AvatarFallback className="bg-[#4A7C59] text-white text-xs">KM</AvatarFallback>
      </Avatar>
    </div>
  </div>
);

export function Inventory() {
  const inventory = [
    { sku: 'AVO-HS-EX-01', name: 'Hass Avocado', grade: 'Export A', qty: '4,500', location: 'Cold Store A', temp: '4.2°C', expiry: 'Nov 12, 2023', status: 'In Stock' },
    { sku: 'AVO-FU-LC-02', name: 'Fuerte Avocado', grade: 'Local B', qty: '1,200', location: 'Cold Store B', temp: '5.1°C', expiry: 'Nov 05, 2023', status: 'Low Stock' },
    { sku: 'OIL-EX-001', name: 'Refined Avo Oil', grade: 'Premium', qty: '850', location: 'Dry Store 1', temp: '-', expiry: 'Oct 20, 2024', status: 'In Stock' },
    { sku: 'PKG-BX-M', name: 'Export Boxes (M)', grade: '-', qty: '450', location: 'Packaging Store', temp: '-', expiry: '-', status: 'Critical' },
    { sku: 'AVO-HS-RJ-03', name: 'Hass Avocado', grade: 'Reject', qty: '800', location: 'Holding Area', temp: '18.5°C', expiry: 'Oct 28, 2023', status: 'Quarantine' },
    { sku: 'AVO-HS-EX-02', name: 'Hass Avocado', grade: 'Export A', qty: '2,100', location: 'Cold Store A', temp: '4.1°C', expiry: 'Nov 14, 2023', status: 'Reserved' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'In Stock': return 'bg-[#2D7A4F]/10 text-[#2D7A4F]';
      case 'Low Stock': return 'bg-[#D97706]/10 text-[#D97706]';
      case 'Critical': return 'bg-[#DC2626]/10 text-[#DC2626]';
      case 'Reserved': return 'bg-[#2563EB]/10 text-[#2563EB]';
      case 'Quarantine': return 'bg-[#6B7280]/10 text-[#6B7280]';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-background">
      <Sidebar active="inventory" />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <TopNav title="Warehouse & Inventory" />
        
        <main className="flex-1 overflow-y-auto p-8">
          {/* Temperature Alert Banner */}
          <div className="mb-6 bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#DC2626] mt-0.5" />
            <div>
              <h4 className="font-semibold text-[#DC2626] text-sm">Temperature Threshold Warning</h4>
              <p className="text-sm text-[#DC2626]/80 mt-1">Cold Store A zone 2 is currently reading 4.8°C (Threshold: 4.5°C). Maintenance team has been notified.</p>
            </div>
            <Button variant="ghost" size="sm" className="ml-auto text-[#DC2626] hover:bg-[#DC2626]/20">Dismiss</Button>
          </div>

          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#1A1A1A]">Inventory Overview</h1>
            <div className="flex gap-3">
              <Button variant="outline" className="border-[#E5E0D8] text-[#1A1A1A] bg-white"><ArrowDownUp className="w-4 h-4 mr-2" /> Record Movement</Button>
              <Button className="bg-[#4A7C59] hover:bg-[#3d664a] text-white"><Download className="w-4 h-4 mr-2" /> Export Inventory</Button>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">Total Active SKUs</p>
                <h3 className="text-3xl font-bold text-[#1A1A1A]">142</h3>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">Total Stock Value</p>
                <h3 className="text-3xl font-bold text-[#1A1A1A]">18.4<span className="text-xl font-normal text-[#6B7280] ml-1">M KES</span></h3>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">Expiring &lt; 7 Days</p>
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-bold text-[#D97706]">3</h3>
                  <span className="text-sm text-[#D97706] bg-[#D97706]/10 px-2 py-0.5 rounded font-medium">Review Needed</span>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">Items in Quarantine</p>
                <h3 className="text-3xl font-bold text-[#1A1A1A]">12</h3>
              </CardContent>
            </Card>
          </div>

          {/* Warehouse Capacity */}
          <Card className="shadow-sm border-[#E5E0D8] mb-6">
            <CardHeader className="pb-3 border-b border-[#E5E0D8]">
              <CardTitle className="text-base text-[#1A1A1A]">Warehouse Capacity Utilization</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-[#1A1A1A]">Cold Store A</span>
                    <span className="text-[#6B7280]">82%</span>
                  </div>
                  <div className="w-full bg-[#E5E0D8] rounded-full h-2.5">
                    <div className="bg-[#D97706] h-2.5 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                  <p className="text-xs text-[#6B7280] mt-2">1,240 kg available</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-[#1A1A1A]">Cold Store B</span>
                    <span className="text-[#6B7280]">45%</span>
                  </div>
                  <div className="w-full bg-[#E5E0D8] rounded-full h-2.5">
                    <div className="bg-[#4A7C59] h-2.5 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                  <p className="text-xs text-[#6B7280] mt-2">4,800 kg available</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-[#1A1A1A]">Dry Warehouse</span>
                    <span className="text-[#6B7280]">60%</span>
                  </div>
                  <div className="w-full bg-[#E5E0D8] rounded-full h-2.5">
                    <div className="bg-[#4A7C59] h-2.5 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                  <p className="text-xs text-[#6B7280] mt-2">Oil & Byproducts</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-[#1A1A1A]">Packaging Store</span>
                    <span className="text-[#6B7280]">92%</span>
                  </div>
                  <div className="w-full bg-[#E5E0D8] rounded-full h-2.5">
                    <div className="bg-[#DC2626] h-2.5 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <p className="text-xs text-[#DC2626] font-medium mt-2">Reorder required</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stock Table */}
          <Card className="shadow-sm border-[#E5E0D8]">
            <div className="p-4 border-b border-[#E5E0D8] flex items-center justify-between bg-white rounded-t-lg">
              <div className="flex gap-3">
                <select className="h-9 px-3 rounded-md border border-[#E5E0D8] text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#4A7C59]">
                  <option>All Zones</option>
                  <option>Cold Store A</option>
                  <option>Cold Store B</option>
                  <option>Dry Store</option>
                </select>
                <select className="h-9 px-3 rounded-md border border-[#E5E0D8] text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#4A7C59]">
                  <option>All Statuses</option>
                  <option>In Stock</option>
                  <option>Low Stock</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F5F0] text-[#6B7280] font-medium border-b border-[#E5E0D8]">
                  <tr>
                    <th className="px-6 py-3">SKU</th>
                    <th className="px-6 py-3">Product & Grade</th>
                    <th className="px-6 py-3">Quantity</th>
                    <th className="px-6 py-3">Location</th>
                    <th className="px-6 py-3">Temp</th>
                    <th className="px-6 py-3">Expiry</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8]">
                  {inventory.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 bg-white">
                      <td className="px-6 py-4 font-medium text-[#1A1A1A]">{item.sku}</td>
                      <td className="px-6 py-4">
                        <p className="text-[#1A1A1A] font-medium">{item.name}</p>
                        <p className="text-xs text-[#6B7280]">{item.grade}</p>
                      </td>
                      <td className="px-6 py-4 text-[#1A1A1A]">{item.qty} {item.name.includes('Box') ? 'units' : 'kg'}</td>
                      <td className="px-6 py-4 text-[#6B7280]">{item.location}</td>
                      <td className="px-6 py-4">
                        {item.temp !== '-' ? (
                           <div className="flex items-center gap-1">
                             <ThermometerSnowflake className={`w-4 h-4 ${parseFloat(item.temp) > 4.5 ? 'text-[#DC2626]' : 'text-[#2563EB]'}`} />
                             <span className={parseFloat(item.temp) > 4.5 ? 'text-[#DC2626] font-medium' : 'text-[#1A1A1A]'}>{item.temp}</span>
                           </div>
                        ) : <span className="text-[#6B7280]">-</span>}
                      </td>
                      <td className="px-6 py-4 text-[#6B7280]">{item.expiry}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                          {item.status}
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
        </main>
      </div>
    </div>
  );
}
