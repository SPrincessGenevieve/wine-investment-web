"use client"

import * as React from "react"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface BasicOption {
  label: string
  value: string
}

interface SimpleDropdownInputProps {
  value?: string
  label?: string
  placeholder?: string
  options: BasicOption[]
  onChange?: (value: string) => void
  includeOther?: boolean
}

export function SimpleDropdownInput({
  value,
  label,
  placeholder,
  options,
  onChange,
  includeOther = true,
}: SimpleDropdownInputProps) {
  const [customMode, setCustomMode] = React.useState(false)
  const [customValue, setCustomValue] = React.useState(value || "")

  const handleChange = (value: string) => {
    onChange?.(value)
  }

  const handleCustomMode = () => {
    setCustomMode(true)
    setCustomValue(value || "")
  }

  const handleCustomInputChange = (val: string) => {
    setCustomValue(val)
    handleChange(val)
  }

  return (
    <div className="flex w-full flex-col gap-2">
      {label && <Label>{label}</Label>}

      {customMode ? (
        <div className="flex flex-col gap-2">
          <Input
            placeholder="Enter custom value"
            value={customValue}
            onChange={(e) => handleCustomInputChange(e.target.value)}
          />

          <Button
            type="button"
            variant="outline"
            className="w-fit border border-white/30 text-xs"
            onClick={() => {
              setCustomMode(false)
              setCustomValue("")
              handleChange("")
            }}
          >
            Select from list
          </Button>
        </div>
      ) : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className={`justify-between border-white/30 font-normal hover:bg-transparent hover:text-white ${
                value ? "text-white" : "text-white/30"
              }`}
            >
              {value || placeholder}
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="z-999 w-56">
            {options.map((opt, i) => (
              <DropdownMenuItem key={i} onClick={() => handleChange(opt.value)}>
                {opt.label}
              </DropdownMenuItem>
            ))}

            {includeOther && (
              <DropdownMenuItem onClick={handleCustomMode}>
                Other
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}
