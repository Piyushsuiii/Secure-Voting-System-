"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Link from "next/link"
import { Search, CheckCircle2, AlertCircle, ArrowLeft, Hash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { votingService } from '@/lib/blockchain/voting-service'
import { toast } from "sonner"

interface VerificationResult {
  exists: boolean
  electionId: number
  candidate: string
  timestamp: number
}

export default function VerifyPage() {
  const [voteHash, setVoteHash] = useState("")
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleVerify = async () => {
    if (!voteHash.trim()) {
      toast.error("Please enter a vote hash")
      return
    }

    setLoading(true)
    setError(null)
    setVerificationResult(null)

    try {
      const result = await votingService.verifyVote(voteHash.trim())
      setVerificationResult(result)
      
      if (!result.exists) {
        setError("Vote hash not found. Please check the hash and try again.")
      }
    } catch (error) {
      console.error('Error verifying vote:', error)
      setError("Failed to verify vote. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <nav className="border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <Link href="/voter/dashboard">
            <Button variant="ghost">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-2">Verify Your Vote</h1>
          <p className="text-muted-foreground mb-8">
            Enter your vote hash to verify your vote on the blockchain
          </p>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Vote Verification</CardTitle>
              <CardDescription>
                Use the vote hash from your vote receipt to verify your vote
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hash">Vote Hash</Label>
                <Input
                  id="hash"
                  placeholder="0x1a2b3c4d5e6f..."
                  value={voteHash}
                  onChange={(e) => setVoteHash(e.target.value)}
                  className="font-mono"
                />
              </div>

              <Button
                className="w-full"
                onClick={handleVerify}
                disabled={!voteHash || loading}
              >
                <Search className="w-4 h-4 mr-2" />
                {loading ? "Verifying..." : "Verify Vote"}
              </Button>
            </CardContent>
          </Card>

          {error && (
            <Alert className="mb-6" variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {verificationResult?.exists && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-green-500">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-green-900 dark:text-green-100">
                        Vote Verified Successfully!
                      </h3>
                      <p className="text-sm text-green-700 dark:text-green-300 mb-4">
                        Your vote has been confirmed on the blockchain and is securely recorded.
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex gap-2">
                          <span className="font-medium">Election ID:</span>
                          <Badge variant="secondary">#{verificationResult.electionId}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-medium">Candidate:</span>
                          <Badge variant="default">{verificationResult.candidate}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-medium">Timestamp:</span>
                          <span className="text-muted-foreground">
                            {new Date(verificationResult.timestamp * 1000).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <span className="font-medium">Status:</span>
                          <span className="text-green-600 dark:text-green-400">Confirmed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
