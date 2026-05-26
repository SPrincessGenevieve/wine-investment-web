"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import Image from "next/image"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { IconArrowLeft, IconChevronDown } from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"
import { country_list } from "@/lib/country"
import { SimpleDropdownInput } from "@/components/SimpleDropdownInput"
import { agreement, holding_time, office_region, yes_no } from "@/lib/selection"
import { toast } from "sonner"
import { Checkbox } from "@/components/ui/checkbox"
import TermsCondition from "@/components/TermsCondition"
import Agreements from "@/components/Agreements"
import Verification from "@/components/Verification"

export default function BasicInformationPage() {
  const [search, setSearch] = useState("")

  const filteredOptions = country_list.filter(
    (option: any) =>
      option.label.toLowerCase().includes(search.toLowerCase()) ||
      option.value.includes(search)
  )
  const [registerLoad, setRegisterLoad] = useState(false)
  const [dropId, setDropId] = useState<number | null>(null)
  const [btnLoad, setBtnLoad] = useState(false)
  const [btnBack, setBtnBack] = useState(false)
  const router = useRouter()
  const [step, setStep] = useState(1)

  const handleBack = () => {
    setBtnBack(true)
    router.back()
  }

  const handleNext = () => {
    router.replace("/")
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-100 flex min-h-screen w-full flex-col items-center justify-center gap-4 overflow-y-auto bg-linear-0 from-black to-transparent p-8"
    >
      <div className="relative min-h-25 w-25">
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
          Please complete this membership application form.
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
            <div className="flex w-full gap-2">
              <Input
                placeholder="John Doe"
                className="w-full"
                label="First Name"
              />
              <Input
                placeholder="John Doe"
                className="w-full"
                label="Last Name"
              />
              <Input
                mainCont="w-40"
                placeholder="Sr., Jr.,"
                className=""
                label="Ext. Name"
              />
            </div>
            <Input placeholder="1990-01-01" type="date" label="Birth Date" />
            <Input placeholder="john.doe@example.com" label="Email" />
            <Input placeholder="123-456-7890" label="Mobile Number" />
            <div className="flex gap-2">
              <Input type="password" label="Password"></Input>
              <Input type="password" label="Confirm Password"></Input>
            </div>
          </div>
        ) : step === 2 ? (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Input
              placeholder="50,000"
              label="How much do you want to deposit?"
              type="number"
            />
            <SimpleDropdownInput
              options={holding_time}
              label="How long do you plan on holding wine for?"
            ></SimpleDropdownInput>
            <SimpleDropdownInput
              options={yes_no}
              includeOther={false}
              label="Is this your first time collecting fine wines?"
            ></SimpleDropdownInput>
            <SimpleDropdownInput
              options={office_region}
              includeOther={false}
              label="Where is your nearest Vintage Associates regional office?"
            ></SimpleDropdownInput>
          </div>
        ) : step === 2 ? (
          <Agreements></Agreements>
        ) : (
          <Verification></Verification>
        )}

        <div className="flex w-full flex-col gap-4">
          <Button
            onClick={() => (step < 3 ? setStep(step + 1) : handleNext())}
            type={"submit"}
            className="w-full"
          >
            {btnLoad ? (
              <Spinner></Spinner>
            ) : step === 3 ? (
              "Return to Login"
            ) : (
              "Continue"
            )}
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
