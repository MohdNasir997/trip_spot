import { Users, PlaneLanding, Building2 } from "lucide-react";
import Image from "next/image";

export default function StatsComponent() {
    return (
        <section className="relative z-0 bg-gray-900 text-gray-50 py-16" id="about">
              <Image 
                src="/images/stats1.jpg"
                alt="Stats Image"
                width={1600}
                height={800}
                className="w-full h-full absolute inset-0 object-cover rounded-lg opacity-50"
                />
            <div className="container mx-auto px-4 z-10 relative">
              
                <h2 className="text-3xl font-bold text-center mb-8">Our Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                        <PlaneLanding className="mx-auto mb-4 text-6xl text-amber-500 h-8 w-8 border-2 border-amber-500 rounded-lg p-1" />
                        <h3 className="text-4xl font-bold">1000+</h3>
                        <p className="text-lg">Trips Completed</p>
                    </div>
                    <div className="text-center">
                        <Users className="mx-auto mb-4 text-6xl text-amber-500 h-8 w-8 border-2 border-amber-500 rounded-lg p-1" />
                        <h3 className="text-4xl font-bold">5000+</h3>
                        <p className="text-lg">Happy Travelers</p>
                    </div>
                    <div className="text-center">
                        <Building2 className="mx-auto mb-4 text-6xl h-8 w-8 text-amber-500 border-2 border-amber-500 rounded-lg p-1" />
                        <h3 className="text-4xl font-bold">50+</h3>
                        <p className="text-lg">Destinations</p>
                    </div>
                </div>
            </div>
        </section>
    );
}