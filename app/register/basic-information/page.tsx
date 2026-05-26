"use client"

import { Button } from "@/components/ui/button"
import { Suspense, useEffect, useState } from "react"
import Image from "next/image"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { IconArrowLeft } from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"
import { DropdownCalendar } from "@/components/DropdownCalendar"
import { country_list } from "@/lib/country"
import CountryField from "@/components/CountryField"
import { SimpleDropdownInput } from "@/components/SimpleDropdownInput"
import { feedback, id_type } from "@/lib/selection"
import { toast } from "sonner"

export default function BasicInformationPage() {
  const [search, setSearch] = useState("")

  const filteredOptions = country_list.filter(
    (option: any) =>
      option.label.toLowerCase().includes(search.toLowerCase()) ||
      option.value.includes(search)
  )
  const [registerLoad, setRegisterLoad] = useState(false)
  const [btnLoad, setBtnLoad] = useState(false)
  const [btnBack, setBtnBack] = useState(false)
  const router = useRouter()
  const [step, setStep] = useState(1)
  // const [data, setData] = useState<any[]>([])
  // const [loaded, setLoaded] = useState(false)

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await axios.get("http://localhost:3002/vintex_wines")
  //       setData(response.data)
  //       console.log("Data fetched successfully:", response.data)
  //     } catch (error) {
  //       console.error("Error fetching data:", error)
  //     }
  //   }
  //   fetchData()
  // }, [])

  const handleBack = () => {
    setBtnBack(true)
    router.back()
  }

  const handleNext = () => {
    router.replace("/")
    toast.message("What happens next?", {
      duration: 5000,
      description:
        "The first part of your membership form has been received, we will review your application and be in contact with you through email.",
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-100 flex h-screen w-full flex-col items-center justify-center gap-4 overflow-y-auto p-8"
    >
      <div className="relative min-h-25 w-25 max-sm:mt-8">
        <Image
          src="https://res.cloudinary.com/dqgkvrmve/image/upload/v1779545195/logo_ioxegk.png"
          alt="Logo"
          fill
          className="object-contain"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <Label className="flex flex-col text-center text-xl font-semibold">
          Membership Application
        </Label>
        <Label className="max-w-100 text-center text-[12px] font-extralight">
          We don't have email on file. Please complete this membership
          application form.
        </Label>
        <Label className="max-w-100 text-center text-[12px] font-extralight">
          Step {step} of 3
        </Label>
      </div>
      <motion.div
        key={step}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex w-full max-w-sm flex-col gap-4"
      >
        {step === 1 ? (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Input placeholder="john.doe@example.com" label="Email" />
            <Input placeholder="John Doe" label="Full Name" />
            <Input placeholder="123-456-7890" label="Mobile Number" />
            <DropdownCalendar placeholder="Select Date" label="Birth Date" />
          </div>
        ) : step === 2 ? (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Input placeholder="" label="Street Address" />
            <Input placeholder="" label="City" />
            <Input placeholder="" label="County" />
            <Input placeholder="" label="Postal Code" />
            <CountryField></CountryField>
          </div>
        ) : (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <SimpleDropdownInput
              placeholder="Select document type"
              label="ID Document Type"
              options={id_type}
            ></SimpleDropdownInput>
            <Input label="Upload ID Document" type="file"></Input>
            <SimpleDropdownInput
              placeholder="Select document type"
              label="Where did you hear about us?"
              options={feedback}
            ></SimpleDropdownInput>
          </div>
        )}

        <div className="flex w-full flex-col gap-4">
          <Button
            onClick={() => (step < 3 ? setStep(step + 1) : handleNext())}
            type={"submit"}
            className="w-full"
          >
            {btnLoad ? <Spinner></Spinner> : "Continue"}
          </Button>
          {step === 1 ? (
            <Button
              onClick={handleBack}
              className="w-full"
              variant={"ghost"}
              type="button"
            >
              {btnBack ? (
                <Spinner></Spinner>
              ) : (
                <>
                  <IconArrowLeft className="size-4" /> Back
                </>
              )}
            </Button>
          ) : (
            <Button
              onClick={() => setStep(step - 1)}
              className="w-full"
              variant={"ghost"}
              type="button"
            >
              {btnBack ? (
                <Spinner></Spinner>
              ) : (
                <>
                  <IconArrowLeft className="size-4" /> Back
                </>
              )}
            </Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
