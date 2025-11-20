"use client"
import { useState } from "react"
import type { Droid } from "@/components/droids/droids-data"
import DroidModal from "./droid-modal"

interface DroidCardDroidsProps {
  project: Droid
}

export default function DroidCardDroids({ project }: DroidCardDroidsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="droid-card-anchor text-left"
        type="button"
      >
        <div className="droid-card-header">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M7 10L9 12L13 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="droid-card-content">
          <h3 className="droid-card-title">{project.name}</h3>
          <div className="droid-card-spacer" />
          <p className="droid-card-subtitle">{project.description}</p>
        </div>
      </button>
      
      <DroidModal droid={project} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  )
}
