"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold">BlockVote</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/admin/login">
              <Button variant="ghost">Admin</Button>
            </Link>
            <Link href="/voter/login">
              <Button>Voter Login</Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
