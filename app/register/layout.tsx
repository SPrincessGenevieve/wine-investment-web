"use client"
import React, { Suspense } from "react"
import { motion } from "motion/react"
import { Skeleton } from "@/components/ui/skeleton"

export default function RegisterLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="bg-black">
      <Suspense fallback={<Skeleton className="h-screen bg-black w-full" />}>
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
            {children}
          </div>
        </div>
      </Suspense>
    </div>
  )
}
