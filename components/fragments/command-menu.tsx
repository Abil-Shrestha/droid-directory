'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Circle } from 'lucide-react'
import { useTheme } from 'next-themes'

import { siteConfig } from '@/config/site'
import { Badge } from '@/components/ui/badge'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { Icons } from '@/components/ui/icons'
import { DialogTitle } from '@/components/ui/dialog'

interface CommandMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  withoutInitialUI?: boolean
}

export function CommandMenu({ ...props }: CommandMenuProps) {
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const runCommand = useCallback(
    (command: () => void) => {
      command()
      setOpen(false)
    },
    [setOpen]
  )

  return (
    <>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <DialogTitle className="sr-only">Command Menu</DialogTitle>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {siteConfig.navLinks.map((link) => (
              <CommandItem
                key={link.href}
                value={link.label}
                onSelect={() => runCommand(() => router.push(link.href))}
              >
                <div className="mr-2 flex h-4 w-4 items-center justify-center">
                  <Circle className="h-3 w-3" />
                </div>
                {link.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Theme">
            <CommandItem onSelect={() => runCommand(() => setTheme('light'))}>
              <Icons.sun className="mr-2 h-4 w-4" />
              Light
              {theme === 'light' && (
                <Badge variant="outline" className="ml-3 text-muted-foreground">
                  Current
                </Badge>
              )}
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme('dark'))}>
              <Icons.moon className="mr-2 h-4 w-4" />
              Dark
              {theme === 'dark' && (
                <Badge variant="outline" className="ml-3 text-muted-foreground">
                  Current
                </Badge>
              )}
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme('system'))}>
              <Icons.laptop className="mr-2 h-4 w-4" />
              System
              {theme === 'system' && (
                <Badge variant="outline" className="ml-3 text-muted-foreground">
                  Current
                </Badge>
              )}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}