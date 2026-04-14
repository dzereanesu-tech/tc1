import React from 'react'
import { 
  createRouter, 
  createRoute, 
  createRootRoute, 
  RouterProvider, 
  Outlet, 
  Navigate 
} from '@tanstack/react-router'
import { lazy, Suspense } from 'react'
import { useAuth } from './hooks/useAuth'
import { LoadingOverlay } from '@blinkdotnew/ui'
import SkeletonPage from './components/SkeletonPage'
import type { RouteObject } from '@tanstack/react-router'



// --- Protected Route Wrapper ---
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#070A13] flex items-center justify-center">
        <LoadingOverlay className="bg-transparent" />
        <div className="animate-pulse flex flex-col items-center gap-4">
           <div className="w-12 h-12 rounded-2xl gold-gradient shadow-2xl shadow-accent/20" />
           <span className="text-[10px] font-black text-accent uppercase tracking-[0.3em] font-mono">Authorizing Empire Access</span>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/" />
  }

  return <>{children}</>
}

// --- Route Definitions ---
const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => {
    const { user, isLoading } = useAuth()
    if (isLoading) return null
    if (user) return <Navigate to="/dashboard" />
    return <Login />
  },
})

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  ),
})

const fleetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/fleet',
  component: () => (
    <ProtectedRoute>
      <Fleet />
    </ProtectedRoute>
  ),
})

const driversRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/drivers',
  component: () => (
    <ProtectedRoute>
      <Drivers />
    </ProtectedRoute>
  ),
})

const routesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/routes',
  component: () => (
    <ProtectedRoute>
      <RoutePlanner />
    </ProtectedRoute>
  ),
})

const tripsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/trips',
  component: () => (
    <ProtectedRoute>
      <Trips />
    </ProtectedRoute>
  ),
})

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/analytics',
  component: () => (
    <ProtectedRoute>
      <Analytics />
    </ProtectedRoute>
  ),
})

const maintenanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/maintenance',
  component: () => (
    <ProtectedRoute>
      <Maintenance />
    </ProtectedRoute>
  ),
})

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: () => (
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  ),
})

const routeTree = rootRoute.addChildren([
  indexRoute, 
  dashboardRoute, 
  fleetRoute, 
  driversRoute,
  routesRoute,
  tripsRoute,
  analyticsRoute,
  maintenanceRoute,
  settingsRoute
])

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export default function App() {
  return <RouterProvider router={router} />
}
