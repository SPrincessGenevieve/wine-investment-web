import React from "react"
import { Card, CardContent } from "../ui/card"
import { Label } from "../ui/label"
import Image from "next/image"
import { investments } from "@/lib/data"

export default function TierFive() {
  return (
    <Card className="flex h-full w-full flex-col">
      <CardContent className="flex h-full flex-col overflow-auto rounded-2xl">
        <Label className="font-semibold text-white">Top Performing Wines</Label>
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="w-full">
            {investments
              .filter((item) => item.wines_investment_value > 0)
              .slice(0, 4)
              .map((item, index) => (
                <div
                  key={index}
                  className={`flex w-full items-center gap-4 ${
                    index === 0 ? "border-b" : "border-y"
                  } border-primary-brown/20 py-2`}
                >
                  <div className="flex w-[10%] min-w-32 items-center justify-center">
                    <Image
                      alt="wine_image"
                      width={400}
                      height={400}
                      className="h-20 w-auto object-contain"
                      src={item.wine_images[0]}
                    />
                  </div>

                  <div className="flex min-h-16 w-full flex-col justify-between">
                    <Label className="font-semibold text-primary-brown">
                      {item.wine_name}
                    </Label>

                    {item.investment_type === "vint-ex" && (
                      <div className="top-wine-left flex justify-between">
                        <div className="flex">
                          <Label className="pr-4">{item.region}</Label>
                          <Label className="border-x px-4">
                            {item.vintage}
                          </Label>
                          <Label className="px-4">
                            {item.case_size}x
                            {item.bottle_size === "0750"
                              ? 75
                              : item.bottle_size === "1500"
                                ? 150
                                : item.bottle_size === "3000"
                                  ? 300
                                  : item.bottle_size === "6000"
                                    ? 600
                                    : 0}
                          </Label>
                        </div>

                        <div className="top-percent-cont flex w-40 items-end justify-end gap-2">
                          <Label
                            className={`rounded-sm p-1 px-1 font-semibold ${
                              item.profit_loss > 0
                                ? "bg-green-700"
                                : "bg-primary-red-300"
                            } text-white`}
                          >
                            {item.profit_loss > 0 ? "+" : ""}
                            {Number(
                              item.profit_loss.toFixed(2)
                            ).toLocaleString()}
                            %
                          </Label>

                          <Label className="p-1 font-semibold">
                            {Number(
                              item.wines_investment_value.toFixed(0)
                            ).toLocaleString()}
                          </Label>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
