import React from 'react'
import { Button, Card, Badge } from '@blinkdotnew/ui'
import { Shield, Lock, Globe, Zap, ArrowRight, Bus } from 'lucide-react'
import { motion } from 'framer-motion'
import { blink } from '../lib/blink'

export function Login() {
  const handleLogin = () => {
    blink.auth.login(window.location.origin + '/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#070A13] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[100px] rounded-full animate-pulse [animation-delay:2s]" />
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10"
      >
        {/* Left Side: Brand Narrative */}
        <div className="flex flex-col justify-center space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl gold-gradient flex items-center justify-center shadow-2xl shadow-accent/20">
                <Shield className="text-primary" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">TransitCore</h1>
                <p className="text-[11px] font-black text-accent uppercase tracking-[0.3em] font-mono">ZW Empire</p>
              </div>
            </div>
            
            <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter leading-[0.9]">
              ELITE FLEET <br />
              <span className="text-accent italic">COMMAND</span> CENTER
            </h2>
            
            <p className="text-lg text-white/40 font-medium leading-relaxed max-w-md">
              The premium transport management empire for Zimbabwe. Real-time intelligence, automated logistics, and predictive analytics for the modern fleet.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 glass border-white/5 rounded-3xl space-y-3 hover:border-accent/20 transition-all group">
              <Globe className="text-accent group-hover:scale-110 transition-transform" size={24} />
              <p className="text-xs font-black text-white uppercase tracking-widest">Network-Wide Tracking</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Zimbabwe Corridors</p>
            </div>
            <div className="p-6 glass border-white/5 rounded-3xl space-y-3 hover:border-accent/20 transition-all group">
              <Zap className="text-accent group-hover:scale-110 transition-transform" size={24} />
              <p className="text-xs font-black text-white uppercase tracking-widest">Predictive Logic</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">AI Demand Engine</p>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Card */}
        <div className="flex items-center justify-center lg:justify-end">
          <Card className="w-full max-w-[460px] glass border-white/5 p-12 rounded-[48px] shadow-2xl space-y-10 relative overflow-hidden group">
            {/* Background texture for the card */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(45deg,#E7B008_1px,transparent_1px),linear-gradient(-45deg,#E7B008_1px,transparent_1px)] bg-[size:10px_10px]" />
            
            <div className="text-center space-y-4 relative z-10">
              <Badge className="bg-accent/10 text-accent border-accent/20 font-black px-4 py-1 uppercase tracking-widest text-[10px]">Imperial Access</Badge>
              <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">System Portal</h3>
              <p className="text-white/40 font-bold uppercase tracking-widest text-[11px]">Authorize via the imperial network</p>
            </div>

            <div className="space-y-6 relative z-10">
               <Button 
                onClick={handleLogin}
                className="w-full gold-gradient text-primary font-black uppercase tracking-widest text-sm py-8 rounded-[24px] shadow-2xl shadow-accent/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group/btn"
               >
                 Authorize Access
                 <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
               </Button>
               
               <div className="flex items-center gap-4 py-2">
                 <div className="h-[1px] flex-1 bg-white/5" />
                 <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Secure Handshake</span>
                 <div className="h-[1px] flex-1 bg-white/5" />
               </div>

               <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-accent" 
                        initial={{ width: 0 }} 
                        animate={{ width: '100%' }} 
                        transition={{ duration: 1, delay: i * 0.2, repeat: Infinity, repeatDelay: 2 }} 
                      />
                    </div>
                  ))}
               </div>
            </div>

            <div className="pt-8 text-center space-y-4 relative z-10">
              <div className="flex items-center justify-center gap-2 text-white/30">
                <Lock size={12} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">AES-256 Encryption Active</span>
              </div>
              <p className="text-[10px] text-white/20 font-medium">
                Access restricted to vetted TransitCore operatives. <br />
                Unauthorized entry will be tracked via GPS telemetry.
              </p>
            </div>

            {/* Decorative Bus Icon in background */}
            <Bus className="absolute -bottom-10 -left-10 text-accent/5 rotate-12" size={240} />
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
