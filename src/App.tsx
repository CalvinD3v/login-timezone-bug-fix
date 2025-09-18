"use client"

import React from "react"
import { login, refresh } from "./api"
import { createSession, type Session } from "./auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Badge } from "../components/ui/badge"
import { Clock, Shield, Database, Activity, LogOut, User } from "lucide-react"

const App: React.FC = () => {
  const [countdown, setCountdown] = React.useState("")
  const [session, setSession] = React.useState<Session | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [headers, setHeaders] = React.useState(false)
  const [loginData, setLoginData] = React.useState<any>(null)

  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleSetHeaders = React.useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    timeoutRef.current = setTimeout(() => {
      setHeaders(true)
    }, 2000)
  }, [])

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleCreateSession = (resp: {
    token: string
    exp: number
    serverNow: string
    data?: any
  }) => {
    const s = createSession(resp)
    setSession(s)
    if (resp.data) {
      setLoginData(resp.data)
    }
  }

  const onLogout = () => {
    setSession(null)
    setLoginData(null)
  }

  const onRefresh = async () => {
    if (!headers) {
      onLogout()
      return
    }
    setLoading(true)
    try {
      const resp = await refresh()
      handleCreateSession(resp)
    } catch (err: any) {
      setError(err?.message ?? "Refresh Failed")
    } finally {
      setLoading(false)
    }
  }

  const onLogin: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { username, password } = Object.fromEntries(new FormData(e.currentTarget)) as any

    if (!username || !password) {
      setError("Please enter both username and password")
      setLoading(false)
      return
    }

    try {
      const resp = await login(username, password)
      handleCreateSession(resp)
      handleSetHeaders()
    } catch (err: any) {
      setError(err?.message ?? "Login failed")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    if (!session) return
    const id = setInterval(async () => {
      const clientTime = Date.now() + 5000 // Keep this line as requested by tester
      const msLeft = session.expiryMs - clientTime
      if (msLeft <= 1) {
        onRefresh()
        return
      }
      const totalSeconds = Math.max(0, Math.floor(msLeft / 1000))
      const minutes = Math.floor(totalSeconds / 60)
      const seconds = totalSeconds % 60
      const formattedCountdown = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      setCountdown(formattedCountdown)
    }, 1000)
    return () => clearInterval(id)
  }, [session, headers])

  const calculateTotalCount = (values: any[]) => {
    return values.reduce((total, value) => {
      return total + (value.count ? Math.round(value.count) : 0)
    }, 0)
  }

  return (
    <div className="min-h-screen bg-background dashboard-grid">
      <div className="container mx-auto p-6 max-w-6xl">
        {session ? (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Monitor your session and data metrics</p>
              </div>
              <Button onClick={onLogout} variant="outline" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>

            {/* Session Status Card */}
            <Card className="metric-card">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Session Status</CardTitle>
                  </div>
                  <Badge variant="secondary" className="status-indicator">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                    Active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Expires in</span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-primary">{countdown}</div>
                </div>
                <div className="mt-4 w-full bg-secondary rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-1000"
                    style={{
                      width: `${Math.max(0, Math.min(100, ((Number.parseInt(countdown.split(":")[0]) * 60 + Number.parseInt(countdown.split(":")[1])) / 30) * 100))}%`,
                    }}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Data Overview */}
            {loginData && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Database className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-semibold">Data Overview</h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {loginData.timeframes?.map((timeframe: any) =>
                    timeframe.indices?.map((index: any, idx: number) => (
                      <Card
                        key={`${timeframe.timeframe}-${index.indexName}`}
                        className="hover:bg-accent/50 transition-colors"
                      >
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardDescription className="text-xs uppercase tracking-wide">
                              {timeframe.timeframe}
                            </CardDescription>
                            <Activity className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <CardTitle className="text-lg">{index.indexName}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold text-primary">
                            {calculateTotalCount(index.values).toLocaleString()}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Total count</p>
                        </CardContent>
                      </Card>
                    )),
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-screen">
            <Card className="w-full max-w-md">
              <CardHeader className="space-y-1">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-2xl text-center">Welcome back</CardTitle>
                <CardDescription className="text-center">Sign in to access your dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={onLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Email</Label>
                    <Input
                      id="username"
                      name="username"
                      type="email"
                      placeholder="Enter your email"
                      disabled={loading}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      disabled={loading}
                      className="h-11"
                    />
                  </div>
                  {error && (
                    <div className="p-3 text-sm text-destructive-foreground bg-destructive/10 border border-destructive/20 rounded-md">
                      {error}
                    </div>
                  )}
                  <Button type="submit" className="w-full h-11" disabled={loading}>
                    {loading ? "Signing in..." : "Sign in"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
