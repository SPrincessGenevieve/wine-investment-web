"use client"

import React, { useState } from "react"
import { motion } from "motion/react"
import Image from "next/image"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { IconArrowLeft } from "@tabler/icons-react"
import { useParams, useRouter } from "next/navigation"
import { Spinner } from "@/components/ui/spinner"

export default function InvitePage() {
  const router = useRouter()
  const param = useParams()

  const [loadNext, setLoadNext] = useState(false)

  const handleNext = () => {
    setLoadNext(true)
    router.push(`/register/${param.invite_id}/basic-information`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-100 flex h-screen w-full flex-col items-center justify-center gap-4 p-8"
    >
      <div className="relative h-25 w-25">
        <Image
          src="https://res.cloudinary.com/dqgkvrmve/image/upload/v1779545195/logo_ioxegk.png"
          alt="Logo"
          fill
          className="object-contain"
        />
      </div>
      <div className="flex max-w-100 flex-col items-center gap-2">
        <Label className="flex flex-col text-center text-xl font-semibold">
          You're invited!
        </Label>
        <Label className="max-w-100 text-center text-[12px] font-extralight">
          Enter your email to get started
        </Label>
      </div>
      <div className="flex w-full max-w-100 flex-col items-center justify-center gap-1 rounded-2xl border border-primary-brown/50 bg-sidebar-primary p-4">
        <Label>You were invited by</Label>
        <Label className="text-2xl font-bold">John Doe</Label>
      </div>
      <Label className="max-w-100 text-center">
        You've been invited to join Vintage Associates. Click below to create
        your account and start investing in fine wines.
      </Label>
      <Button onClick={handleNext} className="w-full max-w-100">
        {loadNext ? <Spinner></Spinner> : "Create Account"}
      </Button>
      <Button
        className="w-full max-w-100"
        variant={"ghost"}
        onClick={() => router.back()}
      >
        <IconArrowLeft></IconArrowLeft>Back
      </Button>
    </motion.div>
  )
}
