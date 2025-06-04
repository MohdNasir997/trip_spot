import { Button } from "@/components/ui/button"

export default function MinimumHeroComponent() {
  return (
    <section className="bg-gray-900 h-screen flex flex-col justify-center items-center text-center p-4">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Shop</h1>
      <p className="text-lg md:text-xl lg:text-2xl text-white mt-4 md:mt-6 lg:mt-8">
        Browse all our products and find the perfect one for you.
      </p>
      <Button variant="outline" className="mt-8 text-black  border-white">
        Home
      </Button>
    </section>
  )
}