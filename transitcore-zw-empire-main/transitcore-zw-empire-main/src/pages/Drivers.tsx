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
  Persona,
  Card
} from '@blinkdotnew/ui'
import { Plus, Users, Search, MoreVertical, Phone, Settings, ShieldCheck, Mail, Briefcase, Download } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { blink } from '../lib/blink'
import { useAuth } from '../hooks/useAuth'
import { z } from 'zod'
import { motion } from 'framer-motion'

const driverSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  licenseNumber: z.string().min(1, 'License number is required'),
  phone: z.string().min(1, 'Phone number is required'),
  status: z.enum(['active', 'off-duty']),
})

export function Drivers() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [isAddOpen, setIsAddOpen] = useState(false)

  const { data: drivers = [], isLoading } = useQuery({
    queryKey: ['drivers'],
    queryFn: async () => {
      const result = await blink.db.drivers.list({
        where: { user_id: user?.id }
      })
      return result
    },
    enabled: !!user?.id
  })

  const createDriverMutation = useMutation({
    mutationFn: async (values: z.infer<typeof driverSchema>) => {
      return await blink.db.drivers.create({
        ...values,
        userId: user?.id
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] })
      setIsAddOpen(false)
      toast.success('Driver Enlisted', { description: 'New elite operative has been added to the imperial registry.' })
    },
    onError: () => {
      toast.error('Enlistment Failed', { description: 'The operative could not be registered.' })
    }
  })

  const columns = [
    {
      accessorKey: 'name',
      header: 'Operative Profile',
      cell: ({ row }: any) => (
        <Persona 
          name={row.original.name} 
          subtitle={row.original.licenseNumber}
          className="text-white/80 group-hover:text-white"
        />
      )
    },
    {
      accessorKey: 'status',
      header: 'Duty Status',
      cell: ({ row }: any) => {
        const status = row.original.status
        const colors = {
          active: 'bg-green-500/10 text-green-400 border-green-500/20',
          'off-duty': 'bg-white/5 text-white/40 border-white/10',
        }
        return (
          <Badge className={cn("px-3 py-1 font-black text-[10px] uppercase tracking-widest", colors[status as keyof typeof colors])}>
            {status}
          </Badge>
        )
      }
    },
    {
      accessorKey: 'phone',
      header: 'Comms Link',
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2 text-white/40 font-bold uppercase tracking-widest text-[11px]">
          <Phone size={12} className="text-accent" />
          {row.original.phone}
        </div>
      )
    },
    {
       id: 'performance',
       header: 'Fleet Score',
       cell: () => (
         <div className="flex items-center gap-2">
           <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
             <div className="w-[95%] h-full bg-accent" />
           </div>
           <span className="text-[10px] font-bold text-accent">9.8/10</span>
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
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Operative Registry</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <ShieldCheck size={14} />
                Driver Vetting Active
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">Active Operatives: {drivers.length}</span>
            </div>
          </div>
          <PageActions className="flex gap-4">
             <Button variant="outline" className="border-white/10 text-white/60 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] px-6 py-5 rounded-2xl transition-all">
                <Download size={14} className="mr-2" />
                Vetting Log Export
             </Button>
             <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
               <DialogTrigger asChild>
                 <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
                    <Plus size={16} className="mr-2" />
                    Enlist Operative
                 </Button>
               </DialogTrigger>
               <DialogContent className="bg-sidebar/95 backdrop-blur-3xl border-white/10 sm:max-w-[500px] p-8 rounded-[40px]">
                 <DialogHeader className="space-y-3 mb-8">
                   <DialogTitle className="text-3xl font-black text-white uppercase italic tracking-tighter">Elite Enlistment</DialogTitle>
                   <DialogDescription className="text-white/40 font-bold uppercase tracking-widest text-[10px]">
                     Add a high-performance operative to the TransitCore fleet registry.
                   </DialogDescription>
                 </DialogHeader>
                 
                 <AutoForm 
                    schema={driverSchema} 
                    onSubmit={(values) => createDriverMutation.mutate(values)}
                    className="space-y-6"
                 >
                   <DialogFooter className="pt-8">
                     <Button type="submit" className="w-full gold-gradient text-primary font-black uppercase tracking-widest text-xs py-6 rounded-2xl shadow-xl shadow-accent/20">
                        Authorize Enlistment
                     </Button>
                   </DialogFooter>
                 </AutoForm>
               </DialogContent>
             </Dialog>
          </PageActions>
        </PageHeader>

        <PageBody className="p-0 border-none bg-transparent">
          <div className="glass border-white/5 rounded-[40px] overflow-hidden shadow-2xl">
            <DataTable 
              columns={columns} 
              data={drivers} 
              loading={isLoading}
              className="text-white/60"
            />
            {drivers.length === 0 && !isLoading && (
              <div className="p-24 flex justify-center">
                <EmptyState 
                  icon={<Users size={48} className="text-accent/20" />}
                  title="Operative Network Empty"
                  description="No elite drivers have been registered in your operative database."
                  action={{
                    label: 'Enlist First Operative',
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
