import Image from "next/image"
import Link from "next/link"

export default function AsifProfile() {
  return (
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="max-w-3xl mx-auto text-center">

        <Image
          src="/asif.jfif"
          alt="Asif Langrah"
          width={200}
          height={200}
          className="rounded-full mx-auto"
        />

        <h1 className="text-3xl font-bold mt-6">
          Asif Langrah
        </h1>

        <p className="text-indigo-600 font-bold">
          Chairperson – AI Automation Initiative
        </p>

        <p className="text-gray-600 font-bold mt-6 leading-relaxed">
          Asif Langrah leads AI automation efforts with a focus on scalable,
          ethical, and impactful technology solutions. His work bridges
          innovation and real-world application.
        </p>

        <Link
          href="/leadership"
          className="inline-block mt-8 text-indigo-600 hover:underline"
        >
          ← Back to Leadership
        </Link>

      </div>
    </main>
  )
}
