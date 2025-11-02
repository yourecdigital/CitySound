"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface PreloaderContextType {
  isLoaded: boolean
  setIsLoaded: (loaded: boolean) => void
}

const PreloaderContext = createContext<PreloaderContextType | undefined>(undefined)

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <PreloaderContext.Provider value={{ isLoaded, setIsLoaded }}>
      {children}
    </PreloaderContext.Provider>
  )
}

export function usePreloader() {
  const context = useContext(PreloaderContext)
  if (!context) {
    throw new Error("usePreloader must be used within PreloaderProvider")
  }
  return context
}

export function ContentWrapper({ children }: { children: ReactNode }) {
  const { isLoaded } = usePreloader()

  return (
    <div
      style={{
        opacity: isLoaded ? 1 : 0,
        visibility: isLoaded ? "visible" : "hidden",
        transition: "opacity 0.3s ease-in-out, visibility 0.3s ease-in-out",
        pointerEvents: isLoaded ? "auto" : "none",
        minHeight: isLoaded ? "auto" : "100vh",
      }}
    >
      {children}
    </div>
  )
}

