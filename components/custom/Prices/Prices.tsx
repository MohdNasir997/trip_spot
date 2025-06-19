
export default function PriceComponent() {
    return (
        <section className="relative z-0 bg-gray-900 text-gray-50 py-16">
            <div className="container mx-auto px-4 z-10 relative">
                <h2 className="text-3xl font-bold text-center mb-8">Our Prices (All destinations)</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Price Cards */}
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-semibold mb-2">Basic Package</h3>
                        <p className="text-gray-400 mb-4">$99 per person</p>
                        <p className="text-gray-300">Includes basic amenities and guided tours.</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-semibold mb-2">Standard Package</h3>
                        <p className="text-gray-400 mb-4">$199 per person</p>
                        <p className="text-gray-300">Includes standard amenities and guided tours with additional features.</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-semibold mb-2">Premium Package</h3>
                        <p className="text-gray-400 mb-4">$299 per person</p>
                        <p className="text-gray-300">Includes all amenities, premium services, and exclusive tours.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}