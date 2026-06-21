// "use client"

// import * as React from "react"
// import { format } from "date-fns"
// import { ChevronDownIcon } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Calendar } from "@/components/ui/calendar"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"

// export function DatePickerDemo() {
//   const [date, setDate] = React.useState<Date>()

//   return (
//     <Popover>
//       <PopoverTrigger asChild>
//         <Button
//           variant="outline"
//           data-empty={!date}
//           className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
//         >
//           {date ? format(date, "PPP") : <span>Pick a date</span>}
//           <ChevronDownIcon />
//         </Button>
//       </PopoverTrigger>
//       <PopoverContent className="w-auto p-0 bg-primarybg" align="start">
//         <Calendar
//           mode="single"
//           selected={date}
//           onSelect={setDate}
//           defaultMonth={date}
//         />
//       </PopoverContent>
//     </Popover>
//   )
// }
"use client";

import * as React from "react";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Props = {
  value?: Date;
  onChange: (date: Date | undefined) => void;
};

export function DatePickerDemo({ value, onChange }: Props) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!value}
          className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
        >
          {value ? format(value, "PPP") : <span>Pick a date</span>}
          <ChevronDownIcon />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-auto p-0 bg-primarybg"
        align="start"
      >
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          defaultMonth={value}
        />
      </PopoverContent>
    </Popover>
  );
}