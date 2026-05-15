import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Leaf, Lock, Mail, ChevronRight } from 'lucide-react';
import './_group.css';

export function Login() {
  const [role, setRole] = useState('Admin');
  const roles = ['Admin', 'Procurement', 'Production', 'Logistics'];

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col md:flex-row font-sans">
      {/* Left side - Branding */}
      <div className="hidden md:flex w-1/2 bg-[#1C2B1F] p-12 flex-col justify-between relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-lg bg-[#4A7C59] flex items-center justify-center">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-3xl text-[#F7F5F0] tracking-tight">AvoTech ERP</span>
          </div>
          <h1 className="text-5xl font-medium text-white leading-tight mt-12 max-w-lg">
            The operations backbone of East African agriculture.
          </h1>
          <p className="text-[#A3A8A4] text-xl mt-6 max-w-md">
            Seamlessly track procurement, production batches, and cold-chain logistics from farm to factory.
          </p>
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-4 mt-8">
            {[
              { label: 'Farmers onboarded', value: '2,841' },
              { label: 'Batches this month', value: '1,204' },
              { label: 'Avg. yield rate', value: '86.4%' },
            ].map(stat => (
              <div key={stat.label} className="flex-1 bg-white/5 rounded-lg p-4">
                <div className="text-white font-semibold text-xl">{stat.value}</div>
                <div className="text-[#6B7280] text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="text-[#6B7280] text-sm pt-2">
            &copy; {new Date().getFullYear()} AvoTech Manufacturing Ltd. Nairobi, Kenya.
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-24 py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="md:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-[#4A7C59] flex items-center justify-center">
              <Leaf className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-2xl text-[#1C2B1F] tracking-tight">AvoTech ERP</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-[#1A1A1A] tracking-tight">Sign in</h2>
            <p className="text-[#6B7280] mt-2 text-sm">Enter your credentials to access the operations panel.</p>
          </div>

          <form className="space-y-5" onSubmit={e => e.preventDefault()}>
            <div className="space-y-2">
              <Label>Sign in as</Label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={
                      [
                        'py-2 px-3 text-sm font-medium rounded-md border transition-colors',
                        role === r
                          ? 'bg-[#4A7C59] text-white border-[#4A7C59]'
                          : 'bg-white text-[#1A1A1A] border-[#E5E0D8] hover:bg-gray-50',
                      ].join(' ')
                    }
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@avotech.co.ke"
                  className="pl-9 bg-white border-[#E5E0D8] focus-visible:ring-[#4A7C59]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-[#4A7C59] hover:underline font-medium">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-9 bg-white border-[#E5E0D8] focus-visible:ring-[#4A7C59]"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <input
                type="checkbox"
                id="remember"
                className="rounded border-[#E5E0D8] text-[#4A7C59] focus:ring-[#4A7C59]"
              />
              <Label htmlFor="remember" className="text-sm font-normal text-[#6B7280]">
                Remember this device
              </Label>
            </div>

            <Button className="w-full bg-[#4A7C59] hover:bg-[#3d664a] text-white mt-4 py-6 text-base group">
              Access System
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#E5E0D8] text-center text-xs text-[#6B7280]">
            System v2.4.1 — Production Environment &nbsp;|&nbsp; AvoTech Kenya Ltd.
          </div>
        </div>
      </div>
    </div>
  );
}
