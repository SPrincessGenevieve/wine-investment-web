"use client"
import React, { Suspense } from "react"
import { motion } from "motion/react"
import { Skeleton } from "@/components/ui/skeleton"
import { Label } from "@/components/ui/label"
import Menubar from "@/components/Menubar"
import Sidebar from "@/components/Sidebar"

export default function VintageLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="h-screen w-full bg-black">
      <Suspense fallback={<Skeleton className="h-screen w-full" />}>
        <div className="flex h-full w-full flex-col">
          <Menubar></Menubar>
          <div className="flex w-full">
            <Sidebar></Sidebar>
            <div className="h-[95vh] w-full overflow-y-auto bg-black p-2">
              {children}
            </div>
          </div>
        </div>
      </Suspense>
    </div>
  )
}
