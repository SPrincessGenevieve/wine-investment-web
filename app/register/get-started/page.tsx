"use client"

import { Button } from "@/components/ui/button"
import { Suspense, useEffect, useState } from "react"
import axios from "axios"
import Image from "next/image"
import { Skeleton } from "@/components/ui/skeleton"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Spinner } from "@/components/ui/spinner"
import { IconArrowLeft } from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { motion } from "motion/react"
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email"),
})

export default function GetStartedPage() {
  const fake_id = 129928888223
  const [registerLoad, setRegisterLoad] = useState(false)
  const [btnLoad, setBtnLoad] = useState(false)
  const [btnBack, setBtnBack] = useState(false)
  const router = useRouter()

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
    },
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form

  const handleBack = () => {
    setBtnBack(true)
    router.back()
  }

  const onSubmit = (data: any) => {
    if (errors.email?.message) {
      toast.error(`${errors.email.message}`)
    }
    if (data.email === "xyz@gmail.com") {
      router.push(`/register/${fake_id}`)
    } else {
      router.push("/register/basic-information")
    }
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
      <div className="flex flex-col items-center gap-2">
        <Label className="flex flex-col text-center text-xl font-semibold">
          Welcome
        </Label>
        <Label className="max-w-100 text-center text-[12px] font-extralight">
          Enter your email to get started
        </Label>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-sm flex-col gap-4"
      >
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <Input
                  placeholder="john.doe@example.com"
                  label="Email"
                  {...register("email")}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <div className="flex w-full flex-col gap-4">
          <Button type={"submit"} className="w-full">
            {btnLoad ? <Spinner></Spinner> : "Continue"}
          </Button>
          <Button
            onClick={() => router.back()}
            className="w-full"
            variant={"ghost"}
            type="button"
          >
            {btnBack ? (
              <Spinner></Spinner>
            ) : (
              <>
                <IconArrowLeft className="size-4" /> Back to Login
              </>
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  )
}
