const projects = [
  {
    title: "Sneaker Ecommerce App",
    description: "Flutter Shoe Store Application",
    image: "/homepage.webp",
  },
  {
    title: "Phone Store App",
    description: "Flutter Phone Store Application",
    image: "/phone_project.webp",
  },
  {
    title: "Bus Booking App",
    inProgress: true,
    description: "Flutter bus ticket booking app for travel across Cambodia",
    image: "/bus_booking.webp",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-32 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <div className="text-center mb-20">
          <p className="text-cyan-400 uppercase tracking-[4px] mb-4">
            Portfolio
          </p>

          <h2 className="text-5xl font-bold">
            Featured Projects
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl transition duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="flex justify-center pt-8 bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden">
                <div className="w-[240px] rounded-[32px] border-4 border-slate-700 shadow-2xl overflow-hidden transition duration-300 hover:scale-105">
                  <img
                    src={project.image}
                    alt={project.title}
                    width="480"
                    height="1020"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold">{project.title}</h3>

                {project.inProgress && (
                  <span className="inline-block mt-3 rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-400">
                    In progress
                  </span>
                )}

                <p className="text-slate-400 mt-4 leading-7">
                  {project.description}
                </p>

                {/* Shown only when the project has a link */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-6 text-cyan-400 hover:text-cyan-300 transition"
                  >
                    View Project →
                  </a>
                )}
              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;