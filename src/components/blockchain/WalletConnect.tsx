"use client"

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Wallet, LogOut, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { supportedChains, DEFAULT_CHAIN } from '@/lib/blockchain/config'
import { Alert, AlertDescription } from '@/components/ui/alert'

export function WalletConnect() {
  const { address, isConnected, connector } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()

  const isOnSupportedChain = supportedChains.some(chain => chain.id === chainId)
  const currentChain = supportedChains.find(chain => chain.id === chainId)

  if (isConnected && address) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            Wallet Connected
          </CardTitle>
          <CardDescription>
            Connected to {connector?.name}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-1">Address:</p>
            <p className="text-sm text-muted-foreground font-mono break-all">
              {address}
            </p>
          </div>
          
          <div>
            <p className="text-sm font-medium mb-2">Network:</p>
            {isOnSupportedChain ? (
              <Badge variant="default" className="bg-green-100 text-green-800">
                {currentChain?.name}
              </Badge>
            ) : (
              <div className="space-y-2">
                <Badge variant="destructive">
                  Unsupported Network
                </Badge>
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Please switch to a supported network to use the voting system.
                  </AlertDescription>
                </Alert>
                <Button 
                  onClick={() => switchChain({ chainId: DEFAULT_CHAIN.id })}
                  size="sm"
                  variant="outline"
                >
                  Switch to {DEFAULT_CHAIN.name}
                </Button>
              </div>
            )}
          </div>

          <Button 
            onClick={() => disconnect()} 
            variant="outline" 
            className="w-full"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Disconnect Wallet
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="w-5 h-5" />
          Connect Wallet
        </CardTitle>
        <CardDescription>
          Connect your Web3 wallet to participate in blockchain voting
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            You need a Web3 wallet (like MetaMask) to vote on the blockchain.
          </AlertDescription>
        </Alert>
        
        {connectors.map((connector) => (
          <Button
            key={connector.uid}
            onClick={() => connect({ connector })}
            disabled={isPending}
            variant="outline"
            className="w-full justify-start"
          >
            <Wallet className="w-4 h-4 mr-2" />
            {connector.name}
            {isPending && ' (Connecting...)'}
          </Button>
        ))}
        
        <div className="text-xs text-muted-foreground mt-4">
          <p className="font-medium mb-1">Supported Networks:</p>
          <ul className="space-y-1">
            {supportedChains.map(chain => (
              <li key={chain.id}>• {chain.name}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
