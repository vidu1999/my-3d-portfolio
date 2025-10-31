import Hero from './components/Hero'
import Scene3D from './components/Scene3D'
import Navigation from './components/Navigation'
import Projects from './components/Projects'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-black">
      <Navigation />
      <section id="home">
        <Scene3D />
        <Hero />
      </section>
      
      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">About Me</h2>
          <p className="text-lg leading-relaxed mb-8">
            Passionate developer creating amazing 3D experiences on the web. 
            I love combining modern web technologies with 3D graphics to build 
            immersive digital experiences.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Frontend</h3>
              <p>React, Next.js, Three.js, Tailwind CSS</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Backend</h3>
              <p>Node.js, Express, MongoDB</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">3D Design</h3>
              <p>Blender, Three.js, WebGL</p>
            </div>
          </div>
        </div>
      </section>

      <Projects />

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Get In Touch</h2>
          <p className="text-lg mb-8">
            Ready to bring your ideas to life? Let's talk!
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="mailto:your.email@gmail.com" className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg transition-colors">
              Email Me
            </a>
            <a href="https://linkedin.com/in/yourprofile" className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com/yourusername" className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 text-center text-white">
        <p>&copy; 2024 My Portfolio. Built with Next.js and Three.js</p>
      </footer>
    </main>
  )
}