"use client"
import { IconDots, IconTrendingUp } from "@tabler/icons-react"
import { Pie, PieChart } from "recharts"
import { useState, useEffect } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Label } from "../ui/label"

export const description = "A donut chart"

const chartData = [
  { browser: "bordeaux", value: 27, fill: "#8D1B22" },
  { browser: "champagne ", value: 20, fill: "#1A6B6F" },
  { browser: "italy", value: 18, fill: "#C4AD93" },
  { browser: "burgundy", value: 13, fill: "#ffff" },
]

const chartConfig = {
  bordeaux: {
    label: "Bordeaux",
    color: "#8D1B22",
  },
  champagne: {
    label: "Champagne",
    color: "#1A6B6F",
  },
  italy: {
    label: "Italy",
    color: "#C4AD93",
  },
  burgundy: {
    label: "Burgundy",
    color: "#ffff",
  },
} satisfies ChartConfig

function useInnerRadius() {
  const [innerRadius, setInnerRadius] = useState(55)

  useEffect(() => {
    const updateRadius = () => {
      setInnerRadius(window.innerWidth <= 600 ? 40 : 55)
    }

    updateRadius() // run once
    window.addEventListener("resize", updateRadius)
    return () => window.removeEventListener("resize", updateRadius)
  }, [])

  return innerRadius
}

export function TierFour() {
  const innerRadius = useInnerRadius()

  return (
    <Card className="flex h-full max-h-90 w-full flex-col max-md:max-h-100">
      <CardContent className="flex h-full min-h-50 flex-col rounded-2xl">
        <Label className="font-semibold text-white">Assets by Region</Label>
        <div className="relative flex h-full w-full items-center justify-center max-md:flex-col">
          <div className="h-full w-73.75"></div>
          <ChartContainer
            config={chartConfig}
            className="h-68 max-w-50 items-center justify-center rounded-2xl p-0"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="browser"
                innerRadius={innerRadius}
              />
            </PieChart>
          </ChartContainer>
          <div className="flex w-full flex-col items-end">
            <div className="legend-cont flex w-full max-w-70 flex-col gap-1 max-md:max-w-full">
              {chartData.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div
                    style={{ backgroundColor: `${item.fill}` }}
                    className={`h-2 w-2 rounded-full`}
                  ></div>
                  <div className="flex w-full justify-between gap-4">
                    <Label className="capitalize">{item.browser}</Label>
                    <Label className="font-bold text-primary-brown capitalize">
                      {item.value}%
                    </Label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
