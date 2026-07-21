"use client"

import { useState } from "react"
import { Apple, ArrowRight, Eye, EyeOff, ShieldCheck, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function PasswordField({ id, label, showStrength = false }: { id: string; label: string; showStrength?: boolean }) {
  const [visible, setVisible] = useState(false)

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <InputGroup className="h-11 rounded-xl bg-card">
        <InputGroupInput id={id} type={visible ? "text" : "password"} placeholder="Enter your password" autoComplete={id.includes("confirm") ? "new-password" : "current-password"} required />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={() => setVisible((value) => !value)} aria-label={visible ? "Hide password" : "Show password"} title={visible ? "Hide password" : "Show password"}>
            {visible ? <EyeOff /> : <Eye />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {showStrength && (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-4 gap-1.5" aria-label="Password strength: strong">
            <span className="h-1.5 rounded-full bg-primary" /><span className="h-1.5 rounded-full bg-primary" /><span className="h-1.5 rounded-full bg-primary" /><span className="h-1.5 rounded-full bg-border" />
          </div>
          <p className="text-xs text-muted-foreground">Use 8+ characters with a number and symbol.</p>
        </div>
      )}
    </Field>
  )
}

function SocialButtons() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Button type="button" variant="outline" className="h-11 rounded-full bg-card"><span className="font-bold" aria-hidden="true">G</span> Google</Button>
      <Button type="button" variant="outline" className="h-11 rounded-full bg-card"><Apple data-icon="inline-start" /> Apple</Button>
    </div>
  )
}

function LoginForm({ onSignUp }: { onSignUp: () => void }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field><FieldLabel htmlFor="login-email">Email</FieldLabel><Input id="login-email" type="email" placeholder="you@example.com" autoComplete="email" className="h-11 rounded-xl bg-card" required /></Field>
        <PasswordField id="login-password" label="Password" />
        <div className="flex items-center justify-between gap-4">
          <Field orientation="horizontal" className="w-auto gap-2"><Checkbox id="remember" /><FieldLabel htmlFor="remember" className="font-normal text-muted-foreground">Remember me</FieldLabel></Field>
          <a href="#" className="text-sm font-semibold text-primary hover:underline">Forgot password?</a>
        </div>
        <Button type="submit" className="h-12 w-full rounded-full text-base font-bold">Login <ArrowRight data-icon="inline-end" /></Button>
        <FieldSeparator>or continue with</FieldSeparator>
        <SocialButtons />
        <p className="text-center text-sm text-muted-foreground">Don&apos;t have an account? <button type="button" className="font-bold text-primary hover:underline" onClick={onSignUp}>Sign up</button></p>
      </FieldGroup>
    </form>
  )
}

function SignupForm({ onLogin }: { onLogin: () => void }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <FieldGroup className="gap-4">
        <Field><FieldLabel htmlFor="full-name">Full Name</FieldLabel><Input id="full-name" placeholder="Alex Morgan" autoComplete="name" className="h-11 rounded-xl bg-card" required /></Field>
        <Field><FieldLabel htmlFor="signup-email">Email</FieldLabel><Input id="signup-email" type="email" placeholder="you@example.com" autoComplete="email" className="h-11 rounded-xl bg-card" required /></Field>
        <PasswordField id="signup-password" label="Password" showStrength />
        <PasswordField id="confirm-password" label="Confirm Password" />
        <Field orientation="horizontal" className="items-start gap-2"><Checkbox id="terms" className="mt-0.5" required /><FieldLabel htmlFor="terms" className="font-normal leading-relaxed text-muted-foreground">I agree to the <a href="#" className="font-semibold text-primary hover:underline">Terms</a> and <a href="#" className="font-semibold text-primary hover:underline">Privacy Policy</a>.</FieldLabel></Field>
        <Button type="submit" className="h-12 w-full rounded-full text-base font-bold">Create Account <ArrowRight data-icon="inline-end" /></Button>
        <p className="text-center text-sm text-muted-foreground">Already have an account? <button type="button" className="font-bold text-primary hover:underline" onClick={onLogin}>Log in</button></p>
      </FieldGroup>
    </form>
  )
}

export function AuthPanel() {
  const [activeTab, setActiveTab] = useState("login")

  return (
    <Card className="w-full max-w-lg rounded-3xl border-0 bg-card shadow-xl ring-1 ring-border/60 [--card-spacing:--spacing(7)]">
      <CardHeader className="text-center">
        <CardTitle className="text-balance text-3xl font-bold tracking-tight text-foreground">Your heart health, in your hands.</CardTitle>
        <CardDescription className="mt-2 text-pretty leading-relaxed">Securely access your AI-powered cardiovascular insights.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="gap-6">
          <TabsList className="h-11 w-full rounded-full bg-muted p-1">
            <TabsTrigger value="login" className="h-full rounded-full data-active:bg-card data-active:text-primary data-active:shadow-sm">Login</TabsTrigger>
            <TabsTrigger value="signup" className="h-full rounded-full data-active:bg-card data-active:text-primary data-active:shadow-sm">Sign Up</TabsTrigger>
          </TabsList>
          <TabsContent value="login"><LoginForm onSignUp={() => setActiveTab("signup")} /></TabsContent>
          <TabsContent value="signup"><SignupForm onLogin={() => setActiveTab("login")} /></TabsContent>
        </Tabs>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Badge variant="secondary" className="rounded-full px-3 py-1.5 font-bold uppercase tracking-wider text-primary"><ShieldCheck /> HIPAA Compliant</Badge>
          <Badge variant="secondary" className="rounded-full px-3 py-1.5 font-bold uppercase tracking-wider text-primary"><Sparkles /> AI-Powered Prediction</Badge>
        </div>
      </CardContent>
    </Card>
  )
}
