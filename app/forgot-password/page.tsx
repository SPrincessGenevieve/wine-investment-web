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

export default function ForgotPasswordPage() {
  const [registerLoad, setRegisterLoad] = useState(false)
  const [btnLoad, setBtnLoad] = useState(false)
  const [btnBack, setBtnBack] = useState(false)
  const router = useRouter()
  // const [data, setData] = useState<any[]>([])
  // const [loaded, setLoaded] = useState(false)

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await axios.get("http://localhost:3002/vintex_wines")
  //       setData(response.data)
  //       console.log("Data fetched successfully:", response.data)
  //     } catch (error) {
  //       console.error("Error fetching data:", error)
  //     }
  //   }
  //   fetchData()
  // }, [])

  const handleBack = () => {
    setBtnBack(true)
    router.back()
  }

  const handleNext = () => {
    toast.success("Feature in development", {
      description: "This feature is currently being developed. Stay tuned!",
    })
    router.push("/")
  }

  return (
    <div className="bg-black">
      <Suspense fallback={<Skeleton className="h-screen w-full" />}>
        <div className="relative flex h-screen w-full">
          <motion.div className="relative flex h-screen w-[60%] items-center justify-center bg-black max-lg:w-full max-sm:items-start">
            <motion.video
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              autoPlay
              muted
              loop
              playsInline
              src={
                "https://res.cloudinary.com/dqgkvrmve/video/upload/v1779542848/cellar_dm2fam.mp4"
              }
            ></motion.video>
          </motion.div>
          <div
            className={
              "h-full w-[40%] bg-black max-lg:absolute max-lg:w-full max-lg:bg-black/70 max-lg:backdrop-blur-[2px] max-sm:backdrop-blur-none"
            }
          >
            <div className="relative z-100 flex h-screen w-full flex-col items-center justify-center gap-4 p-8">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 10 }}
                className="relative h-25 w-25"
              >
                <Image
                  src="https://res.cloudinary.com/dqgkvrmve/image/upload/v1779545195/logo_ioxegk.png"
                  alt="Logo"
                  fill
                  className="object-contain"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.2,
                }}
                className="flex flex-col items-center gap-2"
              >
                <Label className="flex flex-col text-center text-xl font-semibold">
                  Forgot Password
                </Label>
                <Label className="max-w-100 text-center text-[12px] font-extralight">
                  Please enter your email address to receive a password reset
                  link. If you don't receive an email, please check your spam
                  folder or contact support.
                </Label>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.4,
                }}
                className="flex w-full max-w-sm flex-col gap-4"
              >
                <Input placeholder="john.doe@example.com" label="Email" />
                <div className="flex w-full flex-col gap-4">
                  <Button
                    onClick={handleNext}
                    type={"submit"}
                    className="w-full"
                  >
                    {btnLoad ? <Spinner></Spinner> : "Send Reset Link"}
                  </Button>
                  <Button
                    onClick={handleBack}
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
              </motion.div>
            </div>
          </div>
        </div>
      </Suspense>
    </div>
  )
}
