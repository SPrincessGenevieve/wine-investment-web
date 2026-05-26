"use client"
import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "./label"
import { Button } from "./button"
import { IconEyeClosed, IconEye } from "@tabler/icons-react"

interface InputProps extends React.ComponentProps<"input"> {
  label?: string // optional label prop
  open?: boolean
  mainCont?: string
  securityOff?: boolean
}

function Input({
  label,
  className,
  open,
  mainCont,
  securityOff = false,
  type = "text",
  ...props
}: InputProps) {
  const [eye, setEye] = React.useState(open ?? false) // default false

  const toggleEye = () => setEye(!eye)

  // Determine input type based on eye toggle
  const inputType = securityOff ? (eye ? "text" : "password") : type

  return (
    <div className={cn("flex w-full flex-col gap-2", mainCont)}>
      <Label className="text-white">{label}</Label>
      <div className="relative w-full">
        {securityOff && (
          <Button
            onClick={toggleEye}
            className="absolute top-1/2 right-0 z-10 -translate-x-1 -translate-y-1/2 p-0"
            variant="ghost"
          >
            {eye ? (
              <IconEyeClosed className="text-primary-brown" />
            ) : (
              <IconEye className="text-primary-brown" />
            )}
          </Button>
        )}
        <input
          type={inputType} // ✅ use inputType here
          data-slot="input"
          className={cn(
            "h-9 w-full min-w-0 rounded-md border border-white/30 bg-transparent px-3 py-1 text-[12px] text-white shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-[12px] file:font-medium file:text-primary-brown/50 placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-[12px] dark:bg-input/30",
            "focus-visible:border-primary-brown focus-visible:ring-[3px] focus-visible:ring-ring/50",
            "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
            className
          )}
          {...props}
        />
      </div>
    </div>
  )
}

export { Input }
