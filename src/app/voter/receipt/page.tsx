"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Download, Hash, Calendar, User, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface VoteReceiptData {
  transactionHash: string
  voteHash: string
  blockNumber: number
  timestamp: number
  candidate: string
  election: string
}

export default function ReceiptPage() {
  const [receiptData, setReceiptData] = useState<VoteReceiptData | null>(null)

  useEffect(() => {
    // Get vote result from localStorage (stored during voting)
    const storedResult = localStorage.getItem('voteResult')
    if (storedResult) {
      setReceiptData(JSON.parse(storedResult))
    }
  }, [])

  if (!receiptData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <main className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">No Receipt Found</h1>
            <p className="text-muted-foreground mb-6">
              No voting receipt was found. Please make sure you have cast a vote.
            </p>
            <Link href="/voter/dashboard">
              <Button>Return to Dashboard</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 mb-4"
            >
              <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
            </motion.div>
            <h1 className="text-4xl font-bold mb-2">Vote Recorded Successfully!</h1>
            <p className="text-muted-foreground">Your vote has been securely recorded on the blockchain</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Vote Receipt</CardTitle>
              <CardDescription>Save this information to verify your vote later</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-accent rounded-lg">
                <Hash className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium mb-1">Transaction Hash</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground font-mono break-all">
                      {receiptData.transactionHash}
                    </p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => window.open(`https://sepolia.etherscan.io/tx/${receiptData.transactionHash}`, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-accent rounded-lg">
                <Hash className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium mb-1">Vote Hash (for verification)</p>
                  <p className="text-sm text-muted-foreground font-mono break-all">
                    {receiptData.voteHash}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Block Number</p>
                    <Badge variant="secondary">#{receiptData.blockNumber.toLocaleString()}</Badge>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Timestamp</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(receiptData.timestamp * 1000).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Candidate</p>
                    <Badge variant="default">{receiptData.candidate}</Badge>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Election</p>
                    <p className="text-sm text-muted-foreground">{receiptData.election}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <Button className="w-full" variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Receipt
                </Button>
                <div className="flex gap-3">
                  <Link href="/voter/verify" className="flex-1">
                    <Button className="w-full" variant="outline">
                      Verify Vote
                    </Button>
                  </Link>
                  <Link href="/voter/dashboard" className="flex-1">
                    <Button className="w-full">
                      Back to Dashboard
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
