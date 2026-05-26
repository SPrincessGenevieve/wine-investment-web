import { country_list } from "@/lib/country"
import React from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "./ui/combobox"
import { Label } from "./ui/label"

export default function CountryField() {
  return (
    <div className="flex flex-col gap-2">
      <Label>Country</Label>
      <Combobox items={country_list}>
        <ComboboxInput className="" placeholder="Select a country" />
        <ComboboxContent className="z-90">
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item.label} value={item.label}>
                <span className={`fi fi-${item.code.toLowerCase()}`}></span>{" "}
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
