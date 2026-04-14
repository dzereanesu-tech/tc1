import React from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { 
  Page, 
  PageHeader, 
  PageTitle, 
  PageBody, 
  DataTable, 
  Badge,
  Button,
  EmptyState
} from '@blinkdotnew/ui'
import { Activity, Navigation, User, Bus, MoreVertical, Download, Plus, Clock } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { blink } from '../lib/blink'
import { useAuth } from '../hooks/useAuth'

export function Trips() {
  const { user } = useAuth()

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ['trips'],
    queryFn: async () => {
      return await blink.db.trips.list({
        where: { user_id: user?.id },
        orderBy: { start_time: 'desc' }
      })
    },
    enabled: !!user?.id
  })

  const columns = [
    {
      accessorKey: 'id',
      header: 'Trip Identity',
      cell: ({ row }: any) => (
        <span className="font-black text-white uppercase tracking-widest text-[13px]">#{row.original.id.slice(0, 8)}</span>
      )
    },
    {
      accessorKey: 'route_id',
      header: 'Assigned Corridor',
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <Navigation size={14} className="text-accent" />
          <span className="text-[11px] text-white/80 font-bold uppercase tracking-widest">{row.original.routeId}</span>
        </div>
      )
    },
    {
      accessorKey: 'driver_id',
      header: 'Operative',
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <User size={14} className="text-white/20" />
          <span className="text-[11px] text-white/60 font-medium uppercase tracking-widest">{row.original.driverId}</span>
        </div>
      )
    },
    {
      accessorKey: 'status',
      header: 'Operational State',
      cell: ({ row }: any) => {
        const status = row.original.status
        const colors = {
          in_progress: 'bg-green-500/10 text-green-400 border-green-500/20',
          completed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          scheduled: 'bg-accent/10 text-accent border-accent/20',
          cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
        }
        return (
          <Badge className={cn("px-3 py-1 font-black text-[10px] uppercase tracking-widest", colors[status as keyof typeof colors])}>
            {status.replace('_', ' ')}
          </Badge>
        )
      }
    },
    {
      accessorKey: 'start_time',
      header: 'Departure',
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <Clock size={12} className="text-white/20" />
          <span className="text-[11px] text-white/40 font-bold uppercase tracking-widest">{new Date(row.original.startTime).toLocaleTimeString()}</span>
        </div>
      )
    },
    {
      id: 'actions',
      cell: () => (
        <Button variant="ghost" size="icon" className="text-white/40 hover:text-white hover:bg-white/5 rounded-xl">
          <MoreVertical size={20} />
        </Button>
      )
    }
  ]

  return (
    <DashboardLayout>
      <Page className="p-8 space-y-12 max-w-[1600px] mx-auto pb-24">
        <PageHeader className="flex flex-col md:flex-row md:items-end justify-between gap-6 p-0 border-none">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Mission Control</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <Activity size={14} />
                Live Network Operations
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">Active Trips: {trips.filter((t: any) => t.status === 'in_progress').length}</span>
            </div>
          </div>
          <div className="flex gap-4">
             <Button variant="outline" className="border-white/10 text-white/60 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] px-6 py-5 rounded-2xl transition-all">
                <Download size={14} className="mr-2" />
                Mission Export
             </Button>
             <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
                <Plus size={16} className="mr-2" />
                Dispatch Trip
             </Button>
          </div>
        </PageHeader>

        <div className="glass border-white/5 rounded-[40px] overflow-hidden shadow-2xl">
          <DataTable 
            columns={columns} 
            data={trips} 
            loading={isLoading}
            className="text-white/60"
          />
          {trips.length === 0 && !isLoading && (
            <div className="p-24 flex justify-center">
              <EmptyState 
                icon={<Activity size={48} className="text-accent/20" />}
                title="Operational Silence"
                description="No missions have been dispatched in the current deployment window."
                action={{
                  label: 'Dispatch First Mission',
                  onClick: () => {}
                }}
                className="max-w-md"
              />
            </div>
          )}
        </div>
      </Page>
    </DashboardLayout>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}
