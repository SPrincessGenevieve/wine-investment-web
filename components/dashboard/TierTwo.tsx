import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { IconPlus } from "@tabler/icons-react"
import React from "react"

export default function TierTwo() {
  return (
    <Card className="min-h-20">
      <CardContent className="flex divide-x divide-primary-brown">
        <div className="flex w-full flex-col items-center justify-center gap-1">
          <Label className="text-center text-lg font-semibold">£ 52, 000</Label>
          <Label className="text-center">Total Deposit</Label>
        </div>
        <div className="flex w-full flex-col items-center justify-center gap-1">
          <Label className="text-center text-lg font-semibold">15</Label>
          <Label className="text-center">Total Cases</Label>
        </div>
      </CardContent>
    </Card>
  )
}
