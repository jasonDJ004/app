import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-24 bg-gradient-to-b from-gray-50 to-gray-200">
      <h1 className="text-5xl font-bold mb-8 text-primary">Enterprise Storage Management</h1>
      <p className="text-xl mb-12 text-gray-600 text-center max-w-2xl">
        A complete software system for managing your storage, inventory, and warehouses efficiently.
      </p>
      
      <div className="flex gap-4">
        <Link href="/login" className="px-6 py-3 bg-primary text-white rounded-lg shadow-md hover:bg-blue-600 transition">
          Login to System
        </Link>
        <Link href="/register" className="px-6 py-3 bg-white text-primary border border-primary rounded-lg shadow-md hover:bg-gray-50 transition">
          Register Account
        </Link>
      </div>
    </main>
  )
}
