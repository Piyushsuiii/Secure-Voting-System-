import { readContract, writeContract, waitForTransactionReceipt } from '@wagmi/core'
import { decodeEventLog } from 'viem'
import { wagmiConfig, VOTING_CONTRACT_ABI, CONTRACT_ADDRESSES, GAS_SETTINGS } from './config'
import { sepolia, polygonMumbai } from 'wagmi/chains'

export interface ElectionData {
  id: number
  name: string
  candidates: string[]
  startTime: number
  endTime: number
  active: boolean
  voterCount: number
}

export interface VoteResult {
  transactionHash: string
  voteHash: string
  blockNumber: number
  timestamp: number
}

export interface ElectionResults {
  candidates: string[]
  voteCounts: number[]
  totalVotes: number
}

export class VotingService {
  private chainId: number

  constructor(chainId: number = sepolia.id) {
    this.chainId = chainId
  }

  private getContractAddress(): `0x${string}` {
    const address = CONTRACT_ADDRESSES[this.chainId as keyof typeof CONTRACT_ADDRESSES]
    if (!address || address === '0x0000000000000000000000000000000000000000') {
      throw new Error(`Contract not deployed on chain ${this.chainId}`)
    }
    return address as `0x${string}`
  }

  // Admin Functions
  async createElection(
    name: string,
    candidates: string[],
    startTime: number,
    endTime: number
  ): Promise<{ transactionHash: string; electionId: number }> {
    try {
      const hash = await writeContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'createElection',
        args: [name, candidates, BigInt(startTime), BigInt(endTime)],
        ...GAS_SETTINGS,
      })

      const receipt = await waitForTransactionReceipt(wagmiConfig, { hash })
      
      // Parse the ElectionCreated event to get the election ID
      let electionId = 0
      for (const log of receipt.logs) {
        try {
          const decoded = decodeEventLog({
            abi: VOTING_CONTRACT_ABI,
            data: log.data,
            topics: log.topics,
          })
          
          if (decoded.eventName === 'ElectionCreated') {
            electionId = Number(decoded.args.electionId)
            break
          }
        } catch {
          continue
        }
      }

      return {
        transactionHash: hash,
        electionId
      }
    } catch (error) {
      console.error('Error creating election:', error)
      throw new Error('Failed to create election on blockchain')
    }
  }

  async authorizeVoter(voterAddress: string): Promise<string> {
    try {
      const hash = await writeContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'authorizeVoter',
        args: [voterAddress as `0x${string}`],
        ...GAS_SETTINGS,
      })

      await waitForTransactionReceipt(wagmiConfig, { hash })
      return hash
    } catch (error) {
      console.error('Error authorizing voter:', error)
      throw new Error('Failed to authorize voter on blockchain')
    }
  }

  async authorizeMultipleVoters(voterAddresses: string[]): Promise<string> {
    try {
      const hash = await writeContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'authorizeMultipleVoters',
        args: [voterAddresses as `0x${string}`[]],
        ...GAS_SETTINGS,
      })

      await waitForTransactionReceipt(wagmiConfig, { hash })
      return hash
    } catch (error) {
      console.error('Error authorizing multiple voters:', error)
      throw new Error('Failed to authorize voters on blockchain')
    }
  }

  async endElection(electionId: number): Promise<string> {
    try {
      const hash = await writeContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'endElection',
        args: [BigInt(electionId)],
        ...GAS_SETTINGS,
      })

      await waitForTransactionReceipt(wagmiConfig, { hash })
      return hash
    } catch (error) {
      console.error('Error ending election:', error)
      throw new Error('Failed to end election on blockchain')
    }
  }

  // Voter Functions
  async castVote(electionId: number, candidateIndex: number): Promise<VoteResult> {
    try {
      const hash = await writeContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'castVote',
        args: [BigInt(electionId), BigInt(candidateIndex)],
        ...GAS_SETTINGS,
      })

      const receipt = await waitForTransactionReceipt(wagmiConfig, { hash })
      
      // Parse the VoteCast event to get the vote hash
      let voteHash = ''
      for (const log of receipt.logs) {
        try {
          const decoded = decodeEventLog({
            abi: VOTING_CONTRACT_ABI,
            data: log.data,
            topics: log.topics,
          })
          
          if (decoded.eventName === 'VoteCast') {
            voteHash = decoded.args.voteHash
            break
          }
        } catch {
          continue
        }
      }

      return {
        transactionHash: hash,
        voteHash,
        blockNumber: Number(receipt.blockNumber),
        timestamp: Math.floor(Date.now() / 1000)
      }
    } catch (error) {
      console.error('Error casting vote:', error)
      throw new Error('Failed to cast vote on blockchain')
    }
  }

  // Read Functions
  async getElectionInfo(electionId: number): Promise<ElectionData> {
    try {
      const result = await readContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'getElectionInfo',
        args: [BigInt(electionId)],
      }) as [string, string[], bigint, bigint, boolean, bigint]

      return {
        id: electionId,
        name: result[0],
        candidates: result[1],
        startTime: Number(result[2]),
        endTime: Number(result[3]),
        active: result[4],
        voterCount: Number(result[5])
      }
    } catch (error) {
      console.error('Error getting election info:', error)
      throw new Error('Failed to get election info from blockchain')
    }
  }

  async getElectionResults(electionId: number): Promise<ElectionResults> {
    try {
      const result = await readContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'getElectionResults',
        args: [BigInt(electionId)],
      }) as [string[], bigint[], bigint]

      return {
        candidates: result[0],
        voteCounts: result[1].map(count => Number(count)),
        totalVotes: Number(result[2])
      }
    } catch (error) {
      console.error('Error getting election results:', error)
      throw new Error('Failed to get election results from blockchain')
    }
  }

  async verifyVote(voteHash: string): Promise<{
    exists: boolean
    electionId: number
    candidate: string
    timestamp: number
  }> {
    try {
      const result = await readContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'verifyVote',
        args: [voteHash as `0x${string}`],
      }) as [boolean, bigint, string, bigint]

      return {
        exists: result[0],
        electionId: Number(result[1]),
        candidate: result[2],
        timestamp: Number(result[3])
      }
    } catch (error) {
      console.error('Error verifying vote:', error)
      throw new Error('Failed to verify vote on blockchain')
    }
  }

  async hasVoted(electionId: number, voterAddress: string): Promise<boolean> {
    try {
      const result = await readContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'hasVoted',
        args: [BigInt(electionId), voterAddress as `0x${string}`],
      }) as boolean

      return result
    } catch (error) {
      console.error('Error checking if voted:', error)
      return false
    }
  }

  async isAuthorizedVoter(voterAddress: string): Promise<boolean> {
    try {
      const result = await readContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'isAuthorizedVoter',
        args: [voterAddress as `0x${string}`],
      }) as boolean

      return result
    } catch (error) {
      console.error('Error checking voter authorization:', error)
      return false
    }
  }

  async getElectionCount(): Promise<number> {
    try {
      const result = await readContract(wagmiConfig, {
        address: this.getContractAddress(),
        abi: VOTING_CONTRACT_ABI,
        functionName: 'getElectionCount',
      }) as bigint

      return Number(result)
    } catch (error) {
      console.error('Error getting election count:', error)
      return 0
    }
  }
}

// Export singleton instance
export const votingService = new VotingService()
