import Image from "next/image";

export default function GuideComponent() {
    return (
        <section className="relative z-0 bg-gray-900 text-gray-50 py-16" id="team">
            <div className="container mx-auto px-4 z-10 relative">
                <h2 className="text-3xl font-bold text-center mb-8">Meet Our Guides</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Guide Cards */}
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <Image
                        src="/images/t1.jpg"
                        alt="Guide Image"
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-t-lg mb-4"
                        />
                        <h3 className="text-xl font-semibold mb-2">John Doe</h3>
                        <p className="text-gray-400 mb-4">Expert in European Tours</p>
                        <p className="text-gray-300">John has over 10 years of experience guiding travelers through the beautiful landscapes of Europe.</p>
                    </div>
                    
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <Image
                        src="/images/t2.jpg"
                        alt="Guide Image"
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-t-lg mb-4"
                        />
                        <h3 className="text-xl font-semibold mb-2">Susan Doe</h3>
                        <p className="text-gray-400 mb-4">Expert in Russian Tours</p>
                        <p className="text-gray-300">Susan has over 10 years of experience guiding travelers through the beautiful landscapes of Russia.</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <Image
                        src="/images/t3.jpg"
                        alt="Guide Image"
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-t-lg mb-4"
                        />
                        <h3 className="text-xl font-semibold mb-2">Rachael Daub</h3>
                        <p className="text-gray-400 mb-4">Expert in Asian Tours</p>
                        <p className="text-gray-300">Rachael has over 10 years of experience guiding travelers through the beautiful landscapes of Asia.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}