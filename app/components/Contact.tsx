// app/components/Contact.tsx
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-t from-slate-900 via-slate-800 to-slate-900 text-center">

      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
        <p className="text-slate-300 mb-8">
          Whether you have a question, want to collaborate, or just want to say hi —
          my inbox is always open.
        </p>

                    <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=3suhashs@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
            >
            Email Me
            </a>


        <div className="mt-8 flex justify-center gap-6">
          <Link
            href="https://github.com/Suhas-30"
            target="_blank"
            className="hover:text-blue-400 transition-colors"

          >
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/suhas-h-s/"
            target="_blank"
            className="hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </Link>
        </div>
      </div>
    </section>
  );
}
