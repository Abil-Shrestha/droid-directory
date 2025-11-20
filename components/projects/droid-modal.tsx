"use client"

import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import type { Droid } from "@/components/droids/droids-data"

interface DroidModalProps {
  droid: Droid | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function DroidModal({ droid, open, onOpenChange }: DroidModalProps) {
  if (!droid) return null

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{droid.name}</DrawerTitle>
          <DrawerDescription>
            {droid.category}
          </DrawerDescription>
        </DrawerHeader>
        
        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Description</h4>
            <p className="text-sm leading-relaxed">{droid.description}</p>
          </div>
          
          {(droid.live || droid.github) && (
            <div className="flex gap-4 pt-4 border-t">
              {droid.live && droid.live !== "#" && (
                <a
                  href={droid.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View Live →
                </a>
              )}
              {droid.github && (
                <a
                  href={droid.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View Source →
                </a>
              )}
            </div>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  )
}

