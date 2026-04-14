import React from 'react'
import { Card, Sparkline, cn } from '@blinkdotnew/ui'
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react'

interface KPIStatProps {
  label: string
  value: string | number
  icon: LucideIcon
  trend?: number
  trendLabel?: string
  data?: number[]
  className?: string
  color?: 'gold' | 'blue' | 'green' | 'red'
}

export function KPIStat({ 
  label, 
  value, 
  icon: Icon, 
  trend, 
  trendLabel, 
  data, 
  className,
  color = 'gold'
}: KPIStatProps) {
  const isPositive = trend && trend > 0
  
  const colorMap = {
    gold: 'border-accent/20 bg-accent/5 text-accent shadow-accent/5',
    blue: 'border-blue-500/20 bg-blue-500/5 text-blue-400 shadow-blue-500/5',
    green: 'border-green-500/20 bg-green-500/5 text-green-400 shadow-green-500/5',
    red: 'border-red-500/20 bg-red-500/5 text-red-400 shadow-red-500/5',
  }

  const iconBgMap = {
    gold: 'bg-accent/10 text-accent border-accent/20',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    green: 'bg-green-500/10 text-green-400 border-green-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
  }

  return (
    <Card className={cn(
      "relative p-6 border bg-sidebar/40 backdrop-blur-2xl transition-all duration-300 hover:border-accent/30 group overflow-hidden",
      className
    )}>
      <div className="flex justify-between items-start relative z-10">
        <div className="space-y-3">
          <p className="text-[11px] font-bold text-white/40 uppercase tracking-widest">{label}</p>
          <h2 className="text-3xl font-black text-white tracking-tight">{value}</h2>
          
          {trend !== undefined && (
            <div className="flex items-center gap-2">
              <div className={cn(
                "flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full border",
                isPositive ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
              )}>
                {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {isPositive ? '+' : ''}{trend}%
              </div>
              <span className="text-[10px] text-white/30 uppercase tracking-wide font-medium">{trendLabel}</span>
            </div>
          )}
        </div>
        
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12",
          iconBgMap[color]
        )}>
          <Icon size={24} />
        </div>
      </div>
      
      {data && (
        <div className="absolute bottom-0 left-0 right-0 h-16 opacity-30 mask-fade-top pointer-events-none">
          <Sparkline 
            data={data} 
            height={64} 
            width={400} 
            color={color === 'gold' ? '#E7B008' : color === 'blue' ? '#3B82F6' : color === 'green' ? '#22C55E' : '#EF4444'} 
          />
        </div>
      )}
      
      {/* Decorative corner glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-accent/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-accent/20 transition-all duration-500" />
    </Card>
  )
}
