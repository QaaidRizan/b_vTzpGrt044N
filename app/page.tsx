"use client"

import { useState } from "react"
import { LoginPage } from "@/components/auth/login-page"
import { ModuleSelector } from "@/components/auth/module-selector"
import { HRMModule } from "@/components/erp/modules/hrm"
import { JobsModule } from "@/components/erp/modules/jobs"

export default function Home() {
  const [currentStep, setCurrentStep] = useState<"login" | "modules" | "hrm" | "jobs">("login")
  const [userEmail, setUserEmail] = useState("")
  const [tenant, setTenant] = useState("")

  const handleLogin = (email: string, tenantName: string) => {
    setUserEmail(email)
    setTenant(tenantName)
    // Employees (tenant = "em") skip module selector and go directly to HRM
    if (tenantName.toLowerCase() === "em") {
      setCurrentStep("hrm")
    } else {
      setCurrentStep("modules")
    }
  }

  const handleModuleSelect = (moduleName: string) => {
    if (moduleName === "hrm") {
      setCurrentStep("hrm")
    } else if (moduleName === "jobs") {
      setCurrentStep("jobs")
    }
  }

  const handleBackToModules = () => {
    setCurrentStep("modules")
  }

  const handleLogout = () => {
    setCurrentStep("login")
    setUserEmail("")
    setTenant("")
  }

  if (currentStep === "login") {
    return <LoginPage onLogin={handleLogin} />
  }

  if (currentStep === "modules") {
    return <ModuleSelector tenant={tenant} userEmail={userEmail} onSelectModule={handleModuleSelect} onLogout={handleLogout} />
  }

  if (currentStep === "hrm") {
    return <HRMModule tenant={tenant} userEmail={userEmail} onBackToModules={handleBackToModules} onLogout={handleLogout} />
  }

  if (currentStep === "jobs") {
    return <JobsModule tenant={tenant} userEmail={userEmail} onBackToModules={handleBackToModules} onLogout={handleLogout} />
  }

  return <ModuleSelector tenant={tenant} userEmail={userEmail} onSelectModule={handleModuleSelect} onLogout={handleLogout} />
}
