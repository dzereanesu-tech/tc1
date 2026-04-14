import React from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { 
  Page, 
  PageHeader, 
  PageTitle, 
  PageDescription, 
  PageActions, 
  PageBody, 
  Button, 
  DataTable, 
  Badge,
  Card,
  StatGroup,
  Stat
} from '@blinkdotnew/ui'
import { MapPin, Navigation, Plus, ShieldCheck, Download, History, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function RoutePlanner() {
  const routes = [
    { id: '1', name: 'Harare - Bulawayo Express', start: 'Harare', end: 'Bulawayo', stops: 4, distance: '439km', status: 'optimal' },
    { id: '2', name: 'Bulawayo - Victoria Falls', start: 'Bulawayo', end: 'Victoria Falls', stops: 2, distance: '435km', status: 'optimal' },
    { id: '3', name: 'Mutare - Harare Corridor', start: 'Mutare', end: 'Harare', stops: 3, distance: '263km', status: 'congested' },
    { id: '4', name: 'Harare - Gweru Loop', start: 'Harare', end: 'Gweru', stops: 5, distance: '277km', status: 'optimal' },
  ]

  const columns = [
    {
      accessorKey: 'name',
      header: 'Strategic Corridor',
      cell: ({ row }: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
            <Navigation size={20} />
          </div>
          <div>
            <p className="font-black text-white uppercase tracking-widest text-[13px]">{row.original.name}</p>
            <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{row.original.start} ⇌ {row.original.end}</p>
          </div>
        </div>
      )
    },
    {
      accessorKey: 'distance',
      header: 'Imperial Distance',
      cell: ({ row }: any) => (
        <span className="text-[11px] text-white/80 font-bold uppercase tracking-widest">{row.original.distance}</span>
      )
    },
    {
       accessorKey: 'stops',
       header: 'Tactical Stops',
       cell: ({ row }: any) => (
         <Badge variant="outline" className="border-white/10 text-white/40 font-black">{row.original.stops} STOPS</Badge>
       )
    },
    {
      accessorKey: 'status',
      header: 'Intelligence Status',
      cell: ({ row }: any) => (
        <Badge className={cn(
          "px-3 py-1 font-black text-[10px] uppercase tracking-widest",
          row.original.status === 'optimal' ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
        )}>
          {row.original.status}
        </Badge>
      )
    },
    {
      id: 'actions',
      cell: () => (
        <Button variant="ghost" className="text-accent hover:bg-accent/10 font-black uppercase tracking-widest text-[10px]">
          Live Analytics
        </Button>
      )
    }
  ]

  return (
    <DashboardLayout>
      <Page className="p-8 space-y-12 max-w-[1600px] mx-auto pb-24">
        <PageHeader className="flex flex-col md:flex-row md:items-end justify-between gap-6 p-0 border-none">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Route Intelligence</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <Navigation size={14} />
                Network Optimization Active
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">Global Corridors: {routes.length}</span>
            </div>
          </div>
          <PageActions className="flex gap-4">
             <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
                <Plus size={16} className="mr-2" />
                Forge New Corridor
             </Button>
          </PageActions>
        </PageHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass border-white/5 rounded-[40px] overflow-hidden shadow-2xl">
            <DataTable 
              columns={columns} 
              data={routes} 
              className="text-white/60"
            />
          </div>
          
          <div className="glass border-white/5 p-8 rounded-[40px] space-y-8 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[80px] pointer-events-none" />
             <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Corridor Optimization</h3>
             
             <div className="space-y-6">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 hover:border-accent/20 transition-all cursor-pointer group">
                   <div className="flex justify-between items-center">
                      <p className="text-[11px] font-black text-white/30 uppercase tracking-widest">Demand Forecast</p>
                      <History size={16} className="text-accent" />
                   </div>
                   <p className="text-2xl font-black text-white italic">+24% NEXT 48H</p>
                   <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-accent" />
                   </div>
                </div>

                <div className="p-6 bg-accent/5 border border-accent/20 rounded-3xl space-y-4">
                   <p className="text-[11px] font-black text-accent uppercase tracking-widest">Predictive Suggestion</p>
                   <p className="text-sm font-bold text-white leading-relaxed">
                     Deploy 2 additional units on the <span className="text-accent">Harare-Bulawayo</span> corridor to capture peak morning demand.
                   </p>
                   <Button className="w-full bg-accent text-primary font-black uppercase tracking-widest text-[10px] py-4 rounded-xl shadow-lg">
                      Apply Optimization
                   </Button>
                </div>
             </div>
          </div>
        </div>
      </Page>
    </DashboardLayout>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}
