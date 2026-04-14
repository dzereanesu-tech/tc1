import React from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { 
  Page, 
  PageHeader, 
  PageTitle, 
  PageBody, 
  StatGroup, 
  Stat, 
  AreaChart, 
  BarChart,
  Card,
  Badge,
  Button
} from '@blinkdotnew/ui'
import { TrendingUp, Users, DollarSign, Fuel, Download, Filter, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

export function Analytics() {
  const revenueData = [
    { month: 'Jan', revenue: 45000, expenses: 32000 },
    { month: 'Feb', revenue: 52000, expenses: 34000 },
    { month: 'Mar', revenue: 48000, expenses: 31000 },
    { month: 'Apr', revenue: 61000, expenses: 38000 },
    { month: 'May', revenue: 55000, expenses: 35000 },
    { month: 'Jun', revenue: 67000, expenses: 41000 },
  ]

  const fuelEfficiencyData = [
    { route: 'Harare-BYO', efficiency: 92 },
    { route: 'BYO-VicFalls', efficiency: 88 },
    { route: 'Mutare-HRE', efficiency: 95 },
    { route: 'HRE-Gweru', efficiency: 90 },
  ]

  return (
    <DashboardLayout>
      <Page className="p-8 space-y-12 max-w-[1600px] mx-auto pb-24">
        <PageHeader className="flex flex-col md:flex-row md:items-end justify-between gap-6 p-0 border-none">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Intelligence Hub</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <TrendingUp size={14} />
                Real-time Optimization Active
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">Reporting Period: Last 6 Months</span>
            </div>
          </div>
          <div className="flex gap-4">
             <Button variant="outline" className="border-white/10 text-white/60 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] px-6 py-5 rounded-2xl transition-all">
                <Calendar size={14} className="mr-2" />
                Custom Range
             </Button>
             <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
                <Download size={14} className="mr-2" />
                Export Intelligence
             </Button>
          </div>
        </PageHeader>

        <StatGroup className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-8 glass rounded-[32px] border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Gross Revenue</p>
              <DollarSign size={16} className="text-accent" />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tighter">$328.4K</h3>
            <Badge className="bg-green-500/10 text-green-400 border-green-500/20 font-bold text-[10px]">+12.5%</Badge>
          </div>
          <div className="p-8 glass rounded-[32px] border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Active Riders</p>
              <Users size={16} className="text-accent" />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tighter">42.8K</h3>
            <Badge className="bg-green-500/10 text-green-400 border-green-500/20 font-bold text-[10px]">+8.3%</Badge>
          </div>
          <div className="p-8 glass rounded-[32px] border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Fuel Ops</p>
              <Fuel size={16} className="text-accent" />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tighter">92.4%</h3>
            <Badge className="bg-accent/10 text-accent border-accent/20 font-bold text-[10px]">Optimal</Badge>
          </div>
          <div className="p-8 glass rounded-[32px] border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Fleet Health</p>
              <TrendingUp size={16} className="text-accent" />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tighter">98.2%</h3>
            <Badge className="bg-green-500/10 text-green-400 border-green-500/20 font-bold text-[10px]">Critical</Badge>
          </div>
        </StatGroup>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="glass border-white/5 p-8 rounded-[40px] shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Revenue vs Expenses</h3>
              <Filter size={16} className="text-white/20" />
            </div>
            <AreaChart 
              data={revenueData} 
              dataKey={['revenue', 'expenses']} 
              xAxisKey="month" 
              height={350}
              className="opacity-90"
            />
          </Card>

          <Card className="glass border-white/5 p-8 rounded-[40px] shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Route Fuel Efficiency</h3>
              <Filter size={16} className="text-white/20" />
            </div>
            <BarChart 
              data={fuelEfficiencyData} 
              dataKey="efficiency" 
              xAxisKey="route" 
              height={350}
              className="opacity-90"
            />
          </Card>
        </div>
      </Page>
    </DashboardLayout>
  )
}
