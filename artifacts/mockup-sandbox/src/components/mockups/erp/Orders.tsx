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
  Filter, MoreHorizontal, Package, ArrowRight, X, Calendar, MapPin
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
        <input type="text" placeholder="Search orders..." className="pl-9 pr-4 py-2 bg-[#F7F5F0] border-none rounded-md text-sm w-64 focus:ring-1 focus:ring-[#4A7C59] outline-none" />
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

export function Orders() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const orders = [
    { id: 'ORD-9901', customer: 'FreshMart EU BV', product: 'Hass Avocado', qty: '12,500', grade: 'Export A', date: 'Oct 30, 2023', status: 'Packed', priority: 'High' },
    { id: 'ORD-9902', customer: 'Nairobi Grocers Ltd', product: 'Fuerte Avocado', qty: '2,000', grade: 'Local B', date: 'Oct 25, 2023', status: 'Dispatched', priority: 'Normal' },
    { id: 'ORD-9903', customer: 'Global Organics Group', product: 'Refined Avo Oil', qty: '800', grade: 'Premium', date: 'Nov 05, 2023', status: 'Confirmed', priority: 'Normal' },
    { id: 'ORD-9899', customer: 'EuroFresh Imports', product: 'Hass Avocado', qty: '18,000', grade: 'Export A', date: 'Oct 22, 2023', status: 'Delivered', priority: 'Normal' },
    { id: 'ORD-9904', customer: 'Local Supermarkets', product: 'Hass Avocado', qty: '1,500', grade: 'Local A', date: 'Oct 26, 2023', status: 'Picking', priority: 'Normal' },
    { id: 'ORD-9905', customer: 'Beauty Brands Inc', product: 'Refined Avo Oil', qty: '400', grade: 'Premium', date: 'Nov 12, 2023', status: 'New', priority: 'Low' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'New': return 'bg-gray-100 text-gray-600';
      case 'Confirmed': return 'bg-[#2563EB]/10 text-[#2563EB]';
      case 'Picking': return 'bg-[#D97706]/10 text-[#D97706]';
      case 'Packed': return 'bg-[#E07B39]/10 text-[#E07B39]';
      case 'Dispatched': return 'bg-[#C1440E]/10 text-[#C1440E]';
      case 'Delivered': return 'bg-[#2D7A4F]/10 text-[#2D7A4F]';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-background">
      <Sidebar active="orders" />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <TopNav title="Sales & Order Fulfillment" />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#1A1A1A]">Orders</h1>
            <div className="flex gap-3">
              <Button variant="outline" className="border-[#E5E0D8] text-[#1A1A1A] bg-white">Export CSV</Button>
              <Button className="bg-[#4A7C59] hover:bg-[#3d664a] text-white">Create Order</Button>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">New Orders</p>
                <h3 className="text-3xl font-bold text-[#1A1A1A]">8</h3>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">Pending Fulfillment</p>
                <h3 className="text-3xl font-bold text-[#1A1A1A]">24</h3>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">Dispatched Today</p>
                <h3 className="text-3xl font-bold text-[#1A1A1A]">4</h3>
              </CardContent>
            </Card>
            <Card className="shadow-sm border-[#E5E0D8]">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-[#6B7280] mb-1">Delivered Today</p>
                <h3 className="text-3xl font-bold text-[#1A1A1A]">2</h3>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-sm border-[#E5E0D8]">
            <div className="p-4 border-b border-[#E5E0D8] flex items-center justify-between bg-white rounded-t-lg">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                  <Input placeholder="Search order ID or customer..." className="pl-9 h-9 text-sm w-64 border-[#E5E0D8]" />
                </div>
                <select className="h-9 px-3 rounded-md border border-[#E5E0D8] text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#4A7C59]">
                  <option>All Statuses</option>
                  <option>New</option>
                  <option>Picking</option>
                  <option>Packed</option>
                  <option>Dispatched</option>
                </select>
                <Button variant="outline" size="sm" className="h-9 border-[#E5E0D8] text-[#6B7280]">
                  <Filter className="w-4 h-4 mr-2" /> More Filters
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F5F0] text-[#6B7280] font-medium border-b border-[#E5E0D8]">
                  <tr>
                    <th className="px-6 py-3">Order ID</th>
                    <th className="px-6 py-3">Customer</th>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3">Quantity</th>
                    <th className="px-6 py-3">Delivery Date</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8]">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/50 bg-white cursor-pointer" onClick={() => setSelectedOrder(order)}>
                      <td className="px-6 py-4">
                        <span className="font-medium text-[#1A1A1A]">{order.id}</span>
                        {order.priority === 'High' && <Badge variant="destructive" className="ml-2 text-[10px] h-4 px-1 pb-0.5">High</Badge>}
                      </td>
                      <td className="px-6 py-4 font-medium text-[#1A1A1A]">{order.customer}</td>
                      <td className="px-6 py-4">
                        <p className="text-[#1A1A1A]">{order.product}</p>
                        <p className="text-xs text-[#6B7280]">{order.grade}</p>
                      </td>
                      <td className="px-6 py-4 text-[#1A1A1A]">{order.qty} {order.product.includes('Oil') ? 'L' : 'kg'}</td>
                      <td className="px-6 py-4 text-[#6B7280]">{order.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280]" onClick={(e) => { e.stopPropagation(); setSelectedOrder(order); }}>
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </main>

        {/* Order Details Drawer */}
        <div className={`fixed inset-y-0 right-0 w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-[#E5E0D8] z-40 flex flex-col ${selectedOrder ? 'translate-x-0' : 'translate-x-full'}`}>
          {selectedOrder && (
            <>
              <div className="h-16 flex items-center justify-between px-6 border-b border-[#E5E0D8] bg-[#F7F5F0]">
                <h3 className="font-bold text-[#1A1A1A] text-lg">{selectedOrder.id}</h3>
                <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(null)}>
                  <X className="w-5 h-5 text-[#6B7280]" />
                </Button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block mb-4 ${getStatusColor(selectedOrder.status)}`}>
                    {selectedOrder.status}
                  </span>
                  
                  {/* Fulfillment Workflow buttons */}
                  <div className="flex gap-2">
                    {selectedOrder.status === 'Confirmed' && (
                      <Button className="w-full bg-[#4A7C59] hover:bg-[#3d664a] text-white">Start Picking</Button>
                    )}
                    {selectedOrder.status === 'Picking' && (
                      <Button className="w-full bg-[#E07B39] hover:bg-[#c2672e] text-white">Mark Packed</Button>
                    )}
                    {selectedOrder.status === 'Packed' && (
                      <Button className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white">Dispatch Order</Button>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">Customer</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedOrder.customer}</p>
                    <div className="flex items-center mt-1 text-sm text-[#6B7280]">
                      <MapPin className="w-4 h-4 mr-1" />
                      {selectedOrder.customer.includes('EU') ? 'Rotterdam Port, NL' : 'Nairobi, KE'}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#6B7280]">Delivery Target</p>
                    <div className="flex items-center mt-1 text-[#1A1A1A]">
                      <Calendar className="w-4 h-4 mr-2 text-[#6B7280]" />
                      {selectedOrder.date}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#E5E0D8] pt-6">
                  <h4 className="font-semibold text-[#1A1A1A] mb-3">Line Items</h4>
                  <div className="bg-[#F7F5F0] rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-[#1A1A1A]">{selectedOrder.product}</p>
                        <p className="text-xs text-[#6B7280]">{selectedOrder.grade}</p>
                      </div>
                      <span className="font-medium text-[#1A1A1A]">{selectedOrder.qty}</span>
                    </div>
                    {selectedOrder.status === 'Packed' && (
                       <div className="mt-3 text-xs bg-white p-2 rounded border border-[#E5E0D8]">
                         <span className="text-[#6B7280]">Assigned Batches:</span>
                         <span className="block mt-1 font-mono text-[#1A1A1A]">B-2899, B-2891</span>
                       </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-[#E5E0D8] pt-6">
                  <h4 className="font-semibold text-[#1A1A1A] mb-3">Documents</h4>
                  <div className="space-y-2">
                    <button className="w-full flex items-center justify-between p-2 rounded hover:bg-gray-50 border border-[#E5E0D8] text-sm text-[#1A1A1A]">
                      <span className="flex items-center"><Package className="w-4 h-4 mr-2 text-[#6B7280]" /> Packing List</span>
                      <ArrowRight className="w-4 h-4 text-[#6B7280]" />
                    </button>
                    <button className="w-full flex items-center justify-between p-2 rounded hover:bg-gray-50 border border-[#E5E0D8] text-sm text-[#1A1A1A]">
                      <span className="flex items-center"><BadgeDollarSign className="w-4 h-4 mr-2 text-[#6B7280]" /> Proforma Invoice</span>
                      <ArrowRight className="w-4 h-4 text-[#6B7280]" />
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        
        {/* Backdrop */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/20 z-30 transition-opacity" onClick={() => setSelectedOrder(null)}></div>
        )}
      </div>
    </div>
  );
}
