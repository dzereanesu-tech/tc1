import React from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { KPIStat } from '../components/ui/KPIStat'
import { CommandMap } from '../components/dashboard/CommandMap'
import { SeedDatabase } from '../components/dashboard/SeedDatabase'
import { 
  Bus, 
  Users, 
  DollarSign, 
  Activity, 
  Clock, 
  MapPin, 
  TrendingUp,
  ArrowRight
} from 'lucide-react'
import { motion } from 'framer-motion'
import { AreaChart, Card, StatGroup, Stat, Button, Badge, cn } from '@blinkdotnew/ui'

export function Dashboard() {
  const chartData = [
    { month: 'Jan', revenue: 45000, trips: 1200 },
    { month: 'Feb', revenue: 52000, trips: 1400 },
    { month: 'Mar', revenue: 48000, trips: 1100 },
    { month: 'Apr', revenue: 61000, trips: 1800 },
    { month: 'May', revenue: 55000, trips: 1500 },
    { month: 'Jun', revenue: 67000, trips: 2100 },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <DashboardLayout>
      <motion.div 
        className="p-8 space-y-12 max-w-[1600px] mx-auto pb-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Command Center</h1>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Live Network Status: Nominal
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">Global Time: {new Date().toLocaleTimeString()}</span>
              <SeedDatabase />
            </div>
          </div>
          <div className="flex gap-4">
             <Button variant="outline" className="border-white/10 text-white/60 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] px-6 py-5 rounded-2xl transition-all">
                Export Intelligence
             </Button>
             <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
                New Fleet Operation
             </Button>
          </div>
        </header>

        {/* Fleet KPI Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={itemVariants}>
            <KPIStat 
              label="Active Fleet Units" 
              value="128" 
              icon={Bus} 
              trend={12} 
              trendLabel="vs yesterday"
              data={[110, 115, 120, 128, 125, 128]}
              color="blue"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <KPIStat 
              label="Daily Revenue (USD)" 
              value="$14,842" 
              icon={DollarSign} 
              trend={8.4} 
              trendLabel="vs yesterday"
              data={[12000, 13500, 14200, 14842]}
              color="gold"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <KPIStat 
              label="Total Onboarded Users" 
              value="24.2k" 
              icon={Users} 
              trend={5.2} 
              trendLabel="vs last month"
              data={[18000, 20000, 22000, 24200]}
              color="green"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <KPIStat 
              label="Average On-Time ETA" 
              value="94.2%" 
              icon={Activity} 
              trend={-1.4} 
              trendLabel="vs last week"
              data={[96, 95, 94.2, 94.8, 94.2]}
              color="red"
            />
          </motion.div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Command Map (Takes 2 columns) */}
          <motion.div variants={itemVariants} className="xl:col-span-2">
            <div className="space-y-4 mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-white uppercase tracking-widest italic flex items-center gap-3">
                <MapPin className="text-accent" />
                Live Fleet Positioning
              </h2>
              <div className="flex gap-2">
                <Badge className="bg-green-500/10 text-green-400 border-green-500/20 font-bold">98 ACTIVE</Badge>
                <Badge className="bg-accent/10 text-accent border-accent/20 font-bold">12 WARNING</Badge>
              </div>
            </div>
            <CommandMap />
          </motion.div>

          {/* Right Sidebar - Alerts and Performance */}
          <div className="space-y-8">
            {/* Performance Hub */}
            <motion.div variants={itemVariants}>
              <Card className="glass border-white/5 p-8 rounded-[32px] space-y-8 shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[80px] pointer-events-none" />
                
                <div className="flex items-center justify-between relative z-10">
                   <h3 className="text-lg font-black text-white uppercase tracking-widest italic">Performance Hub</h3>
                   <TrendingUp className="text-accent" size={20} />
                </div>

                <div className="space-y-8 relative z-10">
                  <div className="space-y-3">
                    <div className="flex justify-between text-[11px] font-bold text-white/40 uppercase tracking-widest">
                       <span>Fuel Efficiency Trend</span>
                       <span className="text-accent">92% Optimal</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                       <motion.div 
                        className="h-full bg-accent" 
                        initial={{ width: 0 }} 
                        animate={{ width: '92%' }} 
                        transition={{ duration: 1.5, delay: 0.5 }}
                       />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-[11px] font-bold text-white/40 uppercase tracking-widest">
                       <span>Driver Compliance</span>
                       <span className="text-green-400">98.5% SCORE</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                       <motion.div 
                        className="h-full bg-green-500" 
                        initial={{ width: 0 }} 
                        animate={{ width: '98.5%' }} 
                        transition={{ duration: 1.5, delay: 0.7 }}
                       />
                    </div>
                  </div>
                </div>

                <div className="pt-4 relative z-10">
                   <AreaChart 
                    data={chartData} 
                    dataKey="revenue" 
                    xAxisKey="month" 
                    height={200}
                    className="opacity-80"
                   />
                </div>

                <Button variant="outline" className="w-full border-white/5 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 font-black uppercase tracking-widest text-[10px] py-6 rounded-2xl group transition-all">
                   System Deep Dive
                   <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Card>
            </motion.div>

            {/* Live Operations Feed */}
            <motion.div variants={itemVariants}>
               <Card className="glass border-white/5 p-8 rounded-[32px] space-y-6 shadow-2xl">
                 <h3 className="text-lg font-black text-white uppercase tracking-widest italic flex items-center gap-3">
                    <Clock className="text-accent" size={20} />
                    Live Ops Feed
                 </h3>
                 
                 <div className="space-y-6">
                    {[
                      { type: 'alert', title: 'Vehicle TC-ZW-404', desc: 'Maintenance required: Oil Pressure Low', time: '12m ago', color: 'text-red-400' },
                      { type: 'info', title: 'Trip Completed', desc: 'Harare to Bulawayo Express: On Time', time: '24m ago', color: 'text-green-400' },
                      { type: 'warning', title: 'Driver Anomaly', desc: 'Sudden Braking detected: Bus 102', time: '45m ago', color: 'text-accent' },
                      { type: 'info', title: 'System Pulse', desc: 'Network node stability: 100%', time: '1h ago', color: 'text-blue-400' },
                    ].map((alert, idx) => (
                      <div key={idx} className="flex gap-4 group cursor-pointer hover:bg-white/5 p-2 rounded-xl transition-all">
                        <div className={cn("mt-1 w-2 h-2 rounded-full", alert.color.replace('text', 'bg'))} />
                        <div className="flex-1 space-y-1">
                          <p className="text-[11px] font-black text-white tracking-widest uppercase">{alert.title}</p>
                          <p className="text-xs text-white/40 leading-relaxed">{alert.desc}</p>
                          <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{alert.time}</p>
                        </div>
                      </div>
                    ))}
                 </div>

                 <Button variant="ghost" className="w-full text-white/40 hover:text-white hover:bg-white/5 font-black uppercase tracking-widest text-[10px] py-4 rounded-xl transition-all">
                    View Full System Log
                 </Button>
               </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  )
}
