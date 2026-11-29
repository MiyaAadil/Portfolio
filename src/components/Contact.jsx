
const Contact = () => (
  <section id="contact" className="bg-teal-700 px-6 py-16 text-white sm:py-15 md:py-5">
    <div className="mx-auto max-w-6xl">
      <div className="flex items-center gap-5 sm:gap-7">
        <h2 className="text-5xl font-black tracking-tight sm:text-6xl md:text-7xl">Contact</h2>
      </div>

      <div className="mt-20 sm:mt-24 md:mt-20">
        <p className="text-6xl font-black leading-none tracking-[-0.06em] sm:text-7xl md:text-8xl">
          Let’s talk.
        </p>
        <a
          href="mailto:miyaaadil76@gmail.com"
          className="mt-7 inline-block break-all border-b-4 border-teal-900 pb-3 text-xl font-bold text-white transition-colors hover:text-teal-950 sm:text-2xl md:text-3xl"
        >
          miyaaadil76@gmail.com
        </a>
      </div>

      <nav aria-label="Social links" className="mt-20 flex flex-wrap gap-x-10 gap-y-4 text-base font-semibold text-[#aeb7d7] sm:mt-24 sm:text-lg">
        <a href="https://github.com/MiyaAadil" target="_blank" rel="noreferrer" className="transition-colors hover:text-white">GitHub</a>
        <a href="https://www.linkedin.com/in/aadil-miya-390b9925a/" target="_blank" rel="noreferrer" className="transition-colors hover:text-white">LinkedIn</a>
        <a href="mailto:miyaaadil76@gmail.com" className="transition-colors hover:text-white">Email</a>
      </nav>
    </div>
  </section>
);

export default Contact;
