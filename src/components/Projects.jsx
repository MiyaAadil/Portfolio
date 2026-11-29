import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

import Project1 from '../assets/images/Project1.png'
import prep from '../assets/images/ai-inter-prep.png'
import Project4 from '../assets/images/Project4.png'
import Job from '../assets/images/job-tracker.png'
import Mv from '../assets/images/mov-rec.png'

const projects = [
  {
    title: "AI interview prep platform",
    Category: "Full stack",
    description:
      "Upload a resume, desired role and a job description, get AI-generated interview questions, answer them and receive a score and written feedback on each answer. Built end to end with authentication, PostgreSQL database, validated AI output, automated API tests, and a live deployment.",
    image: prep,
    tech: ["React", "Typescript", "Node.js",  "Express", "PostgreSQL", "Prisma", "JWT", "Zod", "groq API", "Vitest"],
    live: "https://ai-interviewhelper-platform.vercel.app/",
    github: "https://github.com/MiyaAadil/AI-Interview-Platform",
  },
  {
    title: "Job application Tracker",
    Category: "Full stack",
    description:
      "Track every job application in one place, with statuses, filters and notes. Includes AI-assisted cover letter generation from a saved profile and a job description. Each user's data is isolated in the database with Postgres Row Level Security. Built to solve a problem I had in my own job search.",
    image: Job,
    tech: ["React", "TypeScript", "Tailwind", "Supabase", "groq API"],
    live: "https://job-tracker-for-you.vercel.app/",
    github: "https://github.com/MiyaAadil/job-tracker",
  },
  {
    title: "Movie Recommendation",
    Category: "Entertainment",
    description:
      "Describe a mood or craving, like 'a feel-good comfort show for a rainy day', and get six matching movies or shows with posters, ratings and synopses. The AI interprets the request, and every result is checked against real TMDB data so titles and ratings aren't made up.",
    image: Mv,
    tech: ["React", "Typescript", "Tailwind", "TMDb API"],
    live: "https://moviemood-rec.vercel.app/",
    github: "https://github.com/MiyaAadil/Movie_Recommendation",
  },
  {
    title: "NovaMart",
    Category: "E-commerce",
    description:
      "Modern ecommerce application with cart, wishlist, checkout, EmailJS order confirmation and responsive UI.",
    image: Project1,
    tech: ["React", "Context API", "Tailwind", "EmailJS"],
    live: "https://nova-mart-ecommerce-pied.vercel.app/",
    github: "https://github.com/MiyaAadil/NovaMart-ecommerce",
  },
  {
    title: "Wanderly",
    Category: "Tours & travel",
    description:
      "Fully responsive tours & travel site built with React, Tailwind CSS, and Framer Motion. Featuring destination discovery, tour package listings, modern animations and a clean, intuitive UI for an enhanced travel planning experience.",
    image: Project4,
    tech: ["React", "framer-motion", "Tailwind"],
    live: "https://tours-travel-website-chi.vercel.app/",
    github: "https://github.com/MiyaAadil/Tours-Travel-website",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-zinc-50 sition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 inline-flex flex-col"
        >
          <h2 className="text-3xl text-blue-500 font-bold uppercase ">
            Featured Projects
          </h2>

          <p className="text-lg mt-5 text-zinc-600 ">
            Some of the projects I've built end to end.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-3xl bg-white shadow-xl border border-zinc-200 "
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-60 w-full object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <div className="p-7">

                <h3 className="text-2xl font-bold ">
                  {project.title}
                </h3>

                <p className="mt-2 text-zinc-600 ">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="bg-blue-100 text-gray-700 text-sm py-1.5 px-2 rounded-3xl"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">

                  <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-3 rounded-3xl"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 border border-zinc-300 sition px-5 py-3 rounded-3xl hover:bg-gray-200 transition-colors"
                  >
                    <FontAwesomeIcon icon={faGithub} />
                    GitHub
                  </a>

                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;