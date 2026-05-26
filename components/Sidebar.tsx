"use client"

import React, { useEffect, useState } from "react"
import { Label } from "./ui/label"
import { motion } from "motion/react"
import {
  IconBriefcase,
  IconBriefcaseFilled,
  IconBuildingStore,
  IconChartColumn,
  IconHotelService,
  IconLayoutDashboardFilled,
  IconLogout,
  IconPackage,
  IconPuzzle2,
  IconWindow,
} from "@tabler/icons-react"
import Link from "next/link"
import { Button } from "./ui/button"
import { usePathname, useRouter } from "next/navigation"
import { toast } from "sonner"
import { Spinner } from "./ui/spinner"

const pages = [
  {
    label: "Dashboard",
    href: "/vintage/dashboard",
    icon: IconLayoutDashboardFilled,
  },
  {
    label: "Concierge",
    href: "/vintage/concierge",
    icon: IconHotelService,
  },
  {
    label: "Marketplace",
    href: "/vintage/marketplace",
    icon: IconBuildingStore,
  },
  {
    label: "My Portfolio",
    href: "/vintage/portfolio",
    icon: IconBriefcaseFilled,
  },
  {
    label: "My Wine Cellar",
    href: "/vintage/cellar",
    icon: IconWindow,
  },
  {
    label: "Insights",
    href: "/vintage/insights",
    icon: IconChartColumn,
  },
  {
    label: "Storage",
    href: "/vintage/storage",
    icon: IconPackage,
  },
  {
    label: "Activities",
    href: "/vintage/activities",
    icon: IconPuzzle2,
  },
]

export default function Sidebar() {
  const router = useRouter()
  const [loadId, setLoadId] = useState<number | null>(null)
  const [loadLogout, setLoadLogout] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setLoadId(null)
  }, [pathname])

  const handleLogout = () => {
    setLoadLogout(true)
    toast.success("Success", {
      description: "Your account was logged out successfully.",
    })
    router.replace("/")
  }

  const handleNav = (href: string, index: number) => {
    setLoadId(loadId === index ? null : index)
    router.push(href)
  }
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="flex h-full min-w-50 flex-col items-start justify-between gap-2 overflow-hidden p-4 transition duration-100 ease-in-out max-lg:min-w-20"
    >
      <div className="flex h-full w-full flex-col gap-1 rounded-xl border border-primary-brown/50 bg-primary-gray-400 p-4">
        {pages.map((page, index) => (
          <div
            key={index}
            onClick={() => handleNav(page.href, index)}
            className={`group relative flex h-9 items-center gap-2 rounded-sm px-2 transition duration-100 ease-in-out hover:bg-primary-brown max-lg:justify-center ${pathname === page.href ? "bg-primary-brown text-black" : ""}`}
          >
            {loadId === index && (
              <div
                className={`absolute left-0 z-20 flex h-full w-full items-center justify-center rounded-sm bg-black/50`}
              >
                <Spinner className="text-primary-brown"></Spinner>
              </div>
            )}
            <page.icon
              size={20}
              className={`group-hover:text-black max-lg:w-10 ${pathname === page.href ? "text-black" : "text-white"}`}
            ></page.icon>
            <Label
              className={`text-white group-hover:font-semibold group-hover:text-black max-lg:hidden ${pathname === page.href ? "font-semibold text-black" : "text-white"}`}
            >
              {page.label}
            </Label>
          </div>
        ))}
      </div>
      <Button
        onClick={handleLogout}
        className="w-full text-red-500"
        variant={"outline"}
      >
        {loadLogout ? (
          <Spinner></Spinner>
        ) : (
          <>
            <IconLogout className="text-red-500"></IconLogout>{" "}
            <Label className="max-lg:hidden">Logout</Label>
          </>
        )}
      </Button>
    </motion.div>
  )
}
