import Image from "next/image";

export default function ReviewsComponent() {
    return (
        <div className="bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">What Our Customers Say</h2>
                <div className="space-y-6">
                    {/* Review items would go here */}
                    <div className="grid grids-cols-1 md:grid-cols-3 gap-6">
                         <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                                <Image
                                src="/images/te1.jpg"
                                alt="Guide Image"
                                width={300}
                                height={200}
                                className="w-full h-48 object-contain rounded-t-lg mb-4"
                                />
                                <h3 className="text-xl font-semibold mb-2 text-white">Jessica & Family</h3>
                                <p className="text-gray-400 mb-4">Great time in Europe</p>
                                <p className="text-gray-300">Jessica has over 10 years of experience travelering but never had experience the beautiful landscapes of Europe before taking our tour.</p>
                            </div>
                             <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                                <Image
                                src="/images/te2.jpg"
                                alt="Guide Image"
                                width={300}
                                height={300}
                                className="w-full h-48 object-contain rounded-t-lg mb-4"
                                />
                                <h3 className="text-xl font-semibold mb-2 text-white">Will Smith & the family</h3>
                                <p className="text-gray-400 mb-4">Great time in USA</p>
                                <p className="text-gray-300">Will has over 10 years of experience travelering but never had experience the beautiful landscapes of USA before taking our tour</p>
                            </div>
                             <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                                <Image
                                src="/images/te3.jpg"
                                alt="Guide Image"
                                width={300}
                                height={200}
                                className="w-full h-48 object-contain rounded-t-lg mb-4"
                                />
                                <h3 className="text-xl font-semibold mb-2 text-white">John Doe & Rebecca Doe</h3>
                                <p className="text-gray-400 mb-4">Great Honeymoon in Asia</p>
                                <p className="text-gray-300">John has over 10 years of experience travelling around world but wanted to give his wife a great experience and we gave him just that with our tour 
</p>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    )
}