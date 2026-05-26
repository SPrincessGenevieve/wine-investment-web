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
import { useRouter } from "next/navigation"
import { motion } from "motion/react"

export default function Page() {
  const router = useRouter()
  const [registerLoad, setRegisterLoad] = useState(false)
  const [loginLoad, setLoginLoad] = useState(false)
  const [forgotPassLoad, setForgotPassLoad] = useState(false)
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

  const handleNextForgotPass = () => {
    setForgotPassLoad(true)
    router.push("/forgot-password")
  }

  const handleRegister = () => {
    setRegisterLoad(true)
    router.push("/register/get-started")
  }

  const handleLogin = () => {
    setLoginLoad(true)
    router.push("/vintage/dashboard")
  }

  return (
    <div className="bg-black">
      <Suspense fallback={<Skeleton className="h-screen w-full" />}>
        <div className="relative flex h-screen w-full">
          <div className="relative flex h-screen w-[60%] items-center justify-center bg-black max-lg:w-full max-sm:items-start">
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
          </div>
          <div
            className={
              "h-full w-[40%] bg-black max-lg:absolute max-lg:w-full max-lg:bg-black/70 max-lg:backdrop-blur-[2px] max-sm:backdrop-blur-none"
            }
          >
            <div className="relative z-100 flex h-screen w-full flex-col items-center justify-center gap-4 p-4">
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
                <Label className="text-center text-xl font-semibold">
                  Welcome
                </Label>
                <Label className="text-center text-[12px] font-extralight">
                  Enter your email to get started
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
                <Input
                  placeholder="••••••••"
                  label="Password"
                  type="password"
                  securityOff={true}
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox id="remember_me" />
                    <Label htmlFor="remember_me">Remember me?</Label>
                  </div>
                  <Button
                    className="min-w-30 p-0 text-primary-brown"
                    variant={"link"}
                    type="button"
                    onClick={handleNextForgotPass}
                  >
                    {forgotPassLoad ? <Spinner></Spinner> : "Forgot Password?"}
                  </Button>
                </div>
                <div className="flex w-full flex-col gap-4">
                  <Button
                    onClick={handleLogin}
                    type={"submit"}
                    className="w-full"
                  >
                    {loginLoad ? <Spinner></Spinner> : "Login"}
                  </Button>
                  <Button
                    onClick={handleRegister}
                    className="w-full"
                    variant={"outline"}
                    type="button"
                  >
                    {registerLoad ? (
                      <Spinner></Spinner>
                    ) : (
                      "Apply for Membership"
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
