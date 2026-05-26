"use client"
import { Area, AreaChart, CartesianGrid, Label, XAxis, YAxis } from "recharts"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label as Text } from "@/components/ui/label"
import { IconPlus } from "@tabler/icons-react"
import React, { useState } from "react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export const description = "An area chart with gradient fill"

const chartData = [
  { month: "January", value: 80 },
  { month: "February", value: 200 },
  { month: "March", value: 120 },
  { month: "April", value: 190 },
  { month: "May", value: 130 },
  { month: "June", value: 140 },
]

const chartConfig = {
  value: {
    label: "value",
    color: "var(--color-primary-brown)",
  },
} satisfies ChartConfig

export default function TierThree() {
  const [selectedFilter, setSelectedFilter] = useState("Max")
  const filterBtn = ["YTD", "6m", "3yrs", "5yrs", "Max"]

  return (
    <Card className="min-h-80">
      <CardContent className="flex flex-col gap-4">
        <Text className="font-semibold">Portfolio Value</Text>
        <div className="mb-4 flex w-full rounded-2xl bg-black/20 p-2">
          {filterBtn.map((item, index) => (
            <Button
              key={index}
              variant={selectedFilter === item ? "default" : "ghost"}
              onClick={() => setSelectedFilter(item)}
              className="h-7 w-[20%]"
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="max-w-screen overflow-y-auto">
          <ChartContainer
            className="portfolio-dash-chart h-[20vh] w-full"
            config={chartConfig}
          >
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis
                dataKey="value"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <defs>
                <linearGradient id="fillvalue" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-value)"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-value)"
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>
              <Area
                dataKey="value"
                type="natural"
                fill="url(#fillvalue)"
                fillOpacity={0.4}
                stroke="var(--color-value)"
                stackId="a"
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  )
}
