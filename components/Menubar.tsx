"use client"

import React from "react"
import { Label } from "./ui/label"
import { motion } from "motion/react"
import Image from "next/image"
import {
  IconBell,
  IconRobotFace,
  IconShoppingCart,
  IconShoppingCartFilled,
} from "@tabler/icons-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"

export default function Menubar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="flex h-[5vh] w-full items-center justify-between border-b border-primary-brown/50 bg-primary-gray-400 p-2"
    >
      <div className="flex items-center gap-2">
        <div className="relative h-[4vh] w-[4vh]">
          <Image
            src={
              "https://res.cloudinary.com/dqgkvrmve/image/upload/v1779545195/logo_ioxegk.png"
            }
            alt="logo"
            fill
            className="object-contain"
          ></Image>
        </div>
        <Label className="text-lg font-semibold text-primary-brown">
          John Doe
        </Label>
      </div>
      <div className="flex items-center gap-4">
        <IconRobotFace className="text-white"></IconRobotFace>
        <IconBell className="text-white"></IconBell>
        <IconShoppingCart className="text-white"></IconShoppingCart>
        <Avatar>
          <AvatarImage></AvatarImage>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </div>
    </motion.div>
  )
}
