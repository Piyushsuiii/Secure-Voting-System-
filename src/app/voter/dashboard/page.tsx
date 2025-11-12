"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Calendar, Clock, Vote, CheckCircle2, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { authClient, useSession } from "@/lib/auth-client"
import { toast } from "sonner"

const elections = [
  {
    id: 1,
    title: "Student Body President 2025",
    description: "Vote for the next student body president to represent all students.",
    startDate: "2025-03-01",
    endDate: "2025-03-07",
    status: "active",
    hasVoted: false
  },
  {
    id: 2,
    title: "Department Representative",
    description: "Select your department's representative for the academic council.",
    startDate: "2025-02-15",
    endDate: "2025-02-20",
    status: "active",
    hasVoted: false
  },
  {
    id: 3,
    title: "Club Leadership Election",
    description: "Choose the next leaders for the student clubs and organizations.",
    startDate: "2025-04-01",
    endDate: "2025-04-05",
    status: "upcoming",
    hasVoted: false
  },
]

export default function VoterDashboard() {
  const router = useRouter()
  const { data: session, isPending, refetch } = useSession()

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/voter/login")
    }
  }, [session, isPending, router])

  const handleSignOut = async () => {
    const token = localStorage.getItem("bearer_token")
    
    const { error } = await authClient.signOut({
      fetchOptions: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    })
    
    if (error?.code) {
      toast.error("Failed to sign out")
    } else {
      localStorage.removeItem("bearer_token")
      refetch()
      router.push("/")
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500">Active</Badge>
      case "completed":
        return <Badge className="bg-blue-500">Completed</Badge>
      case "upcoming":
        return <Badge variant="outline">Upcoming</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <nav className="border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Voter Portal</h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                {session.user.email}
              </span>
              <Link href="/voter/verify">
                <Button variant="outline">Verify Vote</Button>
              </Link>
              <Button variant="ghost" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-2">Welcome, {session.user.name}!</h1>
          <p className="text-muted-foreground mb-8">View and participate in available elections</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {elections.map((election, index) => (
              <motion.div
                key={election.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-xl">{election.title}</CardTitle>
                      {getStatusBadge(election.status)}
                    </div>
                    <CardDescription>{election.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>Starts: {new Date(election.startDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>Ends: {new Date(election.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {election.hasVoted ? (
                      <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-green-900 dark:text-green-100">
                          You have voted
                        </span>
                      </div>
                    ) : election.status === "active" ? (
                      <Link href={`/voter/vote/${election.id}`}>
                        <Button className="w-full">
                          <Vote className="w-4 h-4 mr-2" />
                          Cast Your Vote
                        </Button>
                      </Link>
                    ) : (
                      <Button className="w-full" disabled>
                        {election.status === "upcoming" ? "Not Started" : "Election Ended"}
                      </Button>
                    )}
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