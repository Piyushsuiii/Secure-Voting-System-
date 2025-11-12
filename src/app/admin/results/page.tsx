"use client"

import { motion } from "framer-motion"
import { AdminSidebar } from "@/components/navigation/AdminSidebar"
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Users, TrendingUp } from "lucide-react"

const completedElections = [
  {
    id: 1,
    title: "Department Representative",
    date: "Feb 20, 2025",
    totalVotes: 456,
    winner: "Sarah Martinez",
    winnerVotes: 198,
    percentage: 43.4
  },
  {
    id: 2,
    title: "Class President 2025",
    date: "Jan 15, 2025",
    totalVotes: 389,
    winner: "Michael Chen",
    winnerVotes: 167,
    percentage: 42.9
  },
]

export default function ResultsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <Breadcrumbs items={[
          { label: "Dashboard", href: "/admin/dashboard" },
          { label: "Results" }
        ]} />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-8">Election Results</h1>

          <div className="space-y-6">
            {completedElections.map((election, index) => (
              <motion.div
                key={election.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{election.title}</CardTitle>
                        <CardDescription>{election.date}</CardDescription>
                      </div>
                      <Badge className="bg-blue-500">Completed</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                          <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Winner</p>
                          <p className="text-xl font-bold">{election.winner}</p>
                          <p className="text-sm text-muted-foreground">
                            {election.winnerVotes} votes ({election.percentage}%)
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                          <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Votes</p>
                          <p className="text-xl font-bold">{election.totalVotes}</p>
                          <p className="text-sm text-muted-foreground">Cast by voters</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Margin</p>
                          <p className="text-xl font-bold">+{election.percentage - 30}%</p>
                          <p className="text-sm text-muted-foreground">Leading margin</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}
