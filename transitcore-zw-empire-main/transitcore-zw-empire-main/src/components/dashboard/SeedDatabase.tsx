import React, { useState } from 'react'
import { Button, toast } from '@blinkdotnew/ui'
import { Database, Zap } from 'lucide-react'
import { blink } from '../../lib/blink'
import { useAuth } from '../../hooks/useAuth'

export function SeedDatabase() {
  const { user } = useAuth()
  const [isSeeding, setIsSeeding] = useState(false)

  const seed = async () => {
    if (!user) return
    setIsSeeding(true)
    
    try {
      // 1. Seed Buses
      const buses = [
        { id: 'bus_1', plateNumber: 'TC-ZW-101', model: 'Scania Marcopolo', status: 'active', fuelLevel: 85, user_id: user.id, lastUpdated: new Date().toISOString() },
        { id: 'bus_2', plateNumber: 'TC-ZW-202', model: 'Yutong ZK6122H', status: 'active', fuelLevel: 92, user_id: user.id, lastUpdated: new Date().toISOString() },
        { id: 'bus_3', plateNumber: 'TC-ZW-303', model: 'Golden Dragon XML6127', status: 'active', fuelLevel: 45, user_id: user.id, lastUpdated: new Date().toISOString() },
        { id: 'bus_4', plateNumber: 'TC-ZW-404', model: 'Irizar i6', status: 'maintenance', fuelLevel: 10, user_id: user.id, lastUpdated: new Date().toISOString() },
        { id: 'bus_5', plateNumber: 'TC-ZW-505', model: 'Scania K410', status: 'idle', fuelLevel: 100, user_id: user.id, lastUpdated: new Date().toISOString() },
      ]
      
      await blink.db.buses.upsertMany(buses)

      // 2. Seed Drivers
      const drivers = [
        { id: 'driver_1', name: 'Tinashe Moyo', licenseNumber: 'LP-88291', status: 'active', phone: '+263 77 123 4567', user_id: user.id },
        { id: 'driver_2', name: 'Kuda Phiri', licenseNumber: 'LP-11203', status: 'active', phone: '+263 78 987 6543', user_id: user.id },
        { id: 'driver_3', name: 'Blessing Mutize', licenseNumber: 'LP-44567', status: 'active', phone: '+263 71 222 3333', user_id: user.id },
        { id: 'driver_4', name: 'Farai Zhou', licenseNumber: 'LP-99082', status: 'off-duty', phone: '+263 77 555 4444', user_id: user.id },
      ]
      
      await blink.db.drivers.upsertMany(drivers)

      // 3. Seed Routes
      const routes = [
        { id: 'route_1', name: 'Harare - Bulawayo Express', startLocation: 'Harare Central', endLocation: 'Bulawayo City', user_id: user.id },
        { id: 'route_2', name: 'Bulawayo - Vic Falls', startLocation: 'Bulawayo City', endLocation: 'Victoria Falls', user_id: user.id },
        { id: 'route_3', name: 'Mutare - Harare Corridor', startLocation: 'Mutare Main', endLocation: 'Harare Central', user_id: user.id },
      ]
      
      await blink.db.routes.upsertMany(routes)

      toast.success('Imperial Registry Seeded', { description: 'Empire data has been successfully initialized.' })
    } catch (error) {
      console.error(error)
      toast.error('Seeding Failed', { description: 'Could not initialize registry data.' })
    } finally {
      setIsSeeding(false)
    }
  }

  return (
    <Button 
      onClick={seed} 
      disabled={isSeeding}
      variant="ghost" 
      className="text-[10px] font-black text-white/20 hover:text-accent hover:bg-accent/10 uppercase tracking-widest gap-2"
    >
      <Database size={12} />
      {isSeeding ? 'Initialising...' : 'Seed Empire Registry'}
    </Button>
  )
}
