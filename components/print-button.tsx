"use client"

import { Printer } from "lucide-react"

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent hover:text-accent-foreground transition-all text-sm font-medium"
    >
      <Printer size={16} />
      Print / Save as PDF
    </button>
  )
}
