"use client"

import { motion } from "motion/react"
import React, { useState } from "react"
import { Label } from "./ui/label"
import { agreement } from "@/lib/selection"
import { Button } from "./ui/button"
import { IconChevronDown } from "@tabler/icons-react"
import { Checkbox } from "./ui/checkbox"
import TermsCondition from "./TermsCondition"

export default function Agreements() {
  const [dropId, setDropId] = useState<number | null>(null)
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex w-full flex-col items-center justify-center gap-2 rounded-xl bg-sidebar-primary p-4">
        <Label className="text-center text-xl font-bold">Risk Warning</Label>
        <Label className="text-center">Acknowledge and continue</Label>
        <Label className="text-center">
          Wine investment carries risks and values can fluctuate. While returns
          are not guaranteed, you will always own your wines. Only invest what
          you can commit for the long term.
        </Label>
      </div>
      {agreement.map((item, index) => (
        <motion.div
          key={index}
          animate={
            dropId === index
              ? {
                  height: "auto",
                }
              : {
                  height: 65,
                }
          }
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex w-full flex-col gap-4 overflow-hidden rounded-xl border border-primary-brown bg-transparent p-4 backdrop-blur-sm"
        >
          <div
            onClick={() => setDropId(dropId === index ? null : index)}
            className="flex w-full items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <item.icon className="text-red-600"></item.icon>
              <Label className="font-semibold">{item.title}</Label>
            </div>
            <Button variant={"ghost"}>
              <IconChevronDown
                className={`transition duration-100 ease-in-out ${dropId === index ? "rotate-180" : "rotate-0"}`}
              ></IconChevronDown>
            </Button>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <Label className="text-justify text-white">
                {item.description}
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id={item.title}></Checkbox>
              <Label htmlFor={item.title}>{item.details}</Label>
            </div>
          </div>
        </motion.div>
      ))}
      <TermsCondition></TermsCondition>
    </div>
  )
}
