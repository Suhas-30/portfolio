// app/components/Projects.tsx
import Image from "next/image";
import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      title: "Second Hand Car Management System",
      description:
        "Full-stack car marketplace with secure authentication, dynamic listings, and MySQL backend.",
      image: "/project1.webp",
      github: "https://github.com/Suhas-30/SHCMS",
    },
    {
      title: "NFT Marketplace",
      description:
        "Decentralized NFT platform with custom royalties, IPFS storage, and Node.js backend.",
      image: "/project2.webp",
      github: "https://github.com/Suhas-30/NFT_Marketplace.git",
    },
    {
      title: "Port-Scanning Tool",
      description:
        "Multithreaded Python scanner supporting SYN, null, and vanilla scans with CLI interface.",
      image: "/project3.webp",
      github: "https://github.com/Suhas-30/Port-Scanning",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-slate-800 rounded-lg overflow-hidden shadow-lg flex flex-col hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-slate-300 flex-grow">{project.description}</p>
                <div className="mt-4">
                  <Link
                    href={project.github}
                    className="px-3 py-1 rounded-md bg-slate-700 hover:bg-slate-600 text-sm"
                    target="_blank"
                  >
                    GitHub
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
