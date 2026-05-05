"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"

interface LoginPageProps {
  onLogin: (email: string, tenant: string) => void
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [tenant, setTenant] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password || !tenant) return

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      onLogin(email, tenant)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-[#0c0c0c] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#00d4c8] mb-4">
            <span className="text-xl font-bold text-black">S</span>
          </div>
          <h1 className="text-3xl font-semibold font-[var(--font-heading)] tracking-tight text-white">
            Seraph Suite
          </h1>
          <p className="text-zinc-500 mt-1">Enterprise Resource Planning</p>
        </div>

        {/* Login card */}
        <div className="border border-zinc-800 rounded-xl bg-[#161616] p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="tenant" className="text-sm font-medium text-zinc-300 block mb-2">
                Tenant / Company
              </label>
              <Input
                id="tenant"
                placeholder="Acme Corp"
                value={tenant}
                onChange={(e) => setTenant(e.target.value)}
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 h-11 focus:border-[#00d4c8]/50 focus:ring-[#00d4c8]/20"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium text-zinc-300 block mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="owner@acme.test"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 h-11 focus:border-[#00d4c8]/50 focus:ring-[#00d4c8]/20"
              />
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium text-zinc-300 block mb-2">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 h-11 focus:border-[#00d4c8]/50 focus:ring-[#00d4c8]/20"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !email || !password || !tenant}
              className="w-full h-11 px-4 text-sm font-semibold text-black bg-[#00d4c8] hover:bg-[#00bfb5] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-zinc-800">
            <p className="text-xs text-zinc-500 text-center">
              Demo: Use any email/password with a tenant name to sign in
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-zinc-600 text-center mt-6">
          Seraph Suite v1.0 — Built for modern enterprises
        </p>
      </div>
    </div>
  )
}
