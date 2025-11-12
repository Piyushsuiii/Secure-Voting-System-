"use client"

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { votingService } from '@/lib/blockchain/voting-service'
import { toast } from 'sonner'
import { Plus, Users, Calendar } from 'lucide-react'

export function AdminPanel() {
  const { address, isConnected } = useAccount()
  const [isLoading, setIsLoading] = useState(false)
  
  // Election creation state
  const [electionName, setElectionName] = useState('')
  const [candidates, setCandidates] = useState(['', '', ''])
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  
  // Voter authorization state
  const [voterAddress, setVoterAddress] = useState('')
  const [multipleVoters, setMultipleVoters] = useState('')

  const addCandidate = () => {
    setCandidates([...candidates, ''])
  }

  const updateCandidate = (index: number, value: string) => {
    const newCandidates = [...candidates]
    newCandidates[index] = value
    setCandidates(newCandidates)
  }

  const removeCandidate = (index: number) => {
    if (candidates.length > 2) {
      setCandidates(candidates.filter((_, i) => i !== index))
    }
  }

  const handleCreateElection = async () => {
    if (!electionName || !startDate || !endDate) {
      toast.error('Please fill in all election details')
      return
    }

    const validCandidates = candidates.filter(c => c.trim() !== '')
    if (validCandidates.length < 2) {
      toast.error('Please provide at least 2 candidates')
      return
    }

    setIsLoading(true)
    try {
      const startTime = Math.floor(new Date(startDate).getTime() / 1000)
      const endTime = Math.floor(new Date(endDate).getTime() / 1000)
      
      const result = await votingService.createElection(
        electionName,
        validCandidates,
        startTime,
        endTime
      )
      
      toast.success(`Election created! ID: ${result.electionId}`)
      
      // Reset form
      setElectionName('')
      setCandidates(['', '', ''])
      setStartDate('')
      setEndDate('')
    } catch (error) {
      console.error('Error creating election:', error)
      toast.error('Failed to create election')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAuthorizeSingleVoter = async () => {
    if (!voterAddress.trim()) {
      toast.error('Please enter a voter address')
      return
    }

    setIsLoading(true)
    try {
      await votingService.authorizeVoter(voterAddress.trim())
      toast.success('Voter authorized successfully!')
      setVoterAddress('')
    } catch (error) {
      console.error('Error authorizing voter:', error)
      toast.error('Failed to authorize voter')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAuthorizeMultipleVoters = async () => {
    const addresses = multipleVoters
      .split('\n')
      .map(addr => addr.trim())
      .filter(addr => addr !== '')

    if (addresses.length === 0) {
      toast.error('Please enter at least one voter address')
      return
    }

    setIsLoading(true)
    try {
      await votingService.authorizeMultipleVoters(addresses)
      toast.success(`${addresses.length} voters authorized successfully!`)
      setMultipleVoters('')
    } catch (error) {
      console.error('Error authorizing voters:', error)
      toast.error('Failed to authorize voters')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <Alert>
        <AlertDescription>
          Please connect your wallet to access admin functions.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Badge variant="outline">Admin Panel</Badge>
        <span className="text-sm text-muted-foreground">
          Connected: {address?.slice(0, 6)}...{address?.slice(-4)}
        </span>
      </div>

      {/* Create Election */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Create Election
          </CardTitle>
          <CardDescription>
            Deploy a new election to the blockchain
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="election-name">Election Name</Label>
            <Input
              id="election-name"
              placeholder="Student Body President 2025"
              value={electionName}
              onChange={(e) => setElectionName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Candidates</Label>
            {candidates.map((candidate, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  placeholder={`Candidate ${index + 1}`}
                  value={candidate}
                  onChange={(e) => updateCandidate(index, e.target.value)}
                />
                {candidates.length > 2 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeCandidate(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addCandidate}>
              <Plus className="w-4 h-4 mr-2" />
              Add Candidate
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date & Time</Label>
              <Input
                id="start-date"
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">End Date & Time</Label>
              <Input
                id="end-date"
                type="datetime-local"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <Button 
            onClick={handleCreateElection} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Creating Election...' : 'Create Election'}
          </Button>
        </CardContent>
      </Card>

      <Separator />

      {/* Authorize Voters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Authorize Voters
          </CardTitle>
          <CardDescription>
            Grant voting permissions to wallet addresses
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Single Voter */}
          <div className="space-y-2">
            <Label htmlFor="voter-address">Single Voter Address</Label>
            <div className="flex gap-2">
              <Input
                id="voter-address"
                placeholder="0x742d35Cc6634C0532925a3b8D4C9db96590e4CAb"
                value={voterAddress}
                onChange={(e) => setVoterAddress(e.target.value)}
                className="font-mono"
              />
              <Button 
                onClick={handleAuthorizeSingleVoter} 
                disabled={isLoading}
              >
                Authorize
              </Button>
            </div>
          </div>

          <Separator />

          {/* Multiple Voters */}
          <div className="space-y-2">
            <Label htmlFor="multiple-voters">Multiple Voter Addresses</Label>
            <textarea
              id="multiple-voters"
              className="w-full min-h-[120px] p-3 border rounded-md font-mono text-sm"
              placeholder="0x742d35Cc6634C0532925a3b8D4C9db96590e4CAb&#10;0x8ba1f109551bD432803012645Hac136c22C177e9&#10;0x..."
              value={multipleVoters}
              onChange={(e) => setMultipleVoters(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Enter one address per line
            </p>
            <Button 
              onClick={handleAuthorizeMultipleVoters} 
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Authorizing Voters...' : 'Authorize All Voters'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
