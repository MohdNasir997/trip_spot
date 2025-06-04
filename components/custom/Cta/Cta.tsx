import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function CtaComponent() {
    return (
        <div className="bg-[#f4b200] text-white p-4 w-full md:h-[80vh] h-auto flex flex-col md:flex-row">
            <div className="flex flex-col justify-center items-start md:w-1/2 w-full p-8">
                <h1 className="text-4xl font-bold mb-2">Discover Your Next Adventure</h1>
                <p className="text-2xl font-bold mb-4">Join us for an unforgettable adventure!</p>
                <p className="text-lg mb-6">Explore breathtaking landscapes, immerse yourself in diverse cultures, and create memories that will last a lifetime.</p>
                <Button className="bg-white text-black hover:bg-gray-200">
                    Book Now    
                </Button>
            </div>
            <div className="flex flex-col justify-center items-center md:w-1/2 w-full p-8  ">
                <Image
                    src={"/images/ab1.jpg"}
                    alt="Adventure Image"
                    width={500}
                    height={500}
                    className="sm:object-contain  w-full h-full rounded-lg  "
                />
            </div>
        </div>
    )
}