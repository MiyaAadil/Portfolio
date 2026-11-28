import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";

const facts = [
  "Final-year BIT student",
  "1 year of work experience",
  "Based in Kathmandu",
];

const About = () => (
  <section
    id="about"
    className="relative overflow-hidden bg-white py-20 transition-colors duration-300 dark:bg-zinc-950 md:py-28 lg:py-32"
  >
    <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-blue-500/10 opacity-30 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-20 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 opacity-30 blur-3xl" />

    <div className="relative mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mb-10 max-w-3xl"
      >
        <div className="mb-4 inline-flex items-center gap-2">
          <span className="text-3xl font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
            about me
          </span>
        </div>
        <h2 className="mb-5 text-4xl font-black leading-tight text-zinc-900 dark:text-white md:text-5xl lg:text-6xl">
          Full-stack developer, mainly focused on backend.
        </h2>
      </motion.div>

      <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_0.8fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-5 text-base leading-8 text-zinc-600 dark:text-zinc-300 md:text-lg"
        >
          <p className="text-xl font-semibold text-zinc-900 dark:text-white md:text-2xl">
            Hi, I'm Aadil Miya, a full-stack developer based in Kathmandu.
            I'm a recent BIT graduate from Islington College. I build web apps
            with React, TypeScript and Tailwind CSS on the frontend, and Node.js,
            Express and PostgreSQL on the backend.
          </p>
          <p>
            My most recent project, the <span className="font-semibold text-blue-700 dark:text-blue-300">AI Interview prep Platform</span>,
            generates interview questions from uploaded resume, desired role and a job description,
            then scores each answer. I built it end to end: authentication,
            database, AI integration, tests and deployment.
          </p>
          <p>
            Before this, I spent a year as an Odoo Developer at NEPA Wholesale,
            working in a team from a senior developer's requirements.
          </p>
          <p>
            I'm looking for an internship or entry level position where I can keep learning and ship
            real features. Let's talk:{" "}
            <a
              href="mailto:miyaaadil76@gmail.com"
              className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition hover:text-cyan-600 dark:text-blue-300 dark:decoration-blue-700 dark:hover:text-cyan-300"
            >
              miyaaadil76@gmail.com
            </a>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-3xl border border-blue-200/70 bg-gradient-to-br from-blue-50/90 via-white to-cyan-50/80 p-6 shadow-xl shadow-blue-950/5 dark:border-blue-900/60 dark:from-blue-950/40 dark:via-zinc-900 dark:to-cyan-950/30 sm:p-8"
        >
          <p className="mb-6 text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
            At a glance
          </p>
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Recently graduated</p>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-white">BIT · Islington College <span className="text-sm text-zinc-500"> 2022 - 2026</span> </p>
            </div>
            <div className="h-px bg-blue-200/70 dark:bg-blue-900/60" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Recent work</p>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-white">Odoo Developer · NEPA Wholesale</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">1 year of team experience</p>
            </div>
            <div className="h-px bg-blue-200/70 dark:bg-blue-900/60" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Current focus</p>
              <p className="mt-1 font-semibold text-zinc-900 dark:text-white">Full-stack web development</p>
              <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">React, TypeScript, Node.js, Express and PostgreSQL</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-10 grid gap-3 sm:grid-cols-3"
      >
        {facts.map((fact) => (
          <div
            key={fact}
            className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white/70 px-4 py-4 text-sm font-semibold text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
            {fact}
          </div>
        ))}
      </motion.div> */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-8 flex flex-col gap-3 sm:flex-row"
      >
        <a
          href="src/assets/Aadil_Miya_CV_.pdf"
          download="Aadil-Miya-CV.pdf"
          className="inline-flex items-center justify-center gap-2 rounded-4xl bg-gradient-to-r from-teal-300 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
        >
          <Download size={18} />
          Download CV
        </a>
      </motion.div>
    </div>
  </section>
);

export default About;
