import Link from "next/link"

export default function ContactPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md text-center text-white space-y-8">

        <h1 className="text-4xl font-bold">
          Contact Me
        </h1>

        <p className="text-slate-400">
          Let’s connect for AI automation, collaborations,
          or professional discussions.
        </p>

        <div className="space-y-4">

          {/* WhatsApp */}
          <a
            href="https://wa.me/923485113661"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-green-500 hover:bg-green-600 py-4 rounded-xl transition"
          >
            WhatsApp
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/riffat.ismail.18?mibextid=rS40aB7S9Ucbxw6v"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-blue-600 hover:bg-blue-700 py-4 rounded-xl transition"
          >
            Facebook
          </a>

          {/* Email */}
          <a
            href="riffatismailhm@gmail.com"
            className="block bg-indigo-500 hover:bg-indigo-600 py-4 rounded-xl transition"
          >
            Email Me
          </a>

        </div>

        {/* BACK HOME */}
        <Link
          href="/"
          className="inline-block mt-6 text-indigo-400 hover:underline"
        >
          ← Back to Home
        </Link>

      </div>
    </main>
  )
}
