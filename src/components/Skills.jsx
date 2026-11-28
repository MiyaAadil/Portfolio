import { motion } from "framer-motion";
import { Code2, Database, Rocket, Server } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    description: "Interfaces and client-side experiences",
    icon: Code2,
    skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend",
    description: "Application logic and integrations",
    icon: Server,
    skills: ["Node.js", "Express", "REST APIs", "AI API integration", "JWT Authentication", "Zod"],
  },
  {
    title: "Database",
    description: "Storing and working with application data",
    icon: Database,
    skills: ["PostgreSQL", "Prisma"],
  },
  {
    title: "Tools & Deployment",
    description: "Building, testing, and shipping projects",
    icon: Rocket,
    skills: ["Git", "GitHub", "Postman", "Vitest & Supertest", "Vercel", "Render", "Neon"],
  },
];

const Skills = () => (
  <section
    id="skills"
    className="relative overflow-hidden bg-zinc-50 py-20 transition-colors duration-300 dark:bg-zinc-900 md:py-28"
  >
    <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

    <div className="relative mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 max-w-2xl"
      >
        <div className="mb-4 inline-flex items-center gap-2">
          <span className="text-2xl font-bold uppercase tracking-wide text-blue-500 dark:text-blue-300">
            My Toolkit
          </span>
        </div>
        <h2 className="text-4xl font-black leading-tight text-zinc-900 dark:text-white md:text-5xl">
          Skills across the stack
        </h2>
        <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400 md:text-lg">
          The technologies and practices I use to build, test, and ship web
          applications.
        </p>
      </motion.div>

      <div className="grid gap-5">
        {skillGroups.map(({ title, description, icon: Icon, skills }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="border-b border-gray-400 p-6 shadow-sm shadow-blue-950/5 dark:border-zinc-100 dark:bg-zinc-950/70 dark:hover:border-blue-800"
          >
            {/* <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-300 to-cyan-500/15 text-blue-600 dark:text-blue-300">
              <Icon size={23} strokeWidth={1.8} />
            </div> */}
            <h3 className="text-3xl font-bold text-zinc-900 dark:text-white">
              {title}
            </h3>
            <p className="mt-1 min-h-10 text-sm leading-5 text-zinc-500 dark:text-zinc-400">
              {description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border px-3 py-1.5 text-md font-medium text-teal-500 dark:text-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
