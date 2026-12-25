import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center text-white py-12 md:py-20"
      style={{ backgroundImage: "url('/bg-tech.jpg')" }}
    >
      {/* Transparent overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-medium text-softwhite mb-6">
          Tzirl Jacobs
        </h1>

        <p className="text-2xl md:text-3xl font-semibold text-accent mb-4">
          Full-Stack Developer with a Creative Edge
        </p>
        <p className="font-semibold mb-4">Web &amp; Mobile Development · UX/UI Design · AI-Assisted Development</p>
        <p className="text-lg leading-relaxed mb-7 max-w-2xl mx-auto">
          I combine three years of software development experience with a background in art and design.
          I design interfaces, build them in React and native mobile code, and connect them to Python services and databases.
        </p>
        <dl className="grid grid-cols-3 border-y border-white/30 divide-x divide-white/30 py-4 mb-7">
          {[
            ['3 years', 'At SwiftMobile Solutions'],
            ['Around 30', 'Repositories in our codebase'],
            ['3 platforms', 'Web, iOS and Android'],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end px-1">
              <dt className="text-xs sm:text-sm mt-1">{label}</dt>
              <dd className="font-semibold sm:text-xl">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/projects"
            className="bg-accent text-navy font-medium px-8 py-3 rounded-lg hover:opacity-90 transition"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="border-2 border-accent text-accent font-medium px-8 py-3 rounded-lg hover:bg-accent hover:text-navy transition"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
