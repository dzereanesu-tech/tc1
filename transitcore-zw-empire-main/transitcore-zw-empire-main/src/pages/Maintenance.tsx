import React from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { 
  Page, 
  PageHeader, 
  PageTitle, 
  PageBody, 
  DataTable, 
  Badge,
  Card,
  Button,
  EmptyState
} from '@blinkdotnew/ui'
import { History, Wrench, AlertTriangle, CheckCircle2, Plus, Download, MoreVertical } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { blink } from '../lib/blink'
import { useAuth } from '../hooks/useAuth'

export function Maintenance() {
  const { user } = useAuth()

  const { data: records = [], isLoading } = useQuery({
    queryKey: ['maintenance'],
    queryFn: async () => {
      return await blink.db.maintenance_records.list({
        where: { user_id: user?.id },
        orderBy: { date: 'desc' }
      })
    },
    enabled: !!user?.id
  })

  const columns = [
    {
      accessorKey: 'bus_id',
      header: 'Vehicle Unit',
      cell: ({ row }: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
            <Wrench size={20} />
          </div>
          <span className="font-black text-white uppercase tracking-widest text-[13px]">{row.original.busId}</span>
        </div>
      )
    },
    {
      accessorKey: 'description',
      header: 'Service Logic',
      cell: ({ row }: any) => (
        <span className="text-[11px] text-white/60 font-bold uppercase tracking-widest">{row.original.description}</span>
      )
    },
    {
      accessorKey: 'cost',
      header: 'Imperial Cost',
      cell: ({ row }: any) => (
        <span className="text-[11px] text-accent font-black uppercase tracking-widest">${row.original.cost}</span>
      )
    },
    {
      accessorKey: 'date',
      header: 'Timestamp',
      cell: ({ row }: any) => (
        <span className="text-[11px] text-white/40 font-bold uppercase tracking-widest">{new Date(row.original.date).toLocaleDateString()}</span>
      )
    },
    {
      accessorKey: 'status',
      header: 'Operational Status',
      cell: ({ row }: any) => (
        <Badge className={cn(
          "px-3 py-1 font-black text-[10px] uppercase tracking-widest",
          row.original.status === 'completed' ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
        )}>
          {row.original.status}
        </Badge>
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
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Maintenance Log</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <History size={14} />
                Asset Lifecycle Tracked
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">Total Services: {records.length}</span>
            </div>
          </div>
          <div className="flex gap-4">
             <Button variant="outline" className="border-white/10 text-white/60 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] px-6 py-5 rounded-2xl transition-all">
                <Download size={14} className="mr-2" />
                History Export
             </Button>
             <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
                <Plus size={16} className="mr-2" />
                Schedule Service
             </Button>
          </div>
        </PageHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-8 glass border-white/5 rounded-[32px] space-y-4">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Pending Repairs</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-black text-red-400 tracking-tighter">02</h3>
              <AlertTriangle className="text-red-400 mb-1" size={24} />
            </div>
          </Card>
          <Card className="p-8 glass border-white/5 rounded-[32px] space-y-4">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Completed Monthly</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-black text-green-400 tracking-tighter">14</h3>
              <CheckCircle2 className="text-green-400 mb-1" size={24} />
            </div>
          </Card>
          <Card className="p-8 glass border-white/5 rounded-[32px] space-y-4">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Total Maintenance Spend</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-black text-white tracking-tighter">$12.4K</h3>
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">USD/MTD</span>
            </div>
          </Card>
        </div>

        <div className="glass border-white/5 rounded-[40px] overflow-hidden shadow-2xl">
          <DataTable 
            columns={columns} 
            data={records} 
            loading={isLoading}
            className="text-white/60"
          />
          {records.length === 0 && !isLoading && (
            <div className="p-24 flex justify-center">
              <EmptyState 
                icon={<Wrench size={48} className="text-accent/20" />}
                title="Service Registry Empty"
                description="No maintenance operations have been logged in the imperial registry."
                action={{
                  label: 'Log First Service',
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
