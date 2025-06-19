import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactsComponent() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100" id="contact">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <p className="text-lg mb-4">We would love to hear from you!</p>
      <form className="w-full max-w-md bg-white p-8 rounded shadow-md">
        <div className="mb-4">
          <Label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">Name</Label>
          <Input type="text" id="name" className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500" required />
        </div>
        <div className="mb-4">
          <Label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">Email</Label>
          <Input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500" required />
        </div>
        <div className="mb-4">
          <Label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="message">Message</Label>
          <Textarea id="message" rows={4} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500" required></Textarea>
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200">Send Message</button>
      </form>
    </div>
  );
}