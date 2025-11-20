"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import styles from "./sheet.module.css"

interface SheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

const SheetContext = React.createContext<{
  open: boolean
  onOpenChange: (open: boolean) => void
} | null>(null)

export function Sheet({ open, onOpenChange, children }: SheetProps) {
  return (
    <SheetContext.Provider value={{ open, onOpenChange }}>
      {children}
    </SheetContext.Provider>
  )
}

interface SheetContentProps {
  children: React.ReactNode
  className?: string
  showHandle?: boolean
}

export function SheetContent({ 
  children, 
  className,
  showHandle = true,
}: SheetContentProps) {
  const context = React.useContext(SheetContext)
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const backgroundRef = React.useRef<HTMLDivElement>(null)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [state, setState] = React.useState<"closed" | "opening" | "open" | "closing">("closed")
  const [dragOffset, setDragOffset] = React.useState(0)
  const [isDark, setIsDark] = React.useState(false)
  const scrollPositionRef = React.useRef(0)
  const scrollLockedRef = React.useRef(false)
  const dragState = React.useRef({
    pointerId: -1,
    startY: 0,
    active: false,
  })

  React.useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  if (!context) {
    throw new Error("SheetContent must be used within a Sheet")
  }

  const { open, onOpenChange } = context

  const lockScroll = React.useCallback(() => {
    if (typeof window === "undefined" || scrollLockedRef.current) return
    scrollPositionRef.current = window.scrollY
    document.body.style.position = "fixed"
    document.body.style.top = `-${scrollPositionRef.current}px`
    document.body.style.left = "0"
    document.body.style.right = "0"
    document.body.style.width = "100%"
    document.body.style.overflow = "hidden"
    scrollLockedRef.current = true
  }, [])

  const unlockScroll = React.useCallback(() => {
    if (typeof window === "undefined" || !scrollLockedRef.current) return
    document.body.style.position = ""
    document.body.style.top = ""
    document.body.style.left = ""
    document.body.style.right = ""
    document.body.style.width = ""
    document.body.style.overflow = ""
    window.scrollTo(0, scrollPositionRef.current)
    scrollLockedRef.current = false
  }, [])

  React.useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) {
        dialog.showModal()
      }
      lockScroll()
      setState("opening")
      const id = requestAnimationFrame(() => setState("open"))
      return () => cancelAnimationFrame(id)
    }

    if (dialog.open) {
      setState("closing")
    }
  }, [lockScroll, open])

  React.useEffect(() => {
    const dialog = dialogRef.current
    const background = backgroundRef.current
    if (!dialog || !background) return

    let timeoutId: NodeJS.Timeout

    const finishClosing = () => {
      dialog.close()
      setState("closed")
      setDragOffset(0)
      unlockScroll()
    }

    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== background || event.propertyName !== "transform") return

      if (state === "closing") {
        finishClosing()
        clearTimeout(timeoutId)
      }
    }

    if (state === "closing") {
      timeoutId = setTimeout(finishClosing, 600)
    }

    background.addEventListener("transitionend", handleTransitionEnd)
    return () => {
      background.removeEventListener("transitionend", handleTransitionEnd)
      clearTimeout(timeoutId)
    }
  }, [state, unlockScroll])

  React.useEffect(() => () => {
    unlockScroll()
  }, [unlockScroll])

  React.useEffect(() => {
    const background = backgroundRef.current
    if (!background) return

    const handleScroll = () => {
      setIsScrolled(background.scrollTop > 10)
    }

    background.addEventListener('scroll', handleScroll, { passive: true })
    return () => background.removeEventListener('scroll', handleScroll)
  }, [])

  React.useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClick = (e: MouseEvent) => {
      if (e.target === dialog) {
        onOpenChange(false)
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onOpenChange(false)
      }
    }

    dialog.addEventListener('click', handleClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      dialog.removeEventListener('click', handleClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [onOpenChange])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return
    const background = backgroundRef.current
    if (!background) return
    const target = event.target as HTMLElement
    const isHandle = Boolean(target.closest(".sheet__handle-wrapper"))
    if (!isHandle && background.scrollTop > 0) {
      return
    }
    dragState.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      active: true,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || dragState.current.pointerId !== event.pointerId) return
    const delta = Math.max(0, event.clientY - dragState.current.startY)
    event.preventDefault()
    setDragOffset(delta)
  }

  const endDrag = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || dragState.current.pointerId !== event.pointerId) return
    event.currentTarget.releasePointerCapture(event.pointerId)
    const shouldClose = dragOffset > 140
    dragState.current = {
      pointerId: -1,
      startY: 0,
      active: false,
    }
    if (shouldClose) {
      setDragOffset(0)
      onOpenChange(false)
      return
    }
    setDragOffset(0)
  }, [dragOffset, onOpenChange])

  return (
    <dialog
      ref={dialogRef}
      className={styles.sheet}
      data-state={state}
      style={{
        '--drag-offset': `${dragOffset}px`,
      } as React.CSSProperties & { '--drag-offset': string }}
    >
      <div 
        ref={backgroundRef}
        className={styles.sheetBackground}
        style={{
          backgroundColor: isDark ? '#18181b' : 'white',
          transition: dragOffset > 0 ? 'none' : undefined,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className={styles.sheetInner}>
          {showHandle && (
            <div 
              className={cn(
                styles.handleWrapper,
                isScrolled && styles.handleScrolled
              )}
              style={{
                backgroundColor: isDark ? '#18181b' : 'white',
              }}
            >
              <div className={styles.handleBar} style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)' }} />
            </div>
          )}
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => onOpenChange(false)}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
          {children}
        </div>
      </div>
    </dialog>
  )
}

export function SheetHeader({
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

export function SheetTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("text-lg font-semibold text-foreground", className)}
      {...props}
    />
  )
}

export function SheetDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}
