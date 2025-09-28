"use client";

import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-blue-900 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Aspire College</h1>
          <nav className="space-x-6">
            <a href="#about" className="hover:text-yellow-400">About</a>
            <a href="#programs" className="hover:text-yellow-400">Programs</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-grow bg-gradient-to-r from-blue-800 to-blue-500 text-white py-20 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
          Welcome to Aspire College
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Empowering students with knowledge, skills, and values for a brighter future.
        </p>

        {/* Example Image */}
        <Image
          src="/college.jpeg" // apni image yahan public folder me rakho
          alt="Aspire College"
          width={400}
          height={250}
          className="rounded-lg shadow-lg mb-6"
        />

        <a
          href="#about"
          className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
        >
          Learn More
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">About Us</h3>
        <p className="text-gray-700 max-w-3xl mx-auto">
          Aspire College is committed to providing quality education with modern
          teaching methods. Our experienced faculty and supportive environment
          help students achieve academic excellence and personal growth.
        </p>
      </section>

      {/* Programs Section */}
      <section id="programs" className="bg-gray-100 py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-10">Our Programs</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Intermediate</h4>
            <p className="text-gray-600">
              FSc, ICS, ICom, FA programs designed to build strong foundations.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Undergraduate</h4>
            <p className="text-gray-600">
              Bachelor’s degrees with modern curriculum and practical exposure.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Postgraduate</h4>
            <p className="text-gray-600">
              Master’s programs for advanced studies and research opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
        <p className="mb-4">Email: info@aspirecollege.edu.pk</p>
        <p>Phone: +92 300 1234567</p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 mt-auto">
        <div className="container mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} Aspire College. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
