// 'use client'

// import { BedDouble, Calendar } from 'lucide-react';
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useRouter } from "next/navigation";
// import { useForm } from "react-hook-form";
// import * as z from "zod";
// import { Popover, PopoverContent, PopoverTrigger } from '@headlessui/react';
// import { CalendarHeart } from 'lucide-react';
// import {format} from "date-fns";

// import { Button } from "@/components/ui/button"
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import { BedDoubleIcon } from "lucide-react";
// import { cn } from '@/lib/utils';
// export const formSchema = z.object({
//   location: z.string().min(2).max(50),
//   dates: z.object({
//     from: z.date({ required_error: "Please select a check_in date"}),
//     to: z.date({ required_error: "Please select a check_out date"}),
//   }),
//   adults: z
//     .string()
//     .min(1, { message: "Please select at least 1 adult" })
//     .max(12, { message: "Max 12 adults occupancy" }),
//   children: z
//     .string()
//     .max(12, { message: "Max 12 children occupancy" })
//     .optional(),
//   rooms: z
//     .string()
//     .min(1, { message: "Please select at least 1 room" }),
// });

// export default function SearchForm() {
//   const router = useRouter();

//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       location: "",
//       dates: {
//         from: undefined,
//         to: undefined,
//       },
//       adults: "1",
//       children: "0",
//       rooms: "1",
//     },
//   });

//   function onSubmit(values: z.infer<typeof formSchema>) {
//     console.log(values);
//     const checkin_monthday = values.dates.from.getDate().toString();
//     const checkin_month = (values.dates.from.getMonth() + 1).toString();
//     const checkin_year = values.dates.from.getFullYear().toString();
//     const checkout_monthday = values.dates.to.getDate().toString();
//     const checkout_month = (values.dates.to.getMonth() + 1).toString();
//     const checkout_year = values.dates.to.getFullYear().toString();

//     const checkin = `$(checkin_year)-$(checkin_month)-$(checkin_monthday)`;
//     const checkout = `$(checkout_year)-$(checkout_month)-$(checkout_monthday)`;

//     const url = new URL("https://www.booking.com/searchresults.html");
//     url.searchParams.set("ss", values.location);
//     url.searchParams.set("group_adults", values.adults);
//     url.searchParams.set("group_children", values.children);
//     url.searchParams.set("no_rooms", values.rooms);
//     url.searchParams.set("checkin", checkin);
//     url.searchParams.set("checkout", checkout);

//     router.push (`/search?url=${url.href }`)

   
  
//     // You can route here if needed:
//     // router.push(/search?location=${values.location})
//   }

//   return 
//     <Form {...form}>
//     <form onSubmit={form.handleSubmit(onSubmit)}
//     className="flex flex-col lg:flex-row lg:max-w-6xl lg:mx-auto items-center space-x-0 lg:space-x-2 space-y-4 lg:space-y-0  rounded-lg">
//       <div className="grid w-full lg:max-w-sm items-center gap-1.5">
//     <FormField
//     control={form.control}
//     name="location"
//    render={({field}) => (
//     <FormItem>
//       <FormLabel className="text-white flex">
//        Location
//            <BedDouble className="ml-2 h-4 w-4 text-white"/>
//       </FormLabel>

//       <FormMessage/>
//       <FormControl>
//         <Input placeholder="London,UK" {...field} />
//       </FormControl>
//     </FormItem>
//    )}/></div>
//    <div className='grid w-full lh:max-w-sm flex-1 items-center gap-1.5
//    '>
//     <FormField control={form.control}
//     name="dates"
//     render {({field}) =>(
//       <FormItem className='flex flex-col'>
//         <FormLabel className='text-white'>Dates</FormLabel>
//         <FormMessage/>
//         <Popover>
//           <PopoverTrigger asChild>
//             <FormControl>
//               <Button id='date'
//               name='dates'
//               variant={"outline"}
//               className={cn(
//                 "w-full lg:w-[300px] justify-start text-left font-normal",
//                 !field.value.from && "text-muted-foreground"
//               )}>
//                       <CalendarHeart className='mr-3 h-4 w-4 opacity-50' />
//                       {field.value?.from ?(
//                       field.value?.to ? (
//                         <>
//                         {format(field.value?.from, "LLL dd, y")} -{""}
//                         {format(field.value?.to, "LLL dd, y")}
//                         </>
//                       ) : (
//                         format(field.value?.from, "LLL dd, y")
//                       )
//                       ) :(
//                         <span>Select your Dates</span>
//                       )}
//                </Button>
//             </FormControl>
//           </PopoverTrigger>
//           <PopoverContent className="w-auto p-0" align="start">
//             <Calendar
//             InitialFocus
//             mode="range"
//             selected={field.value}
//             defaultMonth={field.value.from}
//             onSelect={field.onChange}
//             numberOfMonths={2}
//             disabled={(date: number) =>
//               date < new Date(new Data().setHours(0, 0, 0, 0,))}
//             />
//           </PopoverContent>
//         </Popover>
//       </FormItem>
//     )}
//       />
//    </div>
//    <div className='flex w-full items-center space-x-2'>
//     <div className='grid items-center flex-1'>
//       <FormField
//       control={form.control}
//       name="adults"
//       render={({field}) => (
//         <FormItem className='flex flex-col'>
//           <FormLabel className='text-white'>Adults</FormLabel>
//           <FormMessage/>
//           <FormControl>
//             <Input type="number" placeholder='Adults'{...field} />
//           </FormControl>
//         </FormItem>
//       )}/>
//     </div>
//      <div className='grid items-center flex-1'>
//       <FormField
//       control={form.control}
//       name="children"
//       render={({field}) => (
//         <FormItem className='flex flex-col'>
//           <FormLabel className='text-white'>Children</FormLabel>
//           <FormMessage/>
//           <FormControl>
//             <Input type="number" placeholder='Children'{...field} />
//           </FormControl>
//         </FormItem>
//       )}/>
//     </div>
//      <div className='grid items-center flex-1'>
//       <FormField
//       control={form.control}
//       name="rooms"
//       render={({field}) => (
//         <FormItem className='flex flex-col'>
//           <FormLabel className='text-white'>Rooms</FormLabel>
//           <FormMessage/>
//           <FormControl>
//             <Input type="number" placeholder='rooms'{...field} />
//           </FormControl>
//         </FormItem>
//       )}/>
//     </div>

