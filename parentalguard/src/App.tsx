/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Shield, 
  LayoutDashboard, 
  MessageSquare, 
  Phone, 
  MapPin, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  Lock,
  Eye,
  Smartphone,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownLeft,
  PhoneMissed,
  Camera,
  Mic,
  Keyboard,
  Image as ImageIcon,
  Video,
  Zap,
  Play,
  Square,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn } from './lib/utils';
import { MOCK_MESSAGES, MOCK_CALLS, MOCK_LOCATIONS, MOCK_APP_USAGE, MOCK_KEYLOGS, MOCK_MEDIA } from './constants';

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick
}: { 
  icon: any, 
  label: string, 
  active?: boolean, 
  onClick: () => void
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center justify-between w-full px-4 py-3 rounded-lg transition-all duration-200 group",
      active 
        ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/20" 
        : "text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200"
    )}
  >
    <div className="flex items-center gap-3">
      <Icon size={20} className={cn("transition-transform group-hover:scale-110", active && "text-brand-primary")} />
      <span className="font-medium text-sm">{label}</span>
    </div>
  </button>
);

const Card = ({ children, className, title, subtitle }: { children: React.ReactNode, className?: string, title?: string, subtitle?: string }) => (
  <div className={cn("bg-card-dark border border-border-dark rounded-xl p-6 overflow-hidden relative", className)}>
    {(title || subtitle) && (
      <div className="mb-6 flex justify-between items-start">
        <div>
          {title && <h3 className="text-lg font-semibold text-neutral-100">{title}</h3>}
          {subtitle && <p className="text-sm text-neutral-500 mt-1">{subtitle}</p>}
        </div>
      </div>
    )}
    {children}
  </div>
);

// --- Views ---

const LandingPage = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="min-h-screen bg-bg-dark text-neutral-200">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-border-dark bg-bg-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="text-brand-primary" size={28} />
            <span className="text-xl font-bold tracking-tight text-white">ParentalGuard</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
            <a href="#features" className="hover:text-brand-primary transition-colors">Features</a>
          </div>
          <button 
            onClick={onLogin}
            className="bg-brand-primary hover:bg-brand-primary/90 text-bg-dark px-6 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105"
          >
            Start Free Demo
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6 border border-brand-primary/20">
              100% Free Parental Control
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
              Know More. <br />
              <span className="text-brand-primary">Worry Less.</span>
            </h1>
            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Monitor calls, messages, GPS location, and social media activity. Keep your children safe in the digital world with ParentalGuard - now completely free for everyone.
            </p>
            <button 
              onClick={onLogin}
              className="bg-brand-primary text-bg-dark px-10 py-4 rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
            >
              Get Started for Free
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 bg-neutral-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Powerful Monitoring Features</h2>
            <p className="text-neutral-500">Everything you need to ensure your child's digital safety, at no cost.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: MessageSquare, title: "Message Tracking", desc: "Read all incoming and outgoing text messages and social media chats." },
              { icon: Phone, title: "Call Monitoring", desc: "View call history, including timestamps, duration, and contact info." },
              { icon: MapPin, title: "GPS Location", desc: "Track real-time location and view location history on a map." },
              { icon: Camera, title: "Remote Control", desc: "Access camera and microphone remotely to ensure safety." },
              { icon: Keyboard, title: "Keylogger", desc: "Monitor all keystrokes to prevent harmful interactions." },
              { icon: Lock, title: "Web Filtering", desc: "Block harmful websites and monitor browser history." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-card-dark border border-border-dark hover:border-brand-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-6">
                  <feature.icon className="text-brand-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border-dark text-center">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Shield className="text-brand-primary" size={24} />
            <span className="text-lg font-bold text-white">ParentalGuard</span>
          </div>
          <p className="text-neutral-500 text-sm">© 2026 ParentalGuard. All rights reserved. For parental control purposes only.</p>
        </div>
      </footer>
    </div>
  );
};

const Dashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stats */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card title="Device Status" subtitle="iPhone 15 Pro - Active">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-neutral-900/50 rounded-lg border border-border-dark">
                    <span className="text-sm text-neutral-400">Battery Level</span>
                    <span className="text-sm font-bold text-brand-primary">84%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-neutral-900/50 rounded-lg border border-border-dark">
                    <span className="text-sm text-neutral-400">Connection</span>
                    <span className="text-sm font-bold text-brand-primary">Wi-Fi (Home_5G)</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-neutral-900/50 rounded-lg border border-border-dark">
                    <span className="text-sm text-neutral-400">Last Sync</span>
                    <span className="text-sm font-bold text-neutral-200">2 minutes ago</span>
                  </div>
                </div>
              </Card>

              <Card title="App Usage" subtitle="Top applications today">
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_APP_USAGE}>
                      <XAxis dataKey="name" hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '8px' }}
                        itemStyle={{ color: '#10b981' }}
                      />
                      <Bar dataKey="time" radius={[4, 4, 0, 0]}>
                        {MOCK_APP_USAGE.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card title="Recent Messages" className="md:col-span-2">
                <div className="space-y-4">
                  {MOCK_MESSAGES.slice(0, 3).map((msg) => (
                    <div key={msg.id} className="flex items-start gap-4 p-3 hover:bg-neutral-900/50 rounded-lg transition-colors group cursor-pointer">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                        msg.type === 'incoming' ? "bg-blue-500/10 text-blue-500" : "bg-brand-primary/10 text-brand-primary"
                      )}>
                        <MessageSquare size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-sm text-neutral-200">{msg.sender}</span>
                          <span className="text-[10px] text-neutral-500">{msg.timestamp}</span>
                        </div>
                        <p className="text-sm text-neutral-400 truncate">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              <Card title="Live Location" subtitle="Current device position">
                <div className="aspect-square bg-neutral-900 rounded-lg relative overflow-hidden border border-border-dark mb-4 group">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 animate-ping bg-brand-primary rounded-full opacity-20" />
                      <div className="w-4 h-4 bg-brand-primary rounded-full border-2 border-white relative z-10 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  {MOCK_LOCATIONS.slice(0, 2).map((loc, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <MapPin size={14} className="text-neutral-500" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-neutral-300 truncate">{loc.address}</p>
                        <p className="text-[10px] text-neutral-500">{loc.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Quick Actions">
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex flex-col items-center gap-2 p-3 rounded-lg bg-neutral-900 border border-border-dark hover:border-brand-primary/30 transition-all group">
                    <Lock size={18} className="text-neutral-500 group-hover:text-brand-primary" />
                    <span className="text-[10px] font-bold text-neutral-400">Lock Device</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 p-3 rounded-lg bg-neutral-900 border border-border-dark hover:border-brand-primary/30 transition-all group">
                    <Smartphone size={18} className="text-neutral-500 group-hover:text-brand-primary" />
                    <span className="text-[10px] font-bold text-neutral-400">Screenshot</span>
                  </button>
                </div>
              </Card>
            </div>
          </div>
        );
      case 'remote':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card title="Remote Camera" subtitle="Live stream from target device">
              <div className="aspect-video bg-black rounded-xl relative overflow-hidden flex items-center justify-center border border-border-dark group">
                {isCameraActive ? (
                  <div className="absolute inset-0">
                    <img 
                      src="https://picsum.photos/seed/room/800/450?blur=2" 
                      className="w-full h-full object-cover opacity-50" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 rounded-full border-4 border-brand-primary border-t-transparent animate-spin" />
                        <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Establishing Stream...</span>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-2 py-1 bg-red-500 rounded text-[10px] font-bold text-white animate-pulse">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      LIVE
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera size={48} className="text-neutral-800 mb-4 mx-auto" />
                    <p className="text-sm text-neutral-500 mb-6">Camera is currently offline</p>
                    <button 
                      onClick={() => setIsCameraActive(true)}
                      className="bg-brand-primary text-bg-dark px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2 mx-auto"
                    >
                      <Play size={16} fill="currentColor" /> Start Live Stream
                    </button>
                  </div>
                )}
                {isCameraActive && (
                  <button 
                    onClick={() => setIsCameraActive(false)}
                    className="absolute bottom-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all"
                  >
                    <Square size={16} fill="currentColor" />
                  </button>
                )}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <button className="p-3 rounded-lg bg-neutral-900 border border-border-dark text-xs font-bold text-neutral-400 hover:text-white transition-all">
                  Switch to Front Camera
                </button>
                <button className="p-3 rounded-lg bg-neutral-900 border border-border-dark text-xs font-bold text-neutral-400 hover:text-white transition-all">
                  Take Photo
                </button>
              </div>
            </Card>

            <Card title="Ambient Listening" subtitle="Listen to device surroundings">
              <div className="h-[200px] bg-neutral-950 rounded-xl border border-border-dark flex flex-col items-center justify-center p-8 relative overflow-hidden">
                {isMicActive ? (
                  <>
                    <div className="flex items-end gap-1 h-12 mb-6">
                      {[...Array(12)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [10, Math.random() * 40 + 10, 10] }}
                          transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                          className="w-1.5 bg-brand-primary rounded-full"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-4">Listening...</span>
                    <button 
                      onClick={() => setIsMicActive(false)}
                      className="bg-red-500 text-white px-6 py-2 rounded-lg font-bold text-sm"
                    >
                      Stop Recording
                    </button>
                  </>
                ) : (
                  <>
                    <Mic size={48} className="text-neutral-800 mb-4" />
                    <button 
                      onClick={() => setIsMicActive(true)}
                      className="bg-brand-primary text-bg-dark px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2"
                    >
                      <Play size={16} fill="currentColor" /> Start Listening
                    </button>
                  </>
                )}
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-lg border border-border-dark">
                  <div className="flex items-center gap-3">
                    <Clock size={14} className="text-neutral-500" />
                    <span className="text-xs text-neutral-300">Last recording: 2h ago</span>
                  </div>
                  <button className="text-[10px] font-bold text-brand-primary">Download</button>
                </div>
              </div>
            </Card>
          </div>
        );
      case 'keylogger':
        return (
          <Card title="Keylogger" subtitle="All keystrokes captured from the device">
            <div className="space-y-4">
              {MOCK_KEYLOGS.map((log) => (
                <div key={log.id} className="p-4 rounded-xl bg-neutral-900/50 border border-border-dark hover:border-brand-primary/20 transition-all group">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-neutral-800 flex items-center justify-center">
                        <Smartphone size={12} className="text-neutral-500" />
                      </div>
                      <span className="text-xs font-bold text-neutral-200">{log.app}</span>
                    </div>
                    <span className="text-[10px] text-neutral-500">{log.timestamp}</span>
                  </div>
                  <p className="text-sm font-mono text-brand-primary/80 bg-black/30 p-3 rounded border border-brand-primary/10">
                    {log.content}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        );
      case 'media':
        return (
          <Card title="Media Gallery" subtitle="Photos and videos from the device">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {MOCK_MEDIA.map((item) => (
                <div key={item.id} className="aspect-square rounded-xl bg-neutral-900 border border-border-dark overflow-hidden relative group cursor-pointer">
                  <img 
                    src={item.url} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    {item.type === 'video' ? <Video className="text-white" /> : <ImageIcon className="text-white" />}
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[8px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-sm">
                      {item.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        );
      case 'messages':
        return (
          <Card title="All Messages" subtitle="SMS & Social Media Chats">
            <div className="space-y-1">
              {MOCK_MESSAGES.map((msg) => (
                <div key={msg.id} className="flex items-start gap-4 p-4 hover:bg-neutral-900/50 rounded-xl transition-all border border-transparent hover:border-border-dark group">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                    msg.type === 'incoming' ? "bg-blue-500/10 text-blue-500" : "bg-brand-primary/10 text-brand-primary"
                  )}>
                    <MessageSquare size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-neutral-100">{msg.sender}</span>
                      <span className="text-xs text-neutral-500">{msg.timestamp}</span>
                    </div>
                    <p className="text-sm text-neutral-400 leading-relaxed">{msg.content}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-neutral-500 uppercase font-bold tracking-wider">iMessage</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-neutral-500">
            <Settings size={48} className="mb-4 opacity-20" />
            <p>This module is currently syncing data...</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border-dark hidden md:flex flex-col p-6 fixed h-full">
        <div className="flex items-center gap-2 mb-10">
          <Shield className="text-brand-primary" size={24} />
          <span className="text-lg font-bold text-white">ParentalGuard</span>
        </div>
        
        <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
          />
          <SidebarItem 
            icon={MessageSquare} 
            label="Messages" 
            active={activeTab === 'messages'} 
            onClick={() => setActiveTab('messages')} 
          />
          <SidebarItem 
            icon={Phone} 
            label="Call Logs" 
            active={activeTab === 'calls'} 
            onClick={() => setActiveTab('calls')} 
          />
          <SidebarItem 
            icon={MapPin} 
            label="Locations" 
            active={activeTab === 'locations'} 
            onClick={() => setActiveTab('locations')} 
          />
          <SidebarItem 
            icon={BarChart3} 
            label="App Usage" 
            active={activeTab === 'usage'} 
            onClick={() => setActiveTab('usage')} 
          />
          <SidebarItem 
            icon={ImageIcon} 
            label="Media Gallery" 
            active={activeTab === 'media'} 
            onClick={() => setActiveTab('media')} 
          />
          
          <div className="my-4 border-t border-border-dark pt-4">
            <p className="px-4 text-[10px] font-bold text-neutral-600 uppercase tracking-widest mb-2">Advanced</p>
            <SidebarItem 
              icon={Camera} 
              label="Remote Control" 
              active={activeTab === 'remote'} 
              onClick={() => setActiveTab('remote')} 
            />
            <SidebarItem 
              icon={Keyboard} 
              label="Keylogger" 
              active={activeTab === 'keylogger'} 
              onClick={() => setActiveTab('keylogger')} 
            />
          </div>

          <div className="pt-4 mt-4 border-t border-border-dark">
            <SidebarItem 
              icon={Settings} 
              label="Settings" 
              active={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')} 
            />
          </div>
        </nav>

        <div className="mt-auto pt-6">
          <div className="p-4 rounded-xl bg-neutral-900 border border-border-dark mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-brand-primary" />
              <span className="text-[10px] font-bold text-neutral-200 uppercase tracking-widest">Free Plan</span>
            </div>
            <p className="text-[10px] text-neutral-500">Monitoring active for 1 device</p>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white capitalize">{activeTab.replace('-', ' ')}</h2>
            <p className="text-sm text-neutral-500">Monitoring iPhone 15 Pro</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-border-dark">
              <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Live Sync</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-neutral-800 border border-border-dark flex items-center justify-center text-neutral-400">
              <Smartphone size={20} />
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <div className="font-sans">
      {isLoggedIn ? (
        <Dashboard onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <LandingPage onLogin={handleLogin} />
      )}
    </div>
  );
}
