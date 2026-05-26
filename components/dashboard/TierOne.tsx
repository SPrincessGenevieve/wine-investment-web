import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { IconPlus } from "@tabler/icons-react"
import React from "react"
export default function TierOne() {
  return (
    <Card className="min-h-32">
      <CardContent className="">
        <div className="flex items-center justify-between border-b border-primary-brown/50 pb-2">
          <div className="flex flex-col gap-1">
            <Label className="">Collection Value</Label>
            <Label className="text-lg font-semibold">£ 1,200</Label>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Label className="">P&L</Label>
            <div className="flex gap-2">
              <Label className="text-lg font-semibold text-green-500">
                £ 10.58
              </Label>
              <Label className="rounded-sm bg-green-700 px-2 text-lg font-semibold text-white">
                2.73%
              </Label>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-1">
            <Label className="">Balance:</Label>
            <Label className="font-semibold">£ 1,200</Label>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Button variant={"outline"}>
              <IconPlus></IconPlus> Deposit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
