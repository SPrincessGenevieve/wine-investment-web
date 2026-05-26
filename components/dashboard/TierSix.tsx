import React from "react"
import { Card, CardContent } from "../ui/card"
import { Label } from "../ui/label"
import Image from "next/image"
import { investments } from "@/lib/data"
import { Button } from "../ui/button"

export default function TierSix() {
  return (
    <Card className="flex h-full w-full flex-col">
      <CardContent className="flex h-full max-h-full w-full max-w-full flex-col">
        <Label className="w-full font-semibold text-white">
          Top Performing Wines
        </Label>
        <div className="flex h-full w-full flex-col items-center justify-center gap-4">
          <Image
            alt="delivery"
            src={
              "https://res.cloudinary.com/dqgkvrmve/image/upload/v1779709290/delivery-empty_pbftre.webp"
            }
            width={400}
            height={400}
            className="h-auto w-32"
          ></Image>
          <Label>We don't have any wine deliveries yet</Label>
          <Button
            // onClick={() => router.push("/vintage/concierge")}
            variant={"outline"}
          >
            Request Wine
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
