"use client"

import TierFive from "@/components/dashboard/TierFive"
import { TierFour } from "@/components/dashboard/TierFour"
import TierOne from "@/components/dashboard/TierOne"
import TierSix from "@/components/dashboard/TierSix"
import TierThree from "@/components/dashboard/TierThree"
import TierTwo from "@/components/dashboard/TierTwo"
import { motion } from "motion/react"

export default function DashboardPage() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="flex h-full w-full gap-4 py-2 pr-2 max-lg:h-auto max-lg:flex-col"
    >
      <div className="flex h-full w-1/2 flex-col gap-4 max-lg:w-full">
        <TierOne></TierOne>
        <TierTwo></TierTwo>
        <TierThree></TierThree>
        <TierFour></TierFour>
      </div>
      <div className="flex h-full w-1/2 flex-col gap-4 max-lg:w-full">
        <div className="h-1/2 w-full">
          <TierFive></TierFive>
        </div>
        <div className="h-1/2 w-full">
          <TierSix></TierSix>
        </div>
      </div>
    </motion.div>
  )
}
