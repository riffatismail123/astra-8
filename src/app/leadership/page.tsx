import Image from "next/image"
import Link from "next/link"

export default function LeadershipPage() {
  return (
       <main className="min-h-screen bg-[url('/bg5.jpg')] bg-cover bg-center text-white flex items-center justify-center px-6 relative">
      
      {/* HEADER */}
      <div className="text-center mb-130 mr-20 ">
        <p className="text-amber-300 text-bold uppercase tracking-wide">
          Inspire, Empower, Excel
        </p>
        <h1 className="text-4xl font-bold text-white mt-2">
          Leadership
        </h1>
      </div>

      {/* CENTERED CONTAINER */}
      <div className="flex justify-center">
        <div className="max-w-4xl grid gap-12 md:grid-cols-2">

          {/* CARD */}
          <div className="bg-sky-200 rounded-3xl shadow-lg px-6 py-8 text-center">
            
            <div className="flex justify-center">
              <Image
                src="/asif.jfif"
                alt="Asif Langrah"
                width={200}
                height={200}
                className="rounded-full"
              />
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mt-6">
              Asif Langrah
            </h2>

            <p className="text-amber-600 font-bold mt-1">
              Chairperson
            </p>

            <p className="text-gray-600 font-bold mt-2">
              AI Automation Initiative
            </p>

            <Link
              href="/leadership/asif"
              className="inline-block mt-6 text-indigo-600 hover:underline"
            >
              View Profile →
            </Link>

          </div>

        </div>
      </div>
    </main>
  )
}
