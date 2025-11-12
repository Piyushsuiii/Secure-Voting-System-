"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Users, Vote, CheckCircle, TrendingUp } from "lucide-react"
import { AdminSidebar } from "@/components/navigation/AdminSidebar"
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs"
import { StatCard } from "@/components/ui/StatCard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import { useSession } from "@/lib/auth-client"

const voterActivityData = [
  { name: "Mon", votes: 45 },
  { name: "Tue", votes: 52 },
  { name: "Wed", votes: 48 },
  { name: "Thu", votes: 61 },
  { name: "Fri", votes: 55 },
  { name: "Sat", votes: 38 },
  { name: "Sun", votes: 42 },
]

const electionData = [
  { name: "Jan", elections: 4 },
  { name: "Feb", elections: 6 },
  { name: "Mar", elections: 5 },
  { name: "Apr", elections: 8 },
  { name: "May", elections: 7 },
  { name: "Jun", elections: 9 },
]

export default function AdminDashboard() {
  const router = useRouter()
  const { data: session, isPending } = useSession()

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/admin/login")
    }
  }, [session, isPending, router])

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

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <Breadcrumbs items={[{ label: "Dashboard" }]} />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome, {session.user.name}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Elections"
              value="24"
              icon={Vote}
              trend="+12%"
              delay={0}
            />
            <StatCard
              title="Active Voters"
              value="1,234"
              icon={Users}
              trend="+8%"
              delay={0.1}
            />
            <StatCard
              title="Votes Cast"
              value="892"
              icon={CheckCircle}
              trend="+23%"
              delay={0.2}
            />
            <StatCard
              title="Participation Rate"
              value="72%"
              icon={TrendingUp}
              trend="+5%"
              delay={0.3}
            />
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Voter Activity</CardTitle>
                  <CardDescription>Daily votes cast this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      votes: {
                        label: "Votes",
                        color: "hsl(var(--chart-1))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={voterActivityData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="name" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip />
                        <Bar dataKey="votes" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Election Trends</CardTitle>
                  <CardDescription>Elections created over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      elections: {
                        label: "Elections",
                        color: "hsl(var(--chart-2))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={electionData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="name" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="elections"
                          stroke="hsl(var(--chart-2))"
                          strokeWidth={3}
                          dot={{ r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}