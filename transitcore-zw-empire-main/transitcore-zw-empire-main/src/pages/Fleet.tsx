import React, { useState } from 'react'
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
  EmptyState, 
  Badge,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  AutoForm,
  toast,
  StatGroup,
  Stat,
  Persona
} from '@blinkdotnew/ui'
import { Plus, Bus, Search, MoreVertical, Fuel, Settings, AlertTriangle, ShieldCheck, Download } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { blink } from '../lib/blink'
import { useAuth } from '../hooks/useAuth'
import { z } from 'zod'
import { motion } from 'framer-motion'

const busSchema = z.object({
  plateNumber: z.string().min(1, 'Plate number is required'),
  model: z.string().min(1, 'Model is required'),
  status: z.enum(['active', 'idle', 'maintenance']),
  fuelLevel: z.number().min(0).max(100).default(100),
})

export function Fleet() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [isAddOpen, setIsAddOpen] = useState(false)

  const { data: buses = [], isLoading } = useQuery({
    queryKey: ['buses'],
    queryFn: async () => {
      const result = await blink.db.buses.list({
        where: { user_id: user?.id },
        orderBy: { last_updated: 'desc' }
      })
      return result
    },
    enabled: !!user?.id
  })

  const createBusMutation = useMutation({
    mutationFn: async (values: z.infer<typeof busSchema>) => {
      return await blink.db.buses.create({
        ...values,
        userId: user?.id,
        lastUpdated: new Date().toISOString(),
        currentLat: -17.8248, // Default Harare
        currentLng: 31.0530
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['buses'] })
      setIsAddOpen(false)
      toast.success('Elite Unit Activated', { description: 'Vehicle has been added to the imperial fleet.' })
    },
    onError: () => {
      toast.error('Activation Failed', { description: 'The unit could not be added to the registry.' })
    }
  })

  const columns = [
    {
      accessorKey: 'plateNumber',
      header: 'Vehicle Identity',
      cell: ({ row }: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
            <Bus size={20} />
          </div>
          <div>
            <p className="font-black text-white uppercase tracking-widest text-[13px]">{row.original.plateNumber}</p>
            <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{row.original.model}</p>
          </div>
        </div>
      )
    },
    {
      accessorKey: 'status',
      header: 'Tactical Status',
      cell: ({ row }: any) => {
        const status = row.original.status
        const colors = {
          active: 'bg-green-500/10 text-green-400 border-green-500/20',
          maintenance: 'bg-red-500/10 text-red-400 border-red-500/20',
          idle: 'bg-accent/10 text-accent border-accent/20',
        }
        return (
          <Badge className={cn("px-3 py-1 font-black text-[10px] uppercase tracking-widest", colors[status as keyof typeof colors])}>
            {status}
          </Badge>
        )
      }
    },
    {
      accessorKey: 'fuelLevel',
      header: 'Logistics: Fuel',
      cell: ({ row }: any) => (
        <div className="flex flex-col gap-2 w-32">
          <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest">
            <span>{row.original.fuelLevel}% Full</span>
            <Fuel size={12} className={row.original.fuelLevel < 20 ? "text-red-400" : "text-accent"} />
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              className={cn("h-full", row.original.fuelLevel < 20 ? "bg-red-500" : "bg-accent")}
              initial={{ width: 0 }}
              animate={{ width: `${row.original.fuelLevel}%` }}
            />
          </div>
        </div>
      )
    },
    {
       accessorKey: 'lastUpdated',
       header: 'Last Comms',
       cell: ({ row }: any) => (
         <p className="text-[11px] text-white/40 font-bold uppercase tracking-widest">
           {new Date(row.original.lastUpdated).toLocaleTimeString()}
         </p>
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
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Fleet Registry</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <ShieldCheck size={14} />
                Asset Protection Active
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">Global Fleet Size: {buses.length} Units</span>
            </div>
          </div>
          <PageActions className="flex gap-4">
             <Button variant="outline" className="border-white/10 text-white/60 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] px-6 py-5 rounded-2xl transition-all">
                <Download size={14} className="mr-2" />
                Registry Export
             </Button>
             <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
               <DialogTrigger asChild>
                 <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
                    <Plus size={16} className="mr-2" />
                    Activate New Unit
                 </Button>
               </DialogTrigger>
               <DialogContent className="bg-sidebar/95 backdrop-blur-3xl border-white/10 sm:max-w-[500px] p-8 rounded-[40px]">
                 <DialogHeader className="space-y-3 mb-8">
                   <DialogTitle className="text-3xl font-black text-white uppercase italic tracking-tighter">Elite Registry</DialogTitle>
                   <DialogDescription className="text-white/40 font-bold uppercase tracking-widest text-[10px]">
                     Commission a new luxury unit into the imperial fleet network.
                   </DialogDescription>
                 </DialogHeader>
                 
                 <AutoForm 
                    schema={busSchema} 
                    onSubmit={(values) => createBusMutation.mutate(values)}
                    className="space-y-6"
                 >
                   <DialogFooter className="pt-8">
                     <Button type="submit" className="w-full gold-gradient text-primary font-black uppercase tracking-widest text-xs py-6 rounded-2xl shadow-xl shadow-accent/20">
                        Authorize Activation
                     </Button>
                   </DialogFooter>
                 </AutoForm>
               </DialogContent>
             </Dialog>
          </PageActions>
        </PageHeader>

        <StatGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="p-8 glass rounded-[32px] border-white/5 space-y-4">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Ready Ops</p>
              <div className="flex items-end justify-between">
                <h3 className="text-4xl font-black text-white tracking-tighter">{buses.filter((b: any) => b.status === 'active').length}</h3>
                <div className="w-20 h-8 opacity-50">
                  <Sparkline data={[40, 45, 42, 48, 45, 50]} height={32} width={80} color="#E7B008" />
                </div>
              </div>
           </div>
           <div className="p-8 glass rounded-[32px] border-white/5 space-y-4">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Maintenance Pool</p>
              <div className="flex items-end justify-between">
                <h3 className="text-4xl font-black text-red-400 tracking-tighter">{buses.filter((b: any) => b.status === 'maintenance').length}</h3>
                <AlertTriangle className="text-red-400 mb-1" size={24} />
              </div>
           </div>
           <div className="p-8 glass rounded-[32px] border-white/5 space-y-4">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Idle Capacity</p>
              <div className="flex items-end justify-between">
                <h3 className="text-4xl font-black text-white/60 tracking-tighter">{buses.filter((b: any) => b.status === 'idle').length}</h3>
                <Activity className="text-white/20 mb-1" size={24} />
              </div>
           </div>
        </StatGroup>

        <PageBody className="p-0 border-none bg-transparent">
          <div className="glass border-white/5 rounded-[40px] overflow-hidden shadow-2xl">
            <DataTable 
              columns={columns} 
              data={buses} 
              loading={isLoading}
              className="text-white/60"
            />
            {buses.length === 0 && !isLoading && (
              <div className="p-24 flex justify-center">
                <EmptyState 
                  icon={<Bus size={48} className="text-accent/20" />}
                  title="Elite Hangar Empty"
                  description="No imperial units have been registered in your fleet database."
                  action={{
                    label: 'Initialize First Unit',
                    onClick: () => setIsAddOpen(true)
                  }}
                  className="max-w-md"
                />
              </div>
            )}
          </div>
        </PageBody>
      </Page>
    </DashboardLayout>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}
