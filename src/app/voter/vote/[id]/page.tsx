"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Vote, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { WalletConnect } from "@/components/blockchain/WalletConnect"
import { useAccount } from 'wagmi'
import { votingService } from '@/lib/blockchain/voting-service'
import { toast } from "sonner"

const candidates = [
  {
    id: 1,
    name: "Alice Johnson",
    description: "Experienced leader focused on student welfare and campus improvements.",
    platform: "Better facilities, more student events, increased transparency"
  },
  {
    id: 2,
    name: "Bob Smith",
    description: "Innovative thinker committed to sustainability and digital transformation.",
    platform: "Green campus, tech upgrades, mental health support"
  },
  {
    id: 3,
    name: "Carol Williams",
    description: "Passionate advocate for diversity, inclusion, and academic excellence.",
    platform: "Inclusive policies, academic support, career development"
  },
]

export default function VotePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { address, isConnected } = useAccount()
  const [selectedCandidate, setSelectedCandidate] = useState<string>("")
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isVoting, setIsVoting] = useState(false)
  const [hasVoted, setHasVoted] = useState(false)
  const [isAuthorized, setIsAuthorized] = useState(false)

  const electionId = parseInt(params.id) || 0

  useEffect(() => {
    if (address && isConnected) {
      checkVotingStatus()
    }
  }, [address, isConnected])

  const checkVotingStatus = async () => {
    if (!address) return
    
    try {
      const [voted, authorized] = await Promise.all([
        votingService.hasVoted(electionId, address),
        votingService.isAuthorizedVoter(address)
      ])
      
      setHasVoted(voted)
      setIsAuthorized(authorized)
    } catch (error) {
      console.error('Error checking voting status:', error)
    }
  }

  const handleVoteClick = () => {
    if (!isConnected) {
      toast.error("Please connect your wallet to vote")
      return
    }
    
    if (!isAuthorized) {
      toast.error("You are not authorized to vote in this election")
      return
    }
    
    if (hasVoted) {
      toast.error("You have already voted in this election")
      return
    }
    
    if (selectedCandidate) {
      setShowConfirmation(true)
    }
  }

  const handleConfirmVote = async () => {
    if (!address || !selectedCandidate) return
    
    setIsVoting(true)
    
    try {
      const candidateIndex = parseInt(selectedCandidate) - 1
      const result = await votingService.castVote(electionId, candidateIndex)
      
      toast.success("Vote cast successfully!")
      
      // Store vote result for receipt
      localStorage.setItem('voteResult', JSON.stringify({
        transactionHash: result.transactionHash,
        voteHash: result.voteHash,
        blockNumber: result.blockNumber,
        timestamp: result.timestamp,
        candidate: candidates[candidateIndex].name,
        election: "Student Body President 2025"
      }))
      
      setShowConfirmation(false)
      router.push("/voter/receipt")
    } catch (error) {
      console.error('Error casting vote:', error)
      toast.error("Failed to cast vote. Please try again.")
    } finally {
      setIsVoting(false)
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
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-2">Student Body President 2025</h1>
          <p className="text-muted-foreground mb-8">Select your preferred candidate</p>

          {!isConnected && (
            <div className="mb-6 flex justify-center">
              <WalletConnect />
            </div>
          )}

          {isConnected && !isAuthorized && (
            <Alert className="mb-6">
              <Wallet className="h-4 w-4" />
              <AlertDescription>
                Your wallet address is not authorized to vote in this election. Please contact the administrator.
              </AlertDescription>
            </Alert>
          )}

          {isConnected && hasVoted && (
            <Alert className="mb-6">
              <Vote className="h-4 w-4" />
              <AlertDescription>
                You have already cast your vote in this election. Thank you for participating!
              </AlertDescription>
            </Alert>
          )}

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Cast Your Vote</CardTitle>
              <CardDescription>Your vote is anonymous and will be recorded on the blockchain</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate}>
                <div className="space-y-4">
                  {candidates.map((candidate, index) => (
                    <motion.div
                      key={candidate.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="flex items-start space-x-4 p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                        <RadioGroupItem value={candidate.id.toString()} id={`candidate-${candidate.id}`} />
                        <Label
                          htmlFor={`candidate-${candidate.id}`}
                          className="flex-1 cursor-pointer"
                        >
                          <h3 className="font-semibold text-lg mb-1">{candidate.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{candidate.description}</p>
                          <p className="text-xs text-muted-foreground">
                            <span className="font-medium">Platform:</span> {candidate.platform}
                          </p>
                        </Label>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="w-full"
            disabled={!selectedCandidate || !isConnected || !isAuthorized || hasVoted}
            onClick={handleVoteClick}
          >
            <Vote className="w-5 h-5 mr-2" />
            {!isConnected ? "Connect Wallet to Vote" : 
             !isAuthorized ? "Not Authorized" :
             hasVoted ? "Already Voted" : "Submit Vote"}
          </Button>
        </motion.div>
      </main>

      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Your Vote</DialogTitle>
            <DialogDescription>
              Are you sure you want to vote for{" "}
              <span className="font-semibold text-foreground">
                {candidates.find(c => c.id.toString() === selectedCandidate)?.name}
              </span>
              ? This vote will be recorded on the blockchain and cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <Alert>
              <Wallet className="h-4 w-4" />
              <AlertDescription>
                <strong>Blockchain Transaction:</strong> Your vote will be submitted as a transaction to the blockchain. 
                You may need to pay a small gas fee and confirm the transaction in your wallet.
              </AlertDescription>
            </Alert>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmation(false)} disabled={isVoting}>
              Cancel
            </Button>
            <Button onClick={handleConfirmVote} disabled={isVoting}>
              {isVoting ? "Submitting to Blockchain..." : "Confirm Vote"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
