// app/components/About.tsx
import {
  ServerIcon,
  CloudIcon,
  CircleStackIcon,
  CubeIcon,
  CodeBracketIcon,
  CommandLineIcon,
} from "@heroicons/react/24/solid";
import { FaGitAlt } from "react-icons/fa"; // Git logo

const skills = [
  { name: "Node.js", icon: ServerIcon },
  { name: "Express.js", icon: CodeBracketIcon },
  { name: "Docker", icon: CubeIcon },
  { name: "MongoDB", icon: CircleStackIcon },
  { name: "SQL", icon: CircleStackIcon },
  { name: "API Development", icon: CloudIcon },
  { name: "C++", icon: CommandLineIcon },
  { name: "JavaScript", icon: CodeBracketIcon },
  { name: "Git", icon: FaGitAlt }, // Git logo
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-slate-300 leading-relaxed mb-6">
          I am a final-year B.Tech student and backend-focused software developer,
  passionate about building robust server-side applications and exploring the
  integration of machine learning in cybersecurity solutions.  
  I have hands-on experience with database management, API development, and
  containerized deployments using Docker.  
  My goal is to design scalable, secure, and high-performance systems that
  address real-world challenges.
        </p>

        <h3 className="text-xl font-semibold mb-4">Skills</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-3 bg-slate-700 p-3 rounded-lg hover:bg-slate-600 transition-colors"
            >
              <skill.icon className="w-6 h-6 text-blue-400" />
              <span className="font-medium">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
