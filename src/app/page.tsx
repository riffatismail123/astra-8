import Link from "next/link"

export default function Home() {
  return (
  <main className="min-h-screen bg-[url('/bg5.jpg')] bg-cover bg-center text-white flex items-center justify-center px-6 relative">


      <div className="text-center max-w-2xl">

        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Riffat Ismail
        </h1>

        <p className="text-lg text-yellow-300 mb-10">
          AI Automation Engineer focused on building intelligent,
          scalable, and impactful automation systems.
        </p>

        <div className="flex justify-center gap-6">
          <Link
            href="/leadership"
            className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-full transition"
          >
            Leadership
          </Link>

          <Link
            href="/contact"
            className="border bg-sky-400 hover:bg-sky-600 px-6 py-3 rounded-full transition"
          >
            Contact
          </Link>
        </div>

      </div>
    </main>
  )
}
