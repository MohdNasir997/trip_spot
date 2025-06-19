import { Heading, Plane, TramFront } from "lucide-react";
import Image from "next/image";

export default function ServicesComponent() {
    return (
        <div id="tours">
            <p className="text-2xl font-bold text-center my-8">
                Our Services
            </p>
            <div className="grid grid-cols-1  lg:grid-cols-3 gap-6 p-4">
                <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
                    {/* Using Lucide icon for the heading */}
                    <Heading className="text-4xl text-white bg-amber-500 mb-4" />
                    <h3 className="text-xl font-semibold mb-4">Best Hotels</h3>
                    <p className="text-gray-700">Perspiciatis unde omnis iste natus doloret ipsum volupte ut accusal ntium dolor remque laudantium, totam dolor. Perspiciatis unde omnis iste natus doloret ipsum volupte ut accusal ntium dolor remque laudantium, totam dolor</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
                    {/* Using Lucide icon for the heading */}
                    <TramFront className="text-4xl text-white bg-amber-500 mb-4" />
                    <h3 className="text-xl font-semibold mb-4">Best Group Tours</h3>
                    <p className="text-gray-700">Perspiciatis unde omnis iste natus doloret ipsum volupte ut accusal ntium dolor remque laudantium, totam dolor. Perspiciatis unde omnis iste natus doloret ipsum volupte ut accusal ntium dolor remque laudantium, totam dolor</p>
                </div>
               <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
                    {/* Using Lucide icon for the heading */}
                    <Plane className="text-4xl text-white bg-amber-500 mb-4" />
                    <h3 className="text-xl font-semibold mb-4">Best Fight Prices</h3>
                    <p className="text-gray-700">Perspiciatis unde omnis iste natus doloret ipsum volupte ut accusal ntium dolor remque laudantium, totam dolor. Perspiciatis unde omnis iste natus doloret ipsum volupte ut accusal ntium dolor remque laudantium, totam dolor</p>
                </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 p-4">
                    <div className="lg:col-span-3">
                        <Image
                            src="/images/g1.jpg"
                            alt="Canada Tours"
                            width={500}
                            height={300}
                            className="rounded-lg shadow-lg mx-auto"
                        />
                        <p className="text-center mt-2">USA Tours</p>
                    </div>
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Image
                                src="/images/g6.jpg"
                                alt="Asia Tours"
                                width={300}
                                height={150}
                                className="rounded-lg shadow-lg mx-auto"
                           />
                           <p className="text-center mt-2">Asia Tours</p>
                        </div>
                        <div>
                            <Image
                                src="/images/g3.jpg"
                                alt="Europe Tours"
                                width={300}
                                height={150}
                                className="rounded-lg shadow-lg mx-auto"
                           />
                           <p className="text-center mt-2">Europe Tours</p>
                        </div>
                        <div>
                            <Image
                                src="/images/g4.jpg"
                                alt="Canada Tours"
                                width={300}
                                height={150}
                                className="rounded-lg shadow-lg mx-auto"
                           />
                           <p className="text-center mt-2">Canada Tours</p>
                        </div>
                         <div>
                            <Image
                                src="/images/g5.jpg"
                                alt="Canada Tours"
                                width={300}
                                height={150}
                                className="rounded-lg shadow-lg mx-auto"
                           />
                           <p className="text-center mt-2">Russia Tours</p>
                        </div>
                    </div>
                </div>
                
                
       </div>
    )
}