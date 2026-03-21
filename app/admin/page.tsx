"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldAlert, Users, Activity, Settings, LayoutTemplate } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchSession() {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        
        if (!data.user) {
          router.push('/api/auth/login');
          return;
        }
        
        if (!data.user.email?.endsWith('@ketivee.com')) {
          setUser({ ...data.user, unauthorized: true });
        } else {
          setUser(data.user);
        }
      } catch (err) {
        console.error('Failed to get session:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchSession();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-500/20 border-t-emerald-500 animate-spin"></div>
      </div>
    );
  }

  if (user?.unauthorized) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 bg-black">
        <div className="bg-white/5 border border-red-500/30 p-10 rounded-3xl text-center max-w-sm backdrop-blur-xl">
          <ShieldAlert className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-white">Access Denied</h2>
          <p className="text-zinc-400 mb-8 text-sm">This dashboard is restricted to Ketivee Management personnel.</p>
          <Link href="/" className="bg-white/10 text-white px-8 py-3 rounded-xl font-bold w-full hover:bg-white/20 transition-colors inline-block">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-gray-300 pt-32 pb-12 px-6 lg:px-8">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-emerald-500/5 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6 border-b border-white/10 pb-8">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <ShieldAlert className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Management Console</h1>
              <p className="text-emerald-400 font-mono text-sm mt-1">Authorized access level: Root</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-medium text-white">System Online</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Stats Cards */}
          {[
            { label: 'Active Sessions', value: '1,024', icon: Activity, color: 'text-blue-400', bg: 'bg-blue-500/10' },
            { label: 'Total Users', value: '8,439', icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10' },
            { label: 'Server Load', value: '42%', icon: Settings, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
            { label: 'Pending Updates', value: '12', icon: LayoutTemplate, color: 'text-amber-400', bg: 'bg-amber-500/10' }
          ].map((stat, i) => (
            <div key={i} className="bg-black/40 border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="text-zinc-400 text-sm font-medium">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                  <stat.icon size={18} />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white font-mono">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">System Alerts & Notices</h3>
            <div className="space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-4 text-amber-200">
                <ShieldAlert className="shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-bold mb-1">Database Shard Under Heavy Load</h4>
                  <p className="text-sm opacity-80">Primary node zpr-db-main-01 is reporting 85% utilization over the past 4 hours. Recommend spinning up standby replicas.</p>
                </div>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex gap-4 text-emerald-200">
                <Activity className="shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-bold mb-1">Deploy Successful</h4>
                  <p className="text-sm opacity-80">ZepraEngine core successfully deployed to global edge network with 0 downtime.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-left text-sm flex items-center gap-3">
                <Users size={16} /> Manage Users
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-left text-sm flex items-center gap-3">
                <Settings size={16} /> Global Site Settings
              </button>
              <button className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-transparent hover:border-red-500/30 font-semibold py-3 px-4 rounded-xl transition-colors text-left text-sm flex items-center gap-3 mt-8">
                <ShieldAlert size={16} /> Force Reboot Engine
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
