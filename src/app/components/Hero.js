'use client'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div className="text-center text-white z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Your Name</h1>
        <p className="text-lg md:text-xl mb-8">Full Stack Developer & 3D Enthusiast</p>
        <div className="flex gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-lg transition-colors">
            View My Work
          </button>
          <button className="border border-white hover:bg-white hover:text-black px-6 py-3 rounded-lg text-lg transition-colors">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  )
}