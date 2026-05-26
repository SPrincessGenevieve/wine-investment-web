"use client"
import React, { useEffect, useState } from "react"
import { Label } from "./ui/label"
import { Spinner } from "./ui/spinner"

export default function Verification() {
  const [verify, setVerify] = useState(false)

  useEffect(() => {
    setTimeout(() => setVerify(true), 3000)
  })

  return (
    <div className="w-full">
      {verify ? (
        <>
          <div className="flex w-full flex-col items-center justify-center gap-2">
            <Label className="text-center text-xl font-semibold">
              Verification in progres
            </Label>
            <Label className="text-center">
              Our team is manually reviewing your identity. This may take up to
              a few business days.
            </Label>
            <Label className="text-center">
              You'll get an email once your verification is complete.
            </Label>
          </div>
        </>
      ) : (
        <>
          <div className="flex w-full flex-col items-center justify-center gap-2">
            <Label className="text-center text-xl font-semibold">
              Verifying your identity...
            </Label>
            <Label className="text-center">
              Please wait while we confirm your ID.
            </Label>
            <div className="my-8">
              <Spinner className="h-15 w-15 text-white/70"></Spinner>
            </div>
            <Label className="text-center">This won't take long.</Label>
          </div>
        </>
      )}
    </div>
  )
}
