import React, { useState, useEffect } from 'react'
import { Card, cn, Badge, Stat, Sparkline } from '@blinkdotnew/ui'
import { Bus, MapPin, Navigation, Info, Shield, Activity, Map as MapIcon, Layers, MoreVertical, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface BusMarker {
  id: string
  plateNumber: string
  lat: number
  lng: number
  status: 'active' | 'maintenance' | 'idle'
  heading: number
  speed: number
  route: string
  driver: string
}

// Simulated Zimbabwe bounding box approx: 15.5S to 22.5S, 25E to 33E
const ZIM_BOUNDS = {
  minLat: -22.5,
  maxLat: -15.5,
  minLng: 25.0,
  maxLng: 33.0
}

export function CommandMap() {
  const [buses, setBuses] = useState<BusMarker[]>([
    { id: '1', plateNumber: 'TC-ZW-101', lat: -17.8248, lng: 31.0530, status: 'active', heading: 45, speed: 65, route: 'Harare - Bulawayo', driver: 'Tinashe Moyo' },
    { id: '2', plateNumber: 'TC-ZW-202', lat: -20.1467, lng: 28.5833, status: 'active', heading: 220, speed: 58, route: 'Bulawayo - Victoria Falls', driver: 'Kuda Phiri' },
    { id: '3', plateNumber: 'TC-ZW-303', lat: -18.3582, lng: 30.1245, status: 'active', heading: 180, speed: 72, route: 'Harare - Gweru', driver: 'Blessing Mutize' },
    { id: '4', plateNumber: 'TC-ZW-404', lat: -18.9167, lng: 29.8333, status: 'maintenance', heading: 0, speed: 0, route: 'N/A', driver: 'Under Service' },
    { id: '5', plateNumber: 'TC-ZW-505', lat: -18.9167, lng: 32.6667, status: 'active', heading: 90, speed: 45, route: 'Mutare - Harare', driver: 'Farai Zhou' },
  ])

  const [selectedBus, setSelectedBus] = useState<BusMarker | null>(null)
  const [activeLayer, setActiveLayer] = useState<'streets' | 'satellite' | 'terrain'>('streets')

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => {
        if (bus.status !== 'active') return bus
        
        // Very simple movement simulation
        const rad = (bus.heading * Math.PI) / 180
        const stepSize = 0.0005
        const newLat = bus.lat + Math.cos(rad) * stepSize
        const newLng = bus.lng + Math.sin(rad) * stepSize
        
        return {
          ...bus,
          lat: newLat,
          lng: newLng,
          heading: bus.heading + (Math.random() - 0.5) * 5 // Subtle heading drifts
        }
      }))
    }, 2000)
    
    return () => clearInterval(interval)
  }, [])

  // Map projection helpers (lat/lng to 0-100%)
  const projectX = (lng: number) => ((lng - ZIM_BOUNDS.minLng) / (ZIM_BOUNDS.maxLng - ZIM_BOUNDS.minLng)) * 100
  const projectY = (lat: number) => (1 - (lat - ZIM_BOUNDS.minLat) / (ZIM_BOUNDS.maxLat - ZIM_BOUNDS.minLat)) * 100

  return (
    <Card className="relative h-[650px] w-full border border-white/10 bg-sidebar/20 backdrop-blur-3xl overflow-hidden group shadow-2xl">
      {/* Map Background with Grid Overlay */}
      <div className="absolute inset-0 bg-[#070A13]">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Simplified Zimbabwe SVG Map Outline */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-12 opacity-5 pointer-events-none fill-accent/20 stroke-accent/40 stroke-[0.5]">
          <path d="M75,25 L85,35 L80,55 L70,75 L50,85 L30,80 L20,60 L15,40 L25,25 L50,15 Z" />
        </svg>

        {/* Cities / Points of Interest */}
        <div className="absolute" style={{ left: '60%', top: '25%' }}>
          <div className="flex flex-col items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-white/20 animate-ping absolute" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-1">Harare</span>
          </div>
        </div>
        <div className="absolute" style={{ left: '35%', top: '65%' }}>
          <div className="flex flex-col items-center">
             <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-1">Bulawayo</span>
          </div>
        </div>
      </div>

      {/* Control Overlays */}
      <div className="absolute top-6 left-6 z-20 space-y-3">
        <div className="glass border-white/5 p-1 rounded-xl flex gap-1 shadow-lg shadow-black/40">
          <button 
            onClick={() => setActiveLayer('streets')}
            className={cn(
              "p-2 rounded-lg text-xs font-bold transition-all",
              activeLayer === 'streets' ? "bg-accent text-primary" : "text-white/40 hover:text-white"
            )}
          >
            STREETS
          </button>
          <button 
            onClick={() => setActiveLayer('terrain')}
            className={cn(
              "p-2 rounded-lg text-xs font-bold transition-all",
              activeLayer === 'terrain' ? "bg-accent text-primary" : "text-white/40 hover:text-white"
            )}
          >
            TERRAIN
          </button>
        </div>
        
        <div className="glass border-white/5 p-4 rounded-xl space-y-3 shadow-lg shadow-black/40 w-48">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Live Fleet</span>
            <Badge variant="outline" className="text-[10px] font-bold border-accent/20 text-accent">5 ACTIVE</Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Signals</span>
              <span className="text-[10px] font-bold text-green-400">98.2% OK</span>
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-accent" 
                initial={{ width: 0 }} 
                animate={{ width: '98.2%' }} 
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bus Markers */}
      {buses.map((bus) => (
        <motion.button
          key={bus.id}
          className="absolute z-10 group/marker"
          style={{ 
            left: `${projectX(bus.lng)}%`, 
            top: `${projectY(bus.lat)}%` 
          }}
          onClick={() => setSelectedBus(bus)}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring' }}
        >
          {/* Signal Rings */}
          <div className="absolute -inset-4 rounded-full border border-accent/20 animate-ping [animation-duration:3s]" />
          <div className="absolute -inset-8 rounded-full border border-accent/10 animate-ping [animation-duration:5s]" />
          
          <div className={cn(
            "relative w-10 h-10 rounded-full border-2 transition-all duration-300 flex items-center justify-center shadow-lg",
            selectedBus?.id === bus.id 
              ? "bg-accent border-accent scale-125 rotate-0 z-20" 
              : "bg-primary border-accent/30 hover:border-accent hover:scale-110"
          )}
          style={{ transform: `rotate(${bus.heading}deg)` }}
          >
            <Bus 
              size={18} 
              className={selectedBus?.id === bus.id ? "text-primary" : "text-accent"} 
            />
            
            {/* Speed Label */}
            {bus.status === 'active' && (
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 backdrop-blur-md px-1.5 py-0.5 rounded text-[8px] font-black text-white/60 border border-white/10 group-hover/marker:opacity-100 transition-opacity">
                {Math.round(bus.speed)} KM/H
              </div>
            )}
          </div>
        </motion.button>
      ))}

      {/* Selected Bus Panel (Glass Sidebar Overlay) */}
      <AnimatePresence>
        {selectedBus && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="absolute top-6 right-6 bottom-6 w-96 z-30 bg-sidebar/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col gap-8"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">{selectedBus.plateNumber}</h2>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                   <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{selectedBus.status} UNIT</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedBus(null)}
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10"
              >
                <X size={20} className="text-white/60" />
              </button>
            </div>

            <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest block mb-1">Route</span>
                  <p className="text-sm font-semibold text-white">{selectedBus.route}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest block mb-1">Driver</span>
                  <p className="text-sm font-semibold text-white">{selectedBus.driver}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between px-2">
                   <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Telemetry</span>
                   <Activity size={14} className="text-accent" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col p-4 bg-white/5 rounded-2xl border border-white/5">
                    <Navigation size={16} className="text-accent mb-2" />
                    <span className="text-xl font-black text-white">{Math.round(selectedBus.speed)}</span>
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">KM/H SPEED</span>
                  </div>
                  <div className="flex flex-col p-4 bg-white/5 rounded-2xl border border-white/5">
                    <Navigation size={16} className="text-accent mb-2 rotate-45" />
                    <span className="text-xl font-black text-white">{selectedBus.heading}°</span>
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">BEARING</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-accent/5 border border-accent/20 rounded-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-accent" />
                  <span className="text-[12px] font-black text-accent uppercase tracking-widest">Fraud Detection Level</span>
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-sm font-bold text-white">LOW RISK</span>
                   <span className="text-sm font-bold text-accent">99.8% TRUST</span>
                </div>
                <div className="w-full bg-accent/10 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-accent" 
                    initial={{ width: 0 }} 
                    animate={{ width: '99.8%' }} 
                  />
                </div>
              </div>
            </div>

            <button className="w-full gold-gradient py-4 rounded-2xl font-black text-primary uppercase tracking-widest text-xs shadow-xl shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Establish Live Comms
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Map Legend (Bottom Right) */}
      <div className="absolute bottom-6 right-6 z-20 glass border-white/5 p-4 rounded-2xl shadow-xl shadow-black/40 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent" />
          <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Elite Service</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-400" />
          <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Standard</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Maintenance</span>
        </div>
      </div>
    </Card>
  )
}
