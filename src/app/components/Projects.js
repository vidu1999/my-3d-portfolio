'use client'

const projects = [
  {
    id: 1,
    title: "3D E-commerce Website",
    description: "A modern e-commerce site with 3D product visualization",
    tech: ["Next.js", "Three.js", "Tailwind CSS"],
    link: "#"
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "Interactive portfolio with 3D elements and animations",
    tech: ["React", "Framer Motion", "CSS3"],
    link: "#"
  },
  {
    id: 3,
    title: "Game Development",
    description: "Browser-based 3D game using WebGL",
    tech: ["Three.js", "JavaScript", "HTML5"],
    link: "#"
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-gray-900 rounded-lg p-6 hover:transform hover:scale-105 transition-transform">
              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, index) => (
                  <span key={index} className="bg-blue-600 text-white px-2 py-1 rounded text-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.link} className="text-blue-400 hover:text-blue-300">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}