//     <div className='mt-auto'>
//       <Button type='submit' className='bg-blue-500 text-base'>Search</Button>
//     </div> 
//    </div>
//     </form>
      
//     </Form>;
// }

'use client'

import { BedDouble,  } from 'lucide-react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarHeart } from 'lucide-react';
import { format } from "date-fns";

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"
import { cn } from '@/lib/utils';

export const formSchema = z.object({
  location: z.string().min(2, "Location must be at least 2 characters").max(50),
  dates: z.object({
    from: z.date({ required_error: "Please select a check-in date" }),
    to: z.date({ required_error: "Please select a check-out date" }),
  }).refine((data) => data.from <= data.to, {
    message: "Check-out date must be after check-in date",
    path: ["to"],
  }),
  adults: z.coerce.number()
    .min(1, "Please select at least 1 adult")
    .max(12, "Max 12 adults occupancy"),
  children: z.coerce.number()
    .min(0)
    .max(12, "Max 12 children occupancy")
    .optional(),
  rooms: z.coerce.number()
    .min(1, "Please select at least 1 room")
    .max(12, "Max 12 rooms"),
});

export default function SearchForm() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "",
      dates: {
        from: undefined,
        to: undefined,
      },
      adults: 1,
      children: 0,
      rooms: 1,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const checkin = formatDateString(values.dates.from);
    const checkout = formatDateString(values.dates.to);

    const url = new URL("https://www.booking.com/searchresults.html");
    url.searchParams.set("ss", values.location);
    url.searchParams.set("group_adults", values.adults.toString());
    url.searchParams.set("group_children", values.children?.toString() || "0");
    url.searchParams.set("no_rooms", values.rooms.toString());
    url.searchParams.set("checkin", checkin);
    url.searchParams.set("checkout", checkout);

    router.push(`/search?url=${encodeURIComponent(url.href)}`);
  }

  return (
    <Form {...form}>
      <form 
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col lg:flex-row lg:max-w-6xl lg:mx-auto items-center space-x-0 lg:space-x-2 space-y-4 lg:space-y-0 rounded-lg"
      >
        <LocationField />
        <DatesField form={form} />
        <OccupancyFields />
        <SearchButton />
      </form>
    </Form>
  );
}

function formatDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}

function LocationField() {
  return (
    <FormField
      control={form.control}
      name="location"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-white flex items-center">
            Location
            <BedDouble className="ml-2 h-4 w-4 text-white" />
          </FormLabel>
          <FormControl>
            <Input placeholder="London, UK" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function DatesField({ form }: { form: any }) {
  return (
    <FormField
      control={form.control}
      name="dates"
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel className="text-white">Dates</FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full lg:w-[300px] justify-start text-left font-normal",
                    !field.value?.from && "text-muted-foreground"
                  )}
                >
                  <CalendarHeart className="mr-3 h-4 w-4 opacity-50" />
                  {field.value?.from ? (
                    field.value?.to ? (
                      <>
                        {format(field.value.from, "LLL dd, y")} -{" "}
                        {format(field.value.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(field.value.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Select your Dates</span>
                  )}
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                selected={field.value}
                defaultMonth={field.value?.from}
                onSelect={field.onChange}
                numberOfMonths={2}
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function OccupancyFields() {
  return (
    <div className="flex w-full items-center space-x-2">
      <OccupancyInput name="adults" label="Adults" />
      <OccupancyInput name="children" label="Children" />
      <OccupancyInput name="rooms" label="Rooms" />
    </div>
  );
}

function OccupancyInput({ name, label }: { name: string; label: string }) {
  return (
    <FormField
      control={form.control}
      name={name as any}
      render={({ field }) => (
        <FormItem className="flex flex-col flex-1">
          <FormLabel className="text-white">{label}</FormLabel>
          <FormControl>
            <Input type="number" placeholder={label} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function SearchButton() {
  return (
    <div className="mt-auto">
      <Button type="submit" className="bg-blue-500 text-base hover:bg-blue-600">
        Search
      </Button>
    </div>
  );
}