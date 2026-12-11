"use client"

import * as React from "react"
import { DayPicker } from "react-day-picker"
import "react-day-picker/style.css"
import { cn } from "@/lib/utils"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({ className, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "rounded-md bg-background p-3 text-foreground [--rdp-accent-color:hsl(var(--primary))] [--rdp-accent-background-color:hsl(var(--accent))]",
        className
      )}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
