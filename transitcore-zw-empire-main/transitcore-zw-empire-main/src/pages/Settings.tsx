import React from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { 
  Page, 
  PageHeader, 
  PageTitle, 
  PageBody, 
  Card,
  Button,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  NotificationSettings,
  WorkspaceMembers,
  Input
} from '@blinkdotnew/ui'
import { Settings as SettingsIcon, Shield, Bell, Users, Globe, Zap, Save } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export function Settings() {
  const { user } = useAuth()

  return (
    <DashboardLayout>
      <Page className="p-8 space-y-12 max-w-[1600px] mx-auto pb-24">
        <PageHeader className="flex flex-col md:flex-row md:items-end justify-between gap-6 p-0 border-none">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Imperial Config</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <SettingsIcon size={14} />
                Core Parameters Calibrated
              </div>
              <span className="text-white/20 font-bold text-xs uppercase tracking-widest">System Node: ZW-HRE-01</span>
            </div>
          </div>
          <Button className="gold-gradient text-primary font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-xl shadow-accent/20 hover:scale-[1.05] transition-all">
            <Save size={16} className="mr-2" />
            Commit Configuration
          </Button>
        </PageHeader>

        <Tabs defaultValue="empire" className="space-y-8">
          <TabsList className="bg-white/5 border border-white/5 p-1 rounded-2xl inline-flex">
            <TabsTrigger value="empire" className="px-8 py-3 rounded-xl data-[state=active]:bg-accent data-[state=active]:text-primary font-black uppercase tracking-widest text-[10px]">Empire Profile</TabsTrigger>
            <TabsTrigger value="security" className="px-8 py-3 rounded-xl data-[state=active]:bg-accent data-[state=active]:text-primary font-black uppercase tracking-widest text-[10px]">Strategic Security</TabsTrigger>
            <TabsTrigger value="intelligence" className="px-8 py-3 rounded-xl data-[state=active]:bg-accent data-[state=active]:text-primary font-black uppercase tracking-widest text-[10px]">Ops Intelligence</TabsTrigger>
            <TabsTrigger value="logistics" className="px-8 py-3 rounded-xl data-[state=active]:bg-accent data-[state=active]:text-primary font-black uppercase tracking-widest text-[10px]">Logistics Nodes</TabsTrigger>
          </TabsList>

          <TabsContent value="empire">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 glass border-white/5 rounded-[40px] space-y-8 shadow-2xl">
                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter flex items-center gap-3">
                  <Globe className="text-accent" />
                  Fleet Registry Info
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-1">Empire Designation</label>
                    <Input className="bg-white/5 border-white/10 text-white rounded-2xl py-6 font-bold" defaultValue="TransitCore Zimbabwe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-1">Imperial Domain</label>
                    <Input className="bg-white/5 border-white/10 text-white rounded-2xl py-6 font-bold" defaultValue="empire.transitcore.zw" />
                  </div>
                </div>
              </Card>

              <Card className="p-8 glass border-white/5 rounded-[40px] space-y-8 shadow-2xl">
                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter flex items-center gap-3">
                  <Users className="text-accent" />
                  Administrative Node
                </h3>
                <div className="flex items-center gap-6 p-6 bg-white/5 rounded-[32px] border border-white/5">
                  <div className="w-20 h-20 rounded-[24px] gold-gradient flex items-center justify-center text-primary font-black text-3xl shadow-xl shadow-accent/20">
                    {user?.displayName?.charAt(0) || 'U'}
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-black text-white tracking-tight">{user?.displayName || 'Elite Administrator'}</p>
                    <p className="text-sm font-bold text-accent uppercase tracking-widest opacity-80">{user?.email}</p>
                    <Badge className="mt-2 bg-accent/10 text-accent border-accent/20 font-black text-[10px]">MASTER ACCESS</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <Card className="glass border-white/5 rounded-[40px] shadow-2xl overflow-hidden">
              <div className="p-12 space-y-12">
                <div className="space-y-4">
                  <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">Strategic Safeguards</h3>
                  <p className="text-white/40 font-bold uppercase tracking-widest text-[11px] max-w-2xl">
                    Deploy network-wide security protocols to protect imperial assets and intelligence telemetry.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="flex items-start gap-6 group cursor-pointer">
                      <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                        <Shield size={24} />
                      </div>
                      <div className="flex-1 space-y-2">
                        <p className="text-sm font-black text-white uppercase tracking-widest">Quantum Encryption</p>
                        <p className="text-xs text-white/40 leading-relaxed font-medium">Encrypt all telemetry data with AES-256 imperial standards before cloud sync.</p>
                      </div>
                      <div className="w-12 h-6 bg-accent rounded-full relative">
                        <div className="absolute top-1 right-1 w-4 h-4 bg-primary rounded-full shadow-lg" />
                      </div>
                    </div>

                    <div className="flex items-start gap-6 group cursor-pointer">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:scale-110 transition-transform">
                        <Zap size={24} />
                      </div>
                      <div className="flex-1 space-y-2">
                        <p className="text-sm font-black text-white uppercase tracking-widest">Predictive Anti-Fraud</p>
                        <p className="text-xs text-white/40 leading-relaxed font-medium">Activate AI-driven anomaly detection for fuel levels and trip durations.</p>
                      </div>
                      <div className="w-12 h-6 bg-white/10 rounded-full relative">
                        <div className="absolute top-1 left-1 w-4 h-4 bg-white/20 rounded-full shadow-lg" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="flex items-start gap-6 group cursor-pointer">
                      <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                        <Bell size={24} />
                      </div>
                      <div className="flex-1 space-y-2">
                        <p className="text-sm font-black text-white uppercase tracking-widest">Intrusion Alerts</p>
                        <p className="text-xs text-white/40 leading-relaxed font-medium">Real-time alerts via mobile node for unauthorized geofence breaches.</p>
                      </div>
                      <div className="w-12 h-6 bg-accent rounded-full relative">
                        <div className="absolute top-1 right-1 w-4 h-4 bg-primary rounded-full shadow-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </Page>
    </DashboardLayout>
  )
}
