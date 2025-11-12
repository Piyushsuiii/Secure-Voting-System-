"use client"

import { useRouter } from "next/navigation"
import { useEffect, ReactNode } from "react"
import { useSession } from "@/lib/auth-client"

interface ProtectedRouteProps {
  children: ReactNode
  redirectTo: string
}

export function ProtectedRoute({ children, redirectTo }: ProtectedRouteProps) {
  const router = useRouter()
  const { data: session, isPending } = useSession()

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push(redirectTo)
    }
  }, [session, isPending, router, redirectTo])

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session?.user) {
    return null
  }

  return <>{children}</>
}
