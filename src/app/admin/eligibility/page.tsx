"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { AdminSidebar } from "@/components/navigation/AdminSidebar"
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, FileText, CheckCircle2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function EligibilityPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploaded, setUploaded] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (file) {
      // Simulate upload
      setTimeout(() => {
        setUploaded(true)
      }, 1000)
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <Breadcrumbs items={[
          { label: "Dashboard", href: "/admin/dashboard" },
          { label: "Voter Eligibility" }
        ]} />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-8">Voter Eligibility Management</h1>

          <div className="max-w-3xl space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Voter List</CardTitle>
                <CardDescription>Upload a CSV file containing eligible voter information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-2 border-dashed rounded-lg p-12 text-center hover:border-primary transition-colors">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <div className="space-y-2">
                    <Label htmlFor="file-upload" className="cursor-pointer">
                      <span className="text-primary hover:underline">Choose a file</span> or drag and drop
                    </Label>
                    <Input
                      id="file-upload"
                      type="file"
                      accept=".csv"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <p className="text-sm text-muted-foreground">CSV files only (max 10MB)</p>
                  </div>
                </div>

                {file && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 bg-accent rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-8 h-8 text-primary" />
                      <div>
                        <p className="font-medium">{file.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(file.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    {uploaded && (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    )}
                  </motion.div>
                )}

                {file && !uploaded && (
                  <Button onClick={handleUpload} className="w-full" size="lg">
                    Upload File
                  </Button>
                )}

                {uploaded && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900 dark:text-green-100">
                          File uploaded successfully!
                        </p>
                        <p className="text-sm text-green-700 dark:text-green-300">
                          234 voters added to the database
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>CSV Format Guidelines</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Required columns:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                    <li>voter_id (unique identifier)</li>
                    <li>email (voter email address)</li>
                    <li>full_name (voter full name)</li>
                    <li>department (optional)</li>
                  </ul>
                  <div className="mt-4 p-3 bg-muted rounded font-mono text-xs">
                    voter_id,email,full_name,department<br />
                    12345,john@example.com,John Doe,Engineering
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
