// app/components/Hero.tsx
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[80vh] flex items-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text Section */}
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Hi, I’m <span className="text-blue-400">Suhas H S</span>
          </h1>

          <p className="mt-4 text-lg text-slate-300 leading-relaxed max-w-lg">
            Backend-focused developer — building secure, scalable APIs, robust
            database architectures, and high-performance server-side systems.
          </p>

          <div className="mt-6 flex gap-4">
            <Link
              href="#projects"
              className="px-5 py-2.5 rounded-md bg-blue-600 hover:bg-blue-500 font-medium shadow-md transition-all duration-300"
            >
              See Projects
            </Link>
            <Link
              href="#contact"
              className="px-5 py-2.5 rounded-md border border-white/20 hover:bg-white/10 font-medium transition-all duration-300"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex justify-center md:justify-end">
          <div className="w-52 h-52 md:w-64 md:h-64 relative rounded-full overflow-hidden ring-4 ring-blue-500/30 shadow-lg hover:scale-105 transition-transform duration-500">
            <Image
              src="/profile.jpg"
              alt="Suhas"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
