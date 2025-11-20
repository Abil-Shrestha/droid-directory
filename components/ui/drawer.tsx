"use client"

import * as React from "react"
import { Drawer as VaulDrawer } from "./vaul/index"
import { cn } from "@/lib/utils"

interface DrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

const DrawerContext = React.createContext<{ open: boolean } | null>(null)

export function Drawer({ open, onOpenChange, children }: DrawerProps) {
  return (
    <DrawerContext.Provider value={{ open }}>
      <VaulDrawer.Root 
        open={open} 
        onOpenChange={onOpenChange}
        noBodyStyles
        dismissible
        shouldScaleBackground={false}
      >
        {children}
      </VaulDrawer.Root>
    </DrawerContext.Provider>
  )
}

interface DrawerContentProps {
  children: React.ReactNode
  className?: string
}

export function DrawerContent({ children, className }: DrawerContentProps) {
  return (
    <VaulDrawer.Portal>
      <VaulDrawer.Overlay className="fixed inset-0 z-50 bg-black/40" />
      <VaulDrawer.Content
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-[90vh] flex-col rounded-t-[24px] bg-white dark:bg-zinc-950",
          className
        )}
      >
        <div className="mx-auto mt-4 h-1 w-10 flex-shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-6 md:px-6 md:pb-6 md:pt-8">
          {children}
        </div>
      </VaulDrawer.Content>
    </VaulDrawer.Portal>
  )
}

export function DrawerHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-2 text-left", className)}
      {...props}
    />
  )
}

export function DrawerTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <VaulDrawer.Title
      className={cn("text-2xl font-semibold text-foreground", className)}
      {...props}
    />
  )
}

export function DrawerDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <VaulDrawer.Description
      className={cn("text-base text-muted-foreground", className)}
      {...props}
    />
  )
}
