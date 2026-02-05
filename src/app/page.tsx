import Image from "next/image";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">

      {/* Header */}
      <header className="fixed top-0 w-full bg-black/70 backdrop-blur border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
          <h1 className="text-2xl font-bold text-indigo-400">Sumara perveen</h1>
          <nav className="space-x-6 text-sm">
            <a href="#home" className="hover:text-indigo-400">Home</a>
            <a href="#about" className="hover:text-indigo-400">About</a>
            <a href="#contact" className="hover:text-indigo-400">Contact</a>
          </nav>
        </div>
      </header>

      {/* Home */}
      <section
        id="home"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-8 pt-32"
      >
        <div className="max-w-xl">
          <h2 className="text-5xl font-extrabold leading-tight">
            Hi, I’m <span className="text-indigo-400">Sumara Perveen</span>
          </h2>
          <p className="mt-4 text-gray-300 text-lg">
            Frontend Developer | Next.js • TypeScript • Tailwind CSS
          </p>
          <button className="mt-8 px-8 py-3 bg-indigo-500 rounded-xl hover:bg-indigo-600 transition">
            Contact Me
          </button>
        </div>

        <Image
          src="/my pic.jpeg"
          alt="Profile"
          width={320}
          height={320}
          className="rounded-full border-4 border-indigo-500 shadow-xl"
        />
      </section>

      {/* About */}
      <section id="about" className="py-24 px-8 bg-black/40">
        <h2 className="text-4xl font-bold text-center mb-6">About Me</h2>
        <p className="max-w-3xl mx-auto text-center text-gray-300 text-lg">
          I am a passionate web developer who builds modern, responsive and
          high-performance websites using Next.js 15, TypeScript and Tailwind CSS.
          My focus is on clean UI, smooth UX and fast loading applications.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-8">
        <h2 className="text-4xl font-bold text-center mb-10">Contact</h2>

        <form className="max-w-xl mx-auto space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-indigo-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-indigo-500"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="w-full py-3 bg-indigo-500 rounded-lg hover:bg-indigo-600 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 border-t border-gray-800">
        © 2026 MJY. All Rights Reserved.
      </footer>

    </main>
  );
}
