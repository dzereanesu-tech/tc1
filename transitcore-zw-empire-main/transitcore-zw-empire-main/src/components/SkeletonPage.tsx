import React from 'react'
import { Skeleton } from '@blinkdotnew/ui'

export default function SkeletonPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/50 to-slate-950 animate-pulse">
      <div className="glass max-w-7xl mx-auto p-8">
        <div className="flex items-center gap-4 mb-8">
          <Skeleton className="h-12 w-12 rounded-2xl gold-gradient" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-48 bg-accent/10" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 glass-gold rounded-3xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="h-96 rounded-3xl glass" />
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4 rounded-xl" />
            <Skeleton className="h-64 rounded-3xl glass" />
          </div>
        </div>
      </div>
    </div>
  )
}
