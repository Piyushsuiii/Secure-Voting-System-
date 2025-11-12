"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, Vote, Users, BarChart3, Settings, LogOut, FileUp, List } from "lucide-react"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
  { icon: Vote, label: "Create Election", href: "/admin/create-election" },
  { icon: FileUp, label: "Voter Eligibility", href: "/admin/eligibility" },
  { icon: List, label: "Elections", href: "/admin/elections" },
  { icon: BarChart3, label: "Results", href: "/admin/results" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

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
      router.push("/")
    }
  }

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-64 border-r bg-card h-screen sticky top-0 flex flex-col"
    >
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold">Admin Portal</h2>
        <p className="text-sm text-muted-foreground">Manage Elections</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </motion.div>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t">
        <motion.button
          whileHover={{ x: 4 }}
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-accent w-full text-left"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </motion.button>
      </div>
    </motion.aside>
  )
}