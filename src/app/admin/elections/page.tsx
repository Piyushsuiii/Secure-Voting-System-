"use client"

import { motion } from "framer-motion"
import { AdminSidebar } from "@/components/navigation/AdminSidebar"
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Vote, Hash } from "lucide-react"

export default function ElectionDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <Breadcrumbs items={[
          { label: "Dashboard", href: "/admin/dashboard" },
          { label: "Elections", href: "/admin/elections" },
          { label: "Election Details" }
        ]} />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Student Body President 2025</h1>
              <Badge className="bg-green-500">Active</Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Election Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Duration</p>
                    <p className="text-sm text-muted-foreground">
                      March 1, 2025 - March 7, 2025
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Eligible Voters</p>
                    <p className="text-sm text-muted-foreground">500 voters</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Vote className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Votes Cast</p>
                    <p className="text-sm text-muted-foreground">234 votes (46.8%)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Blockchain Information</CardTitle>
                <CardDescription>Immutable election record</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium">Smart Contract Address</p>
                    <p className="text-sm text-muted-foreground font-mono break-all">
                      0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium">Block Number</p>
                    <p className="text-sm text-muted-foreground">
                      #15,234,567
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium">Transaction Hash</p>
                    <p className="text-sm text-muted-foreground font-mono break-all">
                      0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Candidates</CardTitle>
              <CardDescription>Current vote distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Alice Johnson", votes: 98, percentage: 41.9 },
                  { name: "Bob Smith", votes: 87, percentage: 37.2 },
                  { name: "Carol Williams", votes: 49, percentage: 20.9 },
                ].map((candidate, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{candidate.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {candidate.votes} votes ({candidate.percentage}%)
                      </span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${candidate.percentage}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
