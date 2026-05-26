"use client"

import * as React from "react"
import { IconCalendarWeek } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DropdownCalendarProps {
  label?: string
  placeholder?: string
  // Calendar props you want to forward
  selected?: Date
  onSelect?: (date: Date | undefined) => void
  captionLayout?: "dropdown" | "buttons"
  className?: string
}

export function DropdownCalendar({
  label,
  placeholder = "Select date",
  selected,
  onSelect,
  captionLayout = "dropdown",
  className,
}: DropdownCalendarProps) {
  const [open, setOpen] = React.useState(false)
  const [internalDate, setInternalDate] = React.useState<Date | undefined>(
    selected
  )

  const handleSelect = (date: Date | undefined) => {
    setInternalDate(date)
    setOpen(false)
    onSelect?.(date)
  }

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <Label htmlFor="date" className="">
          {label}
        </Label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild className="w-full">
          <Button
            variant="ghost"
            id="date"
            className={`w-full border ${
              internalDate ? "text-white" : "text-white/30"
            } justify-between border-white/30 font-normal`}
          >
            {internalDate ? internalDate.toLocaleDateString() : placeholder}
            <IconCalendarWeek />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="z-999 w-auto overflow-hidden bg-sidebar-primary p-0"
          align="start"
        >
          <Calendar
            mode="single"
            selected={internalDate}
            captionLayout="dropdown"
            onSelect={handleSelect}
            className={className}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
