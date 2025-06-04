import { Input } from "@/components/ui/input"
import Image from "next/image"

export default function HeroComponent() {
  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center bg-gray-900 z-0">
      <Image
        src="/images/banner5.jpg"
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        width="1600"
        height="800"
        style={{ aspectRatio: "1600/800", objectFit: "cover" }}
      />
      <div className="relative z-10 text-center space-y-4 px-4 md:px-6">
        <h1 className="text-4xl font-bold text-gray-50 sm:text-5xl md:text-6xl">Trips Just For You!</h1>
        <p className="text-lg text-gray-300 max-w-xl mx-auto md:text-xl">
          Discover places that make you a greator person.
        </p>
       <div className="flex items-center border-2 border-gray-500 rounded-lg">
        <SearchIcon className="h-6 w-6 m-2 text-white" />
        <Input
          type="search"
          placeholder="Search for trips, places, or experiences"
          className="w-full max-w-lg border-0 h-10 font-semibold bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-50"
        />
       </div>
      </div>
    </section>
  )
}

function SearchIcon(props : any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}