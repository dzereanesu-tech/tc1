import React from 'react'
import { 
  AppShell, 
  AppShellSidebar, 
  AppShellMain, 
  MobileSidebarTrigger, 
  Sidebar, 
  SidebarHeader, 
  SidebarContent, 
  SidebarFooter, 
  SidebarGroup, 
  SidebarGroupLabel, 
  SidebarItem, 
  SidebarSeparator,
  Avatar,
  AvatarImage,
  AvatarFallback,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  Button
} from '@blinkdotnew/ui'
import { 
  LayoutDashboard, 
  Bus, 
  Users, 
  Map as MapIcon, 
  BarChart3, 
  Settings, 
  LogOut,
  Shield,
  Activity,
  History
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { Link, useLocation } from '@tanstack/react-router'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout } = useAuth()
  const location = useLocation()

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Command Center', href: '/dashboard' },
    { icon: <Bus size={20} />, label: 'Fleet Management', href: '/fleet' },
    { icon: <Users size={20} />, label: 'Drivers', href: '/drivers' },
    { icon: <MapIcon size={20} />, label: 'Route Planner', href: '/routes' },
    { icon: <Activity size={20} />, label: 'Live Trips', href: '/trips' },
  ]

  const secondaryItems = [
    { icon: <BarChart3 size={20} />, label: 'Analytics', href: '/analytics' },
    { icon: <History size={20} />, label: 'Maintenance', href: '/maintenance' },
    { icon: <Settings size={20} />, label: 'Settings', href: '/settings' },
  ]

  return (
    <AppShell>
      <AppShellSidebar>
        <Sidebar className="border-r border-white/5 bg-sidebar/50 backdrop-blur-xl">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center shadow-lg shadow-accent/20">
                <Shield className="text-primary" size={24} />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-white leading-none">TransitCore</h1>
                <span className="text-[10px] font-mono text-accent uppercase tracking-widest font-bold">ZW Empire</span>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-6 text-[11px] font-bold text-white/30 uppercase tracking-widest mb-2">Operation</SidebarGroupLabel>
              {navItems.map((item) => (
                <Link key={item.href} to={item.href}>
                  <SidebarItem 
                    icon={item.icon} 
                    label={item.label} 
                    active={location.pathname === item.href}
                    className={`px-6 py-3 transition-all duration-300 ${location.pathname === item.href ? 'bg-accent/10 text-accent border-r-2 border-accent' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                  />
                </Link>
              ))}
            </SidebarGroup>
            
            <SidebarSeparator className="my-4 opacity-5" />
            
            <SidebarGroup>
              <SidebarGroupLabel className="px-6 text-[11px] font-bold text-white/30 uppercase tracking-widest mb-2">Fleet Intelligence</SidebarGroupLabel>
              {secondaryItems.map((item) => (
                <Link key={item.href} to={item.href}>
                  <SidebarItem 
                    icon={item.icon} 
                    label={item.label} 
                    active={location.pathname === item.href}
                    className={`px-6 py-3 transition-all duration-300 ${location.pathname === item.href ? 'bg-accent/10 text-accent border-r-2 border-accent' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                  />
                </Link>
              ))}
            </SidebarGroup>
          </SidebarContent>
          
          <SidebarFooter className="p-6 border-t border-white/5">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-white/5 transition-all text-left group">
                  <Avatar className="w-10 h-10 border border-white/10 group-hover:border-accent/50 transition-colors">
                    <AvatarImage src={user?.photoURL} />
                    <AvatarFallback className="bg-accent/20 text-accent font-bold">
                      {user?.displayName?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{user?.displayName || 'Elite User'}</p>
                    <p className="text-[10px] text-white/40 truncate">{user?.email}</p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-sidebar border-white/10 backdrop-blur-2xl" align="end" side="right">
                <DropdownMenuItem className="text-white/80 focus:text-white focus:bg-white/5 cursor-pointer py-3 gap-2">
                  <Users size={16} /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="text-white/80 focus:text-white focus:bg-white/5 cursor-pointer py-3 gap-2">
                  <Settings size={16} /> Account Settings
                </DropdownMenuItem>
                <SidebarSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-400 focus:text-red-300 focus:bg-red-500/10 cursor-pointer py-3 gap-2">
                  <LogOut size={16} /> Logout System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>
      </AppShellSidebar>
      
      <AppShellMain className="bg-[#070A13]">
        <div className="md:hidden flex items-center justify-between px-6 h-16 border-b border-white/5 bg-sidebar/50 backdrop-blur-xl z-50">
          <div className="flex items-center gap-3">
            <MobileSidebarTrigger className="text-white" />
            <h1 className="text-lg font-bold text-white tracking-tight">TransitCore</h1>
          </div>
          <Avatar className="w-8 h-8 border border-white/10">
            <AvatarFallback className="bg-accent/20 text-accent text-[10px]">U</AvatarFallback>
          </Avatar>
        </div>
        <div className="h-full overflow-y-auto">
          {children}
        </div>
      </AppShellMain>
    </AppShell>
  )
}